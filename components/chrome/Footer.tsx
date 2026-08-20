'use client'

import { useEffect, useState } from 'react'
import { CtaLink } from '@/components/ui/CtaLink'
import { FacebookIcon, InstagramIcon, medIcons } from '@/components/ui/icons'
import { asset } from '@/lib/asset'
import { footer, site } from '@/content/lp'

export function Footer() {
  const [year, setYear] = useState(new Date().getFullYear())
  useEffect(() => setYear(new Date().getFullYear()), [])
  const PinIcon = medIcons.mappin
  const ClockIcon = medIcons.clock
  const PhoneIcon = medIcons.phone

  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft__grid">
          <div className="ft__brand">
            <span className="ft__badge">
              {/* eslint-disable-next-line @next/next/no-img-element -- output:export não otimiza imagens */}
              <img src={asset(site.logo)} alt="SAMEDE" height={26} />
            </span>
            <p className="ft__tag">Especialidades médicas, exames, procedimentos e odontologia num só endereço, na Cidade Dutra.</p>
            <div className="ft__soc">
              <a href={site.instagram} target="_blank" rel="noopener" aria-label="Instagram da SAMEDE">
                <InstagramIcon />
              </a>
              <a href={site.facebook} target="_blank" rel="noopener" aria-label="Facebook da SAMEDE">
                <FacebookIcon />
              </a>
            </div>
          </div>

          {footer.columns.map((col) => (
            <div key={col.title}>
              <h3>{col.title}</h3>
              <ul>
                {col.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3>Contato</h3>
            <address>
              <p>
                <PinIcon width={15} height={15} />
                {site.address}
              </p>
              <p>
                <ClockIcon width={15} height={15} />
                {site.hours}
              </p>
              <p>
                <PhoneIcon width={15} height={15} />
                <CtaLink href={site.phoneHref} cta="footer-telefone">
                  {site.phone}
                </CtaLink>
              </p>
            </address>
          </div>
        </div>

        <div className="ft__bot">
          <p suppressHydrationWarning>
            © {year} {footer.razaoSocial}. {footer.direitos}
          </p>
          <p className="ft__mark">
            Proposta ·{' '}
            <a href="https://conexxio.com.br" target="_blank" rel="noopener">
              Conexxio
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
