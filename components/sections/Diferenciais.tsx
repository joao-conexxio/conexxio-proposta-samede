import { medIcons } from '@/components/ui/icons'
import { Reveal } from '@/components/ui/Reveal'
import { RichText } from '@/components/ui/RichText'
import { diferenciais } from '@/content/lp'

export function Diferenciais() {
  return (
    <section className="section" id="diferenciais" aria-labelledby="h2-dif">
      <div className="wrap">
        <Reveal className="section__head">
          <p className="eyebrow">{diferenciais.eyebrow}</p>
          <h2 className="h2" id="h2-dif">
            {diferenciais.h2}
          </h2>
        </Reveal>

        <div className="diffs">
          {diferenciais.items.map((item, i) => {
            const Icon = medIcons[item.icon]
            return (
              <Reveal as="article" className="diff" key={item.title} delay={i * 80}>
                <span className="diff__ico" aria-hidden>
                  <Icon />
                </span>
                <h3>{item.title}</h3>
                <p>
                  <RichText text={item.text} />
                </p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
