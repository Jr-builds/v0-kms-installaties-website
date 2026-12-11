import { SITE_NAME, SITE_URL } from '@/lib/metadata'
import { getStadNames } from '@/lib/steden'
import { googleReviewCount, trustLinks } from '@/lib/trust-links'

export const businessInfo = {
  name: SITE_NAME,
  url: SITE_URL,
  telephone: '+31782032858',
  email: 'info@kmsinstallaties.nl',
  address: {
    streetAddress: 'Voltastraat 6 62-A',
    postalCode: '3335 KK',
    addressLocality: 'Zwijndrecht',
    addressRegion: 'Zuid-Holland',
    addressCountry: 'NL',
  },
  openingHours: {
    days: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ] as const,
    opens: '07:00',
    closes: '20:00',
  },
  areaServedCities: getStadNames(),
  logo: '/KMS-Logo.png',
  image: '/electrician-professional-work.jpg',
  googleRating: {
    ratingValue: 5.0,
    reviewCount: googleReviewCount,
    url: trustLinks.googleReviews.href,
  },
} as const

/** Oprichters zoals vermeld op /over-ons. */
export const founderNames = ['Kerem Sen', 'Mevlüt Sümer'] as const

/** Openbare profielen van het bedrijf buiten de eigen site. */
export const businessProfileUrls = [
  'https://www.instagram.com/kmsinstallaties',
  'https://trustoo.nl/zuid-holland/zwijndrecht/elektricien/kms-installaties/',
] as const

/** Google Maps-vermelding van het bedrijf. */
export const businessMapUrl = trustLinks.googleReviews.href

/**
 * Coordinaten van de vestiging, gelezen uit de pin (`!3d<lat>!4d<lng>`)
 * in de Google Maps-URL. Geeft `null` als de URL geen pin bevat.
 */
export function getBusinessGeo(): { latitude: number; longitude: number } | null {
  const match = /!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/.exec(businessMapUrl)
  if (!match) return null
  const latitude = Number(match[1])
  const longitude = Number(match[2])
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return null
  return { latitude, longitude }
}

export function formatBusinessAddress(): string {
  const { streetAddress, postalCode, addressLocality } = businessInfo.address
  return `${streetAddress}, ${postalCode} ${addressLocality}`
}

/**
 * Kaart en routelink wijzen naar de vaste vermelding in Google Maps, los van
 * hoe het adres geschreven is. Een zoekopdracht op het adres met toevoeging
 * komt in Google Maps niet betrouwbaar op het juiste pand uit.
 */
export function getGoogleMapsUrl(): string {
  const match = /!1s0x[0-9a-f]+:(0x[0-9a-f]+)/i.exec(businessMapUrl)
  if (!match) return businessMapUrl
  return `https://www.google.com/maps?cid=${BigInt(match[1]).toString()}`
}

export function getGoogleMapsEmbedUrl(): string {
  const geo = getBusinessGeo()
  const query = geo
    ? `${geo.latitude},${geo.longitude}`
    : encodeURIComponent(`${businessInfo.address.postalCode} ${businessInfo.address.addressLocality}`)
  return `https://www.google.com/maps?q=${query}&z=15&output=embed`
}

export const phoneDisplay = '078 203 28 58'
export const phoneTelHref = 'tel:0782032858'
export const whatsAppHref = 'https://wa.me/31782032858'

/** Productie-ontvanger; live verzending gebruikt OFFERTE_RECIPIENT_EMAIL (issue #9). */
export const offerteRecipientEmail = businessInfo.email

export const openingHoursDisplay = 'Ma-zo 07:00-20:00'
export const openingHoursLongDisplay = 'Maandag t/m zondag, 07:00-20:00'

/** KvK-inschrijving (publiek register) */
export const kvkNumber = '99237075'

/**
 * BTW-identificatienummer (publiek, footer).
 * Optioneel overschrijven via `NEXT_PUBLIC_BTW_ID` in env.
 */
export const btwId = process.env.NEXT_PUBLIC_BTW_ID?.trim() || 'NL868887985B01'

export const ISDE_INFO_URL = 'https://www.rvo.nl/subsidies-financiering/isde'
