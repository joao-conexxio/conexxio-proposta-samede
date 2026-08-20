'use client'

import type { CSSProperties } from 'react'
import { medIcons, type MedIconName } from '@/components/ui/icons'
import { useReveal } from '@/hooks/useReveal'
import { useTilt } from '@/hooks/useTilt'
import { RichText } from '@/components/ui/RichText'

type CardItem = { icon: MedIconName; title: string; text: string }
export type CardSection = { eyebrow: string; h2: string; lead: string; items: readonly CardItem[] }

function Card({ item, delay }: { item: CardItem; delay: number }) {
  const revealRef = useReveal<HTMLElement>()
  const tiltRef = useTilt<HTMLElement>(6)
  const Icon = medIcons[item.icon]

  const setRefs = (el: HTMLElement | null) => {
    revealRef.current = el
    tiltRef.current = el
  }

  return (
    <article ref={setRefs} className="card" data-reveal="deck" style={{ '--d': `${delay}ms` } as CSSProperties}>
      <span className="card__ico" aria-hidden>
        <Icon />
      </span>
      <h3>{item.title}</h3>
      <p>
        <RichText text={item.text} />
      </p>
    </article>
  )
}

/** Grade de cards com ícone, título e uma linha de texto. Especialidades e Odontologia. */
export function CardGrid({ data, id, tint }: { data: CardSection; id: string; tint?: boolean }) {
  return (
    <section className={`section${tint ? ' section--tint' : ''}`} id={id} aria-labelledby={`h2-${id}`}>
      <div className="wrap">
        <div className="section__head">
          <p className="eyebrow">{data.eyebrow}</p>
          <h2 className="h2" id={`h2-${id}`}>
            {data.h2}
          </h2>
          <p className="lead">
            <RichText text={data.lead} />
          </p>
        </div>

        <div className="cards">
          {data.items.map((item, i) => (
            <Card key={item.title} item={item} delay={(i % 3) * 80} />
          ))}
        </div>
      </div>
    </section>
  )
}
