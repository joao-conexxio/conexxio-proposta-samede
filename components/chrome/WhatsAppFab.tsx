'use client'

import { CtaLink } from '@/components/ui/CtaLink'
import { WhatsAppSolid } from '@/components/ui/icons'
import { wa } from '@/content/lp'

export function WhatsAppFab() {
  return (
    <CtaLink
      className="wa"
      href={wa.agendar}
      cta="flutuante-whatsapp"
      ariaLabel="Falar com a SAMEDE no WhatsApp"
      external
    >
      <WhatsAppSolid />
      <span className="wa__txt">Falar no WhatsApp</span>
    </CtaLink>
  )
}
