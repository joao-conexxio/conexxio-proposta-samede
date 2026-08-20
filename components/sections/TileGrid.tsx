import { medIcons, type MedIconName } from '@/components/ui/icons'
import { Reveal } from '@/components/ui/Reveal'
import { RichText } from '@/components/ui/RichText'

type TileItem = { icon: MedIconName; title: string }
export type TileSection = { eyebrow: string; h2: string; lead: string; items: readonly TileItem[] }

/** Grade compacta, só ícone e nome. Exames e Procedimentos. */
export function TileGrid({ data, id, tint }: { data: TileSection; id: string; tint?: boolean }) {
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

        <div className="tiles">
          {data.items.map((item, i) => {
            const Icon = medIcons[item.icon]
            return (
              <Reveal as="article" className="tile" key={item.title} delay={(i % 4) * 60}>
                <span className="tile__ico" aria-hidden>
                  <Icon />
                </span>
                <span>{item.title}</span>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
