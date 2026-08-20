import type { CSSProperties } from 'react'
import { DirectoryBoard } from '@/components/ui/DirectoryBoard'
import { CtaLink } from '@/components/ui/CtaLink'
import { RichText } from '@/components/ui/RichText'
import { medIcons } from '@/components/ui/icons'
import { splitWords } from '@/components/ui/SplitWords'
import { hero, site, wa } from '@/content/lp'

export function Hero() {
  const [before, i1] = splitWords(hero.h1[0], 0)
  const [emphasis, i2] = splitWords(hero.h1[1], i1)
  const [after] = splitWords(hero.h1[2], i2)
  const PinIcon = medIcons.mappin
  const ClockIcon = medIcons.clock

  return (
    <section className="hero" aria-labelledby="h1">
      <div className="wrap hero__grid">
        <div>
          <p className="eyebrow load" style={{ '--d': '0ms' } as CSSProperties}>
            {hero.eyebrow}
          </p>

          <h1 id="h1" className="load" style={{ '--d': '40ms' } as CSSProperties}>
            {before}
            <em>{emphasis}</em>
            {after}
          </h1>

          <p className="lead hero__lead load" style={{ '--d': '150ms' } as CSSProperties}>
            <RichText text={hero.lead} />
          </p>

          <div className="hero__cta load" style={{ '--d': '240ms' } as CSSProperties}>
            <CtaLink className="btn btn--primary btn--lg" href={wa.agendar} cta="hero-agendar" external>
              {hero.ctaPrimary}
            </CtaLink>
            <CtaLink className="btn btn--ghost btn--lg" href={site.phoneHref} cta="hero-ligar">
              {hero.ctaSecondary}
            </CtaLink>
          </div>

          <div className="hero__sig load" style={{ '--d': '330ms' } as CSSProperties}>
            <span>
              <PinIcon width={17} height={17} />
              {site.address}
            </span>
            <span>
              <ClockIcon width={17} height={17} />
              {site.hours}
            </span>
          </div>
        </div>

        <div className="hero__visual load--deep" style={{ '--d': '180ms' } as CSSProperties}>
          <DirectoryBoard />
        </div>
      </div>
    </section>
  )
}
