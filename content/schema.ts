import { especialidades, exames, odontologia, procedimentos, resultados, site } from './lp'

/**
 * JSON-LD montado a partir de content/lp.ts, para a proposta ficar coerente
 * mesmo em dado estruturado. A página inteira é `noindex`, mas o schema
 * continua descrevendo a SAMEDE de verdade, não a Conexxio.
 */
export function buildJsonLd() {
  const orgId = `${site.url}#clinic`

  const address = {
    '@type': 'PostalAddress',
    streetAddress: 'Rua Transamazônica, 22',
    addressLocality: 'São Paulo',
    addressRegion: 'SP',
    addressCountry: 'BR',
  }

  const services = [
    ...especialidades.items.map((i) => i.title),
    ...exames.items.map((i) => i.title),
    ...procedimentos.items.map((i) => i.title),
    ...odontologia.items.map((i) => i.title),
  ]

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalClinic',
        '@id': orgId,
        name: 'SAMEDE',
        url: site.url,
        logo: { '@type': 'ImageObject', url: `${site.url.replace(/\/$/, '')}${site.logo}` },
        image: `${site.url.replace(/\/$/, '')}${site.logo}`,
        description:
          'Policlínica na Cidade Dutra, Zona Sul de São Paulo. Mais de 20 especialidades médicas, exames, procedimentos ambulatoriais e odontologia num só endereço.',
        telephone: site.phoneSchema,
        email: site.email,
        address,
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '07:00',
            closes: '18:00',
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Saturday'],
            opens: '08:00',
            closes: '12:00',
          },
        ],
        availableService: services.map((name) => ({
          '@type': 'MedicalProcedure',
          name,
        })),
        medicalSpecialty: especialidades.items.map((i) => i.title),
      },
      {
        '@type': 'WebPage',
        '@id': `${site.url}#webpage`,
        url: site.url,
        name: site.title,
        description: site.description,
        inLanguage: 'pt-BR',
        isPartOf: { '@id': orgId },
        about: { '@id': orgId },
      },
      {
        '@type': 'Review',
        itemReviewed: { '@id': orgId },
        author: { '@type': 'Person', name: resultados.quotes[0].name },
        reviewBody: resultados.quotes[0].text,
      },
      {
        '@type': 'Review',
        itemReviewed: { '@id': orgId },
        author: { '@type': 'Person', name: resultados.quotes[1].name },
        reviewBody: resultados.quotes[1].text,
      },
    ],
  }
}
