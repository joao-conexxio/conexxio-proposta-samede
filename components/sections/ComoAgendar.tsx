import { Reveal } from '@/components/ui/Reveal'
import { RichText } from '@/components/ui/RichText'
import { comoAgendar } from '@/content/lp'

export function ComoAgendar() {
  return (
    <section className="section" id="como-agendar" aria-labelledby="h2-como">
      <div className="wrap">
        <Reveal className="section__head">
          <p className="eyebrow">{comoAgendar.eyebrow}</p>
          <h2 className="h2" id="h2-como">
            {comoAgendar.h2}
          </h2>
          <p className="lead">{comoAgendar.lead}</p>
        </Reveal>

        <Reveal as="ol" className="steps" style={{ listStyle: 'none', padding: 0 }}>
          {comoAgendar.steps.map((step, i) => (
            <Reveal as="li" className="step" key={step.n} delay={i * 90}>
              <span className="step__n" aria-hidden>
                {step.n}
              </span>
              <div>
                <h3>{step.title}</h3>
                <p>
                  <RichText text={step.text} />
                </p>
              </div>
            </Reveal>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
