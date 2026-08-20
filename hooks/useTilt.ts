'use client'

import { useEffect, useRef } from 'react'

/**
 * Inclinação 3D seguindo o ponteiro. Só escreve `--px`/`--py`; quem transforma
 * é o CSS, que já traz as regras sob `@media (hover:hover) and (pointer:fine)`.
 *
 * Duas decisões herdadas do original e mantidas de propósito:
 * - só em mouse/trackpad — em toque não há hover, e o efeito viraria custo de
 *   GPU sem retorno;
 * - o rect é medido no `pointerenter` e reusado; ler getBoundingClientRect a
 *   cada pointermove força layout síncrono e trava a rolagem.
 */
export function useTilt<T extends HTMLElement = HTMLElement>(max = 7) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced) return

    let rect: DOMRect | null = null
    let frame = 0
    let nx = 0
    let ny = 0
    let idle: ReturnType<typeof setTimeout> | undefined

    const write = () => {
      frame = 0
      el.style.setProperty('--px', `${(nx * max).toFixed(2)}deg`)
      el.style.setProperty('--py', `${(-ny * max).toFixed(2)}deg`)
    }

    const onEnter = () => {
      rect = el.getBoundingClientRect()
      el.style.willChange = 'transform'
    }

    const onMove = (e: PointerEvent) => {
      if (!rect) rect = el.getBoundingClientRect()
      nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2
      ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2
      if (!frame) frame = requestAnimationFrame(write)
    }

    const onLeave = () => {
      if (frame) {
        cancelAnimationFrame(frame)
        frame = 0
      }
      rect = null
      el.style.setProperty('--px', '0deg')
      el.style.setProperty('--py', '0deg')
      // Libera a memória de GPU quando a transição de volta termina.
      idle = setTimeout(() => {
        el.style.willChange = 'auto'
      }, 600)
    }

    el.addEventListener('pointerenter', onEnter)
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)

    return () => {
      el.removeEventListener('pointerenter', onEnter)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
      if (frame) cancelAnimationFrame(frame)
      if (idle) clearTimeout(idle)
    }
  }, [max])

  return ref
}
