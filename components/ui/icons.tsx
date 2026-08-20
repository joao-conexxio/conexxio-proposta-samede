/**
 * SVGs inline do HTML original, agrupados por nome.
 *
 * Ficam fora de content/lp.ts de propósito: aquele arquivo é dado editável pelo
 * cliente, este é marcação. O conteúdo referencia o ícone por chave.
 */
import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement>

/** Contorno fino — o padrão da página. */
const stroke = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

export const WhatsAppGlyph = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35z" />
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.85 9.85 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.25 8.23z" />
  </svg>
)

/** Variante compacta usada nos CTAs (um path só, sem o balão duplicado). */
export const WhatsAppSolid = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.85 9.85 0 0 0 12.04 2zm5.43 12.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35z" />
  </svg>
)

/** Ícones das linhas do painel Raio-X. */
export const rowIcons = {
  whatsapp: (p: P) => (
    <svg {...stroke} {...p}>
      <path d="M21 11.5a8.38 8.38 0 0 1-9 8.5 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.2A8.5 8.5 0 0 1 12 3a8.38 8.38 0 0 1 9 8.5z" />
    </svg>
  ),
  doc: (p: P) => (
    <svg {...stroke} {...p}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6M9 15h6" />
    </svg>
  ),
  calendar: (p: P) => (
    <svg {...stroke} {...p}>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  ),
  money: (p: P) => (
    <svg {...stroke} {...p}>
      <path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  ),
  people: (p: P) => (
    <svg {...stroke} {...p}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="m19 8 2 2 3-3" />
    </svg>
  ),
} as const

/** Ícones de cards (soluções) e diferenciais. */
export const featureIcons = {
  search: (p: P) => (
    <svg {...stroke} {...p}>
      <path d="m21 21-4.35-4.35" />
      <circle cx="11" cy="11" r="8" />
    </svg>
  ),
  bot: (p: P) => (
    <svg {...stroke} {...p}>
      <rect x="4" y="8" width="16" height="12" rx="2" />
      <path d="M12 8V4M9 4h6" />
      <circle cx="9" cy="14" r="1" />
      <circle cx="15" cy="14" r="1" />
    </svg>
  ),
  gear: (p: P) => (
    <svg {...stroke} {...p}>
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1" />
      <circle cx="12" cy="12" r="4" />
    </svg>
  ),
  link: (p: P) => (
    <svg {...stroke} {...p}>
      <circle cx="6" cy="6" r="3" />
      <circle cx="18" cy="18" r="3" />
      <path d="M6 9v6a3 3 0 0 0 3 3h6" />
      <path d="M9 6h6a3 3 0 0 1 3 3v6" />
    </svg>
  ),
  code: (p: P) => (
    <svg {...stroke} {...p}>
      <path d="m8 17-5-5 5-5M16 7l5 5-5 5" />
    </svg>
  ),
  chart: (p: P) => (
    <svg {...stroke} {...p}>
      <path d="M3 3v18h18" />
      <path d="m7 15 4-5 3 3 5-7" />
    </svg>
  ),
  shield: (p: P) => (
    <svg {...stroke} {...p}>
      <path d="M12 2 3 7v6c0 5 3.8 9.3 9 10 5.2-.7 9-5 9-10V7z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  alert: (p: P) => (
    <svg {...stroke} {...p}>
      <path d="M12 8v5M12 16h.01" />
      <circle cx="12" cy="12" r="9" />
    </svg>
  ),
} as const

export type RowIconName = keyof typeof rowIcons
export type FeatureIconName = keyof typeof featureIcons

