import { CtaLink } from '@/components/ui/CtaLink'
import { medIcons } from '@/components/ui/icons'
import { Reveal } from '@/components/ui/Reveal'
import { site } from '@/content/lp'

export function Localizacao() {
  const PinIcon = medIcons.mappin
  const ClockIcon = medIcons.clock
  const PhoneIcon = medIcons.phone

  return (
    <section className="section" id="localizacao" aria-labelledby="h2-loc">
      <div className="wrap">
        <Reveal className="section__head">
          <p className="eyebrow">Localização</p>
          <h2 className="h2" id="h2-loc">
            Um endereço fácil de chegar, na Cidade Dutra.
          </h2>
        </Reveal>

        <Reveal className="loc">
          <div className="loc__card">
            <dl className="loc__list">
              <div>
                <dt>
                  <PinIcon width={18} height={18} />
                  Endereço
                </dt>
                <dd>{site.address}</dd>
              </div>
              <div>
                <dt>
                  <ClockIcon width={18} height={18} />
                  Horário
                </dt>
                <dd>{site.hours}</dd>
              </div>
              <div>
                <dt>
                  <PhoneIcon width={18} height={18} />
                  Telefone
                </dt>
                <dd>{site.phone}</dd>
              </div>
            </dl>

            <CtaLink className="btn btn--ghost btn--block" href={site.mapLink} cta="loc-mapa" external>
              Ver rota no mapa
            </CtaLink>
          </div>

          <div className="loc__map">
            <iframe
              src={site.mapEmbed}
              title="Mapa com a localização da SAMEDE"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
