import { btwId, businessInfo, kvkNumber } from '@/lib/business'
import { BUSINESS_ID } from '@/lib/schema'
import { serviceAreaProvinces } from '@/lib/service-area'
import { trustLinks } from '@/lib/trust-links'

export default async function StructuredData() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'Electrician', 'HVACBusiness'],
    '@id': BUSINESS_ID,
    name: businessInfo.name,
    url: businessInfo.url,
    telephone: businessInfo.telephone,
    email: businessInfo.email,
    vatID: btwId,
    iso6523Code: `0106:${kvkNumber}`,
    image: `${businessInfo.url}${businessInfo.image}`,
    logo: `${businessInfo.url}${businessInfo.logo}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: businessInfo.address.streetAddress,
      postalCode: businessInfo.address.postalCode,
      addressLocality: businessInfo.address.addressLocality,
      addressRegion: businessInfo.address.addressRegion,
      addressCountry: businessInfo.address.addressCountry,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [...businessInfo.openingHours.days],
        opens: businessInfo.openingHours.opens,
        closes: businessInfo.openingHours.closes,
      },
    ],
    areaServed: [
      ...serviceAreaProvinces.map((name) => ({
        '@type': 'AdministrativeArea' as const,
        name,
      })),
      ...businessInfo.areaServedCities.map((city) => ({
        '@type': 'City' as const,
        name: city,
      })),
    ],
    sameAs: [businessInfo.googleRating.url, trustLinks.werkspot.href],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}
