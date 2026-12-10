import type { Metadata } from 'next'
import { getImage, requireImageSrc, type SiteImageKey } from '@/lib/images'
import { serviceAreaDisplay, serviceAreaInPhrase } from '@/lib/service-area'

export const SITE_NAME = 'KMS Installaties'

/** Normaliseert o.a. per ongeluk `https:/domain` → `https://domain`. */
function resolveSiteUrl(): string {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://kmsinstallaties.nl').trim()
  try {
    return new URL(raw).origin
  } catch {
    return 'https://kmsinstallaties.nl'
  }
}

export const SITE_URL = resolveSiteUrl()
export const SITE_LOGO = '/KMS-Logo.png'

export const OG_IMAGE = '/og-image.jpg'
export const OG_IMAGE_ALT = `KMS Installaties, Elektra & Airconditioning ${serviceAreaInPhrase}`
export const OG_IMAGE_WIDTH = 1200
export const OG_IMAGE_HEIGHT = 630

interface PageMetadataOptions {
  title: string
  description: string
  path: string
  imageKey?: SiteImageKey
}

export function createPageMetadata({
  title,
  description,
  path,
  imageKey = 'hero.home',
}: PageMetadataOptions): Metadata {
  const image = getImage(imageKey)
  const imageUrl = requireImageSrc(image, OG_IMAGE)

  return {
    title: {
      absolute: title,
    },
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url: path,
      locale: 'nl_NL',
      type: 'website',
      siteName: SITE_NAME,
      images: [
        {
          url: imageUrl,
          alt: image.alt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  }
}

export const defaultMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    shortcut: '/favicon.ico',
  },
  other: {
    'msapplication-TileImage': '/mstile-270x270.png',
  },
  title: {
    default: 'KMS Installaties | Elektra & Airconditioning Zwijndrecht',
    template: '%s | KMS Installaties',
  },
  description:
    `KMS Installaties: vakkundige elektra, laadpalen, airconditioning, ventilatie, vastgoedbeheer en camerasystemen ${serviceAreaInPhrase}. Bereikbaar ma-zo 07:00-20:00. NEN 3140, STEK en VCA gecertificeerd.`,
  keywords: [
    'elektra installatie',
    'laadpaal installeren',
    'laadpaal installatie',
    'airconditioning',
    'ventilatie',
    'camerasystemen',
    'technisch vastgoedbeheer',
    'Zwijndrecht',
    'Rotterdam',
    'Zuid-Holland',
    'Brabant',
    'Zeeland',
    'Utrecht',
    'NEN 3140',
    'STEK',
  ],
  openGraph: {
    locale: 'nl_NL',
    type: 'website',
    siteName: SITE_NAME,
    images: [
      {
        url: OG_IMAGE,
        width: OG_IMAGE_WIDTH,
        height: OG_IMAGE_HEIGHT,
        alt: OG_IMAGE_ALT,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: [OG_IMAGE],
  },
}

export const pageMetadata = {
  zakelijk: createPageMetadata({
    title: 'Installatiepartner voor bedrijven en aannemers | KMS Installaties',
    description:
      'KMS Installaties uit Zwijndrecht voor zakelijke elektra, airco, ventilatie en laadpunten. Ook inzetbaar als elektrotechnisch onderaannemer.',
    path: '/zakelijk',
    imageKey: 'home.tegel.zakelijk',
  }),
  particulier: createPageMetadata({
    title: 'Elektricien, airco en laadpaal voor thuis | KMS Installaties',
    description:
      'Een groepenkast vervangen, thuislaadpaal of airco installeren? KMS Installaties uit Zwijndrecht adviseert en monteert. Vraag vrijblijvend een offerte aan.',
    path: '/particulier',
    imageKey: 'hero.elektra',
  }),
  home: createPageMetadata({
    title: 'KMS Installaties Zwijndrecht | Elektricien, airco & laadpalen',
    description:
      `Vakkundige elektra, laadpalen, airconditioning, ventilatie, vastgoedbeheer en camerasystemen ${serviceAreaInPhrase}. Bereikbaar ma-zo 07:00-20:00. NEN 3140, STEK en VCA gecertificeerd.`,
    path: '/',
    imageKey: 'hero.home',
  }),
  elektra: createPageMetadata({
    title: 'Elektricien | Groepenkast, installatie & storingen',
    description:
      `Complete elektrische installaties voor particulier en bedrijf ${serviceAreaInPhrase}. Groepenkasten, laadpalen en storingen. NEN-gecertificeerd met groepenverklaring.`,
    path: '/elektra',
    imageKey: 'hero.elektra',
  }),
  laadpaal: createPageMetadata({
    title: 'Laadpaal laten installeren | Thuis en zakelijk',
    description:
      `Laadpaal installatie thuis of op kantoor ${serviceAreaInPhrase}. Advies over meterkast, slim laden en installatie van Alfen en Zaptec laadpalen. NEN-gecertificeerd.`,
    path: '/laadpaal',
    imageKey: 'hero.laadpaal',
  }),
  airconditioning: createPageMetadata({
    title: 'Airco laten installeren | Levering, montage & onderhoud',
    description:
      `STEK-gecertificeerde airco-installatie en onderhoud met A-merken zoals Mitsubishi, Daikin en LG. Particulier en zakelijk ${serviceAreaInPhrase}.`,
    path: '/airconditioning',
    imageKey: 'hero.airconditioning',
  }),
  ventilatie: createPageMetadata({
    title: 'Ventilatie & WTW-systemen | ISDE-advies',
    description:
      `WTW-systemen, mechanische ventilatie en onderhoud voor woning en utiliteit. Gratis advies over ISDE-subsidie ${serviceAreaInPhrase}.`,
    path: '/ventilatie',
    imageKey: 'hero.ventilatie',
  }),
  vastgoedbeheer: createPageMetadata({
    title: 'Technisch Vastgoedbeheer | Vaste Onderhoudscontracten',
    description:
      `Zorgeloos technisch beheer van uw pand. Storingen, onderhoud en inspectie voor gebouweigenaren en VvE-beheerders ${serviceAreaInPhrase}.`,
    path: '/technisch-vastgoedbeheer',
    imageKey: 'hero.vastgoedbeheer',
  }),
  cameras: createPageMetadata({
    title: "Camera's & Beveiligingssystemen | AVG-compliant",
    description:
      "Camerasystemen voor woning en bedrijf, met oog voor privacy, app-koppeling, NVR-opslag en jaarlijks onderhoud.",
    path: '/cameras-systemen',
    imageKey: 'hero.cameras',
  }),
  projecten: createPageMetadata({
    title: 'Onze Projecten',
    description:
      `Bekijk afgeronde projecten in elektra, airconditioning, ventilatie en camerabeveiliging ${serviceAreaInPhrase}. Van Zwijndrecht tot Rotterdam en omgeving.`,
    path: '/projecten',
    imageKey: 'project.elektra',
  }),
  overOns: createPageMetadata({
    title: 'Over Ons | Vakmanschap uit Zwijndrecht',
    description:
      `KMS Installaties is opgericht door Kerem Sen en Mevlüt Sümer. 10+ jaar ervaring, 200+ projecten en werkgebied ${serviceAreaDisplay}.`,
    path: '/over-ons',
    imageKey: 'hero.home',
  }),
  contact: createPageMetadata({
    title: 'Contact & Storingsmelding | 078 203 28 58',
    description:
      'Storingsmelding, vragen of spoed? Bel 078 203 28 58. Bereikbaar ma-zo 07:00-20:00, bij storingen altijd. Voltastraat 6 62-A, Zwijndrecht.',
    path: '/contact',
    imageKey: 'hero.home',
  }),
  offerte: createPageMetadata({
    title: 'Offerte Aanvragen | Reactie binnen 1 Werkdag',
    description:
      'Vraag een vrijblijvende offerte aan voor elektra, laadpaal, airco, ventilatie of camerasystemen. Reactie binnen 1 werkdag.',
    path: '/offerte',
    imageKey: 'hero.home',
  }),
  privacy: createPageMetadata({
    title: 'Privacyverklaring',
    description:
      'Lees hoe KMS Installaties omgaat met uw persoonsgegevens bij contact, offertes en storingsmeldingen.',
    path: '/privacyverklaring',
    imageKey: 'hero.home',
  }),
  cookies: createPageMetadata({
    title: 'Cookiebeleid',
    description:
      'Welke cookies KMS Installaties gebruikt, waarom, en hoe u cookies kunt beheren of verwijderen.',
    path: '/cookies',
    imageKey: 'hero.home',
  }),
  terms: createPageMetadata({
    title: 'Algemene Voorwaarden',
    description:
      'Algemene voorwaarden voor offertes en opdrachten van KMS Installaties.',
    path: '/algemene-voorwaarden',
    imageKey: 'hero.home',
  }),
  groepenkastVervangen: createPageMetadata({
    title: 'Groepenkast vervangen of uitbreiden | KMS Installaties',
    description:
      'Uw groepenkast vervangen of uitbreiden, 1-fase of 3-fase? KMS Installaties uit Zwijndrecht adviseert en monteert. Vraag vrijblijvend een offerte aan.',
    path: '/groepenkast-vervangen',
    imageKey: 'elektra.groepenkast',
  }),
  storingElektricien: createPageMetadata({
    title: 'Storing elektricien: stroomuitval, aardlek of kortsluiting | KMS Installaties',
    description:
      'Stroomuitval, een aardlekschakelaar die uitvalt of kortsluiting? Lees wat u zelf kunt controleren en wanneer u een elektricien van KMS Installaties belt.',
    path: '/storing-elektricien',
    imageKey: 'elektra.storingen',
  }),
} as const
