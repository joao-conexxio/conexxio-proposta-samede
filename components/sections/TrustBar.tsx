import { Counter } from '@/components/ui/Counter'
import { Reveal } from '@/components/ui/Reveal'
import { trust } from '@/content/lp'

export function TrustBar() {
  return (
    <section className="trust" aria-label="A SAMEDE em números">
      <div className="wrap">
        <div className="stats">
          {trust.stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 80}>
              {stat.count !== undefined ? (
                <Counter
                  as="p"
                  className="stat__n"
                  count={stat.count}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                >
                  {stat.display}
                </Counter>
              ) : (
                <p className="stat__n">
                  <span>{stat.display}</span>
                </p>
              )}
              <p className="stat__l">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
