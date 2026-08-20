import { CtaLink } from '@/components/ui/CtaLink'
import { Reveal } from '@/components/ui/Reveal'
import { SplitWords } from '@/components/ui/SplitWords'
import { RichText } from '@/components/ui/RichText'
import { WhatsAppSolid } from '@/components/ui/icons'
import { ctaFinal, site, wa } from '@/content/lp'

export function CtaFinal() {
  return (
    <section className="final" id="contato" aria-labelledby="h2-cta">
      <div className="wrap">
        <Reveal className="final__box">
          <p className="eyebrow" style={{ justifyContent: 'center' }}>
            {ctaFinal.eyebrow}
          </p>
          <h2 className="h2" id="h2-cta">
            <SplitWords text={ctaFinal.h2} />
          </h2>
          <p className="lead final__lead">
            <RichText text={ctaFinal.lead} />
          </p>

          <div className="final__cta">
            <CtaLink className="btn btn--wa btn--lg" href={wa.agendar} cta="final-whatsapp" external>
              <WhatsAppSolid width={20} height={20} />
              {ctaFinal.primary}
            </CtaLink>
            <CtaLink className="btn btn--ghost btn--lg" href={site.phoneHref} cta="final-ligar">
              {ctaFinal.secondary}
            </CtaLink>
          </div>

          <p className="final__fine">{ctaFinal.nota}</p>
        </Reveal>
      </div>
    </section>
  )
}