/** Ícones das grades de especialidades, exames, procedimentos e odontologia. */
export const medIcons = {
  heart: (p: P) => (
    <svg {...stroke} {...p}>
      <path d="M12 20.5s-7.5-4.6-9.6-9.4C1.1 7.9 3 4.8 6.3 4.5c2-.2 3.6.9 5.7 3.2 2.1-2.3 3.7-3.4 5.7-3.2 3.3.3 5.2 3.4 3.9 6.6C19.5 15.9 12 20.5 12 20.5Z" />
    </svg>
  ),
  team: (p: P) => (
    <svg {...stroke} {...p}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  building: (p: P) => (
    <svg {...stroke} {...p}>
      <rect x="4" y="3" width="16" height="18" rx="1.5" />
      <path d="M9 8h1M14 8h1M9 12h1M14 12h1M9 21v-4h6v4" />
    </svg>
  ),
  badge: (p: P) => (
    <svg {...stroke} {...p}>
      <circle cx="12" cy="9" r="6" />
      <path d="m9 14-1.5 7 4.5-2.5L16.5 21 15 14" />
    </svg>
  ),
  bone: (p: P) => (
    <svg {...stroke} {...p}>
      <path d="M6.5 17.5 17.5 6.5" />
      <path d="M4.3 8.3a2 2 0 1 1 3.4-2.1 2 2 0 1 1 2.1 3.4L8.3 11.1 4.3 8.3ZM19.7 15.7a2 2 0 1 1-3.4 2.1 2 2 0 1 1-2.1-3.4l1.5-1.5 4 2.8Z" />
    </svg>
  ),
  ribbon: (p: P) => (
    <svg {...stroke} {...p}>
      <circle cx="12" cy="8" r="5" />
      <path d="M12 13v8M9 21h6" />
    </svg>
  ),
  baby: (p: P) => (
    <svg {...stroke} {...p}>
      <circle cx="12" cy="8" r="5" />
      <path d="M9 8.5c.5.8 1.2 1.2 3 1.2s2.5-.4 3-1.2M9.5 6.5v1M14.5 6.5v1" />
      <path d="M7 13c-1.5 2-1.5 5 0 8M17 13c1.5 2 1.5 5 0 8" />
    </svg>
  ),
  drop: (p: P) => (
    <svg {...stroke} {...p}>
      <path d="M12 2.5s6.5 7.4 6.5 12.1a6.5 6.5 0 1 1-13 0C5.5 9.9 12 2.5 12 2.5Z" />
    </svg>
  ),
  activity: (p: P) => (
    <svg {...stroke} {...p}>
      <path d="M3 12h4l2-7 4 14 2-7h6" />
    </svg>
  ),
  stethoscope: (p: P) => (
    <svg {...stroke} {...p}>
      <path d="M5 3v6a4 4 0 0 0 8 0V3M9 21a5 5 0 0 0 5-5v-3" />
      <circle cx="19" cy="8" r="2" />
    </svg>
  ),
  kidney: (p: P) => (
    <svg {...stroke} {...p}>
      <path d="M9 3C5 3 3.5 7 4.5 11c.7 3-1 5-.2 8 .9 3.3 5.4 3.2 6.7.4.9-1.9 2.6-1.9 3.5 0 1.3 2.8 5.8 2.9 6.7-.4.8-3-.9-5-.2-8C22 7 20.5 3 16.5 3c-2.6 0-3.4 1.7-4.5 1.7C10.9 4.7 10.1 3 9 3Z" />
    </svg>
  ),
  eye: (p: P) => (
    <svg {...stroke} {...p}>
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  ear: (p: P) => (
    <svg {...stroke} {...p}>
      <path d="M14 3a6 6 0 0 0-6 6c0 2 1 3 1 5a3 3 0 0 0 6 0" />
      <path d="M14 3a6 6 0 0 1 6 6c0 5-4 5-4 9a3 3 0 0 1-6 0" />
    </svg>
  ),
  brain: (p: P) => (
    <svg {...stroke} {...p}>
      <path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3" />
      <path d="M9 4a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3" />
      <path d="M15 4a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3" />
    </svg>
  ),
  leaf: (p: P) => (
    <svg {...stroke} {...p}>
      <path d="M4 20c8 0 14-6 16-16-10 2-16 8-16 16Z" />
      <path d="M4 20c4-6 8-9 12-12" />
    </svg>
  ),
  waveform: (p: P) => (
    <svg {...stroke} {...p}>
      <path d="M3 12h2M7 8v8M11 4v16M15 8v8M19 10v4M21 12h2" />
    </svg>
  ),
  testtube: (p: P) => (
    <svg {...stroke} {...p}>
      <path d="M9 2v14a3 3 0 0 0 6 0V2" />
      <path d="M6 2h12M9 12h6" />
    </svg>
  ),
  pulse: (p: P) => (
    <svg {...stroke} {...p}>
      <path d="M2 12h5l2-7 4 14 2-10 1.5 3H22" />
    </svg>
  ),
  wind: (p: P) => (
    <svg {...stroke} {...p}>
      <path d="M3 8h11a2.5 2.5 0 1 0-2-4M3 16h14a2.5 2.5 0 1 1-2 4M3 12h8" />
    </svg>
  ),
  heartwave: (p: P) => (
    <svg {...stroke} {...p}>
      <path d="M3 13h3l1.5-3L9 16l1.8-7 1.7 4h2" />
      <path d="M17.5 6.5c1.9 0 3 1.6 3 3.3 0 3-3.5 5.7-6 7.7-2.5-2-6-4.7-6-7.7 0-1.7 1.1-3.3 3-3.3 1.2 0 2.1.6 3 1.8.9-1.2 1.8-1.8 3-1.8Z" />
    </svg>
  ),
  scan: (p: P) => (
    <svg {...stroke} {...p}>
      <path d="M4 8V5a1 1 0 0 1 1-1h3M20 8V5a1 1 0 0 0-1-1h-3M4 16v3a1 1 0 0 0 1 1h3M20 16v3a1 1 0 0 1-1 1h-3" />
      <path d="M9 8v8M12 7v10M15 8v8" />
    </svg>
  ),
  scissors: (p: P) => (
    <svg {...stroke} {...p}>
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="m20 4-12 12M8.5 15.5 20 20" />
    </svg>
  ),
  bandage: (p: P) => (
    <svg {...stroke} {...p}>
      <rect x="2.5" y="8" width="19" height="8" rx="4" transform="rotate(-10 12 12)" />
      <path d="m10.5 9.5 3 5" />
    </svg>
  ),
  syringe: (p: P) => (
    <svg {...stroke} {...p}>
      <path d="m22 2-3 3M18 6l-2-2-9 9 2 2 9-9ZM7 15l-4 4M4 15l4 4M14 2l2 2M16 4l2 2" />
    </svg>
  ),
  tooth: (p: P) => (
    <svg {...stroke} {...p}>
      <path d="M12 3c-2.5 0-3.5 1.3-5 1.3S4 3 3.3 4.6C2.5 6.4 3 9 4 12c.8 2.5.5 4.5 1.5 8 .4 1.4 2 1.5 2.5.2.6-1.6.7-4 2-4s1.4 2.4 2 4c.5 1.3 2.1 1.2 2.5-.2 1-3.5.7-5.5 1.5-8 1-3 1.5-5.6.7-7.4C15.5 3 14.5 4.3 12.7 4.3 12.4 4.3 12.2 3 12 3Z" />
    </svg>
  ),
  toothImplant: (p: P) => (
    <svg {...stroke} {...p}>
      <path d="M12 2c-2.2 0-3 1.2-4.5 1.2S4.5 2 4 3.5c-.7 1.7 0 3.8.8 6.3.7 2.1.4 3.7 1.2 6.7" />
      <path d="M12 2c2.2 0 3 1.2 4.5 1.2S19.5 2 20 3.5c.7 1.7 0 3.8-.8 6.3-.7 2.1-.4 3.7-1.2 6.7" />
      <path d="M12 12v4M10.5 18h3M11 21h2" />
    </svg>
  ),
  toothChild: (p: P) => (
    <svg {...stroke} {...p}>
      <path d="M12 5c-1.8 0-2.6 1-3.8 1S6 5 5.5 6.2C4.9 7.6 5.3 9.6 6 11.7c.6 1.7.4 3 1 5.3.3 1 1.5 1 1.9.1.4-1 .5-2.7 1.5-2.7s1.1 1.7 1.5 2.7c.4.9 1.6.9 1.9-.1.6-2.3.4-3.6 1-5.3.7-2.1 1.1-4.1.5-5.5C18 5 16.9 5.7 15.6 5.7 15.3 5.7 13.8 5 12 5Z" />
      <circle cx="18" cy="4" r="1.3" />
    </svg>
  ),
  toothRoot: (p: P) => (
    <svg {...stroke} {...p}>
      <path d="M12 2c-2 0-2.8 1.1-4.2 1.1S5 2 4.5 3.3c-.6 1.5 0 3.4.7 5.6.6 1.9.4 3.3.9 5.1" />
      <path d="M12 2c2 0 2.8 1.1 4.2 1.1S19 2 19.5 3.3c.6 1.5 0 3.4-.7 5.6-.6 1.9-.4 3.3-.9 5.1" />
      <path d="M11 13.8v3.7M13 13.8v7.4" strokeDasharray="1.6 1.8" />
    </svg>
  ),
  sparkle: (p: P) => (
    <svg {...stroke} {...p}>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />
      <circle cx="12" cy="12" r="2.4" />
    </svg>
  ),
  mappin: (p: P) => (
    <svg {...stroke} {...p}>
      <path d="M12 22s7-6.6 7-12a7 7 0 1 0-14 0c0 5.4 7 12 7 12Z" />
      <circle cx="12" cy="10" r="2.4" />
    </svg>
  ),
  clock: (p: P) => (
    <svg {...stroke} {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </svg>
  ),
  phone: (p: P) => (
    <svg {...stroke} {...p}>
      <path d="M4 5c0-1.1.9-2 2-2h2l2 5-2 1.5c.9 2.3 2.7 4.1 5 5l1.5-2 5 2v2a2 2 0 0 1-2 2C10.5 18.5 5.5 13.5 4 6Z" />
    </svg>
  ),
  shield: (p: P) => (
    <svg {...stroke} {...p}>
      <path d="M12 2 3 7v6c0 5 3.8 9.3 9 10 5.2-.7 9-5 9-10V7z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
} as const

export type MedIconName = keyof typeof medIcons

export const CheckIcon = (p: P) => (
  <svg {...stroke} strokeWidth={2} {...p}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
)

export const CloseIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" aria-hidden {...p}>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
)

export const MenuIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden {...p}>
    <path d="M3 6h18M3 12h18M3 18h18" />
  </svg>
)


export const InstagramIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} aria-hidden {...p}>
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
  </svg>
)

export const FacebookIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M14 8.5V6.8c0-.7.5-.9 1-.9h1.6V3h-2.4C11.6 3 10.5 4.7 10.5 6.5v2H8v3h2.5v9.5H14V11.5h2.3l.4-3H14Z" />
  </svg>
)
