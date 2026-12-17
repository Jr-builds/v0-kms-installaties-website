import { notFound, permanentRedirect } from 'next/navigation'
import { getStadBySlug } from '@/lib/steden'

// Old city URLs (/elektra/<stad>) moved to /elektricien/<stad>.
interface OudeElektraStadPageProps {
  params: Promise<{ stad: string }>
}

export default async function OudeElektraStadPage({ params }: OudeElektraStadPageProps) {
  const { stad: slug } = await params
  const stad = getStadBySlug(slug.toLowerCase())
  if (!stad) notFound()

  permanentRedirect(`/elektricien/${stad.slug}`)
}
