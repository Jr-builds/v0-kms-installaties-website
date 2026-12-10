import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/metadata'
import { getAllStadSlugs } from '@/lib/steden'

export default function sitemap(): MetadataRoute.Sitemap {
  const stadSlugs = getAllStadSlugs()

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/zakelijk`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/particulier`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/elektra`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/laadpaal`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/airconditioning`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/ventilatie`, changeFrequency: 'weekly', priority: 0.8 },
    {
      url: `${SITE_URL}/technisch-vastgoedbeheer`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/cameras-systemen`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/groepenkast-vervangen`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/storing-elektricien`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    { url: `${SITE_URL}/projecten`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${SITE_URL}/over-ons`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/contact`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/offerte`, changeFrequency: 'monthly', priority: 0.7 },
    {
      url: `${SITE_URL}/privacyverklaring`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    { url: `${SITE_URL}/cookies`, changeFrequency: 'yearly', priority: 0.3 },
    {
      url: `${SITE_URL}/algemene-voorwaarden`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]

  const cityRoutes: MetadataRoute.Sitemap = stadSlugs.flatMap((slug) => [
    {
      url: `${SITE_URL}/elektricien/${slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/airconditioning/${slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    },
  ])

  return [...staticRoutes, ...cityRoutes]
}
