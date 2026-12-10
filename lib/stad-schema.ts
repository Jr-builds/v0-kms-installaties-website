import { SITE_URL } from '@/lib/metadata'
import { BUSINESS_ID } from '@/lib/schema'
import { getStadLandingspad, type Stad, type StadDienst } from '@/lib/steden'

/** Werkgebieden in lib/steden.ts die een streek zijn en geen plaats. */
const streekSlugs = new Set(['alblasserwaard', 'hoeksche-waard'])

const dienstInfo: Record<
  StadDienst,
  {
    label: string
    path: string
    serviceType: string
    name: (stad: string) => string
    description: (stad: string) => string
  }
> = {
  elektra: {
    label: 'Elektra',
    path: '/elektra',
    serviceType: 'Elektricien',
    name: (stad) => `Elektricien in ${stad}`,
    description: (stad) =>
      `Elektra-installaties, groepenkasten, laadpalen en storingen voor particulieren en bedrijven in ${stad}.`,
  },
  airconditioning: {
    label: 'Airconditioning',
    path: '/airconditioning',
    serviceType: 'Airconditioning',
    name: (stad) => `Airco in ${stad}`,
    description: (stad) =>
      `Airco-advies, levering en installatie voor particulieren en bedrijven in ${stad}.`,
  },
}

export function buildStadBreadcrumbSchema(stad: Stad, dienst: StadDienst) {
  const info = dienstInfo[dienst]
  const items = [
    { name: 'Home', path: '/' },
    { name: info.label, path: info.path },
    { name: stad.name, path: getStadLandingspad(dienst, stad.slug) },
  ]

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  }
}

export function buildStadServiceSchema(stad: Stad, dienst: StadDienst) {
  const info = dienstInfo[dienst]

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: info.name(stad.name),
    serviceType: info.serviceType,
    description: info.description(stad.name),
    url: `${SITE_URL}${getStadLandingspad(dienst, stad.slug)}`,
    provider: { '@id': BUSINESS_ID },
    areaServed: {
      '@type': streekSlugs.has(stad.slug) ? 'AdministrativeArea' : 'City',
      name: stad.name,
    },
  }
}
