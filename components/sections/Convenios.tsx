import { Reveal } from '@/components/ui/Reveal'
import { convenios } from '@/content/lp'

export function Convenios() {
  return (
    <section className="section" id="convenios" aria-labelledby="h2-conv">
      <div className="wrap">
        <Reveal className="section__head section__head--center">
          <p className="eyebrow" style={{ justifyContent: 'center' }}>
            {convenios.eyebrow}
          </p>
          <h2 className="h2" id="h2-conv">
            {convenios.h2}
          </h2>
          <p className="lead">{convenios.lead}</p>
        </Reveal>

        <Reveal as="ul" className="badges">
          {convenios.items.map((name) => (
            <li className="badge" key={name}>
              {name}
            </li>
          ))}
        </Reveal>

        <p className="convenios__note">{convenios.note}</p>
      </div>
    </section>
  )
}
