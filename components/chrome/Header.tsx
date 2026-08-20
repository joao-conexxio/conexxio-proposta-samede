'use client'

import { useEffect, useRef, useState } from 'react'
import { CtaLink } from '@/components/ui/CtaLink'
import { MenuIcon } from '@/components/ui/icons'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import { asset } from '@/lib/asset'
import { nav, site, wa } from '@/content/lp'

export function Header() {
  const headerRef = useRef<HTMLElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)

  useScrollProgress(headerRef, progressRef)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <div className="progress" ref={progressRef} aria-hidden />

      <header className="hdr" ref={headerRef}>
        <div className="wrap hdr__in">
          <a className="brand" href="#topo">
            {/* eslint-disable-next-line @next/next/no-img-element -- output:export não otimiza imagens */}
            <img className="brand__mark" src={asset(site.logo)} alt="SAMEDE" height={34} />
          </a>

          <nav
            className={`nav${open ? ' is-open' : ''}`}
            id="nav"
            aria-label="Navegação principal"
            onClick={() => setOpen(false)}
          >
            {nav.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <CtaLink className="btn btn--primary hdr__cta" href={wa.agendar} cta="header-agendar" external>
            Agendar consulta
          </CtaLink>

          <button
            className="hdr__toggle"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
            aria-controls="nav"
            onClick={() => setOpen((v) => !v)}
          >
            <MenuIcon />
          </button>
        </div>
      </header>
    </>
  )
}
