import { Reveal } from '@/components/ui/Reveal'
import { resultados } from '@/content/lp'

export function Resultados() {
  return (
    <section className="section section--tint" id="depoimentos" aria-labelledby="h2-res">
      <div className="wrap">
        <Reveal className="section__head section__head--center">
          <p className="eyebrow" style={{ justifyContent: 'center' }}>
            {resultados.eyebrow}
          </p>
          <h2 className="h2" id="h2-res">
            {resultados.h2}
          </h2>
        </Reveal>

        <div className="quotes">
          {resultados.quotes.map((quote, i) => (
            <Reveal as="article" className="quote" key={quote.name} delay={i * 100}>
              <p className="quote__mark" aria-hidden>
                “
              </p>
              <blockquote>{quote.text}</blockquote>
              <div className="quote__who">
                <span className="quote__av" aria-hidden>
                  {quote.initials}
                </span>
                <span>
                  <b>{quote.name}</b>
                  <small>{quote.role}</small>
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
