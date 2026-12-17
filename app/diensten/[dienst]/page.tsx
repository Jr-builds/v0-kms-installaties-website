import { notFound, permanentRedirect } from 'next/navigation'

// Service pages used to live under /diensten/<dienst>; they are top-level now.
const OUDE_DIENST_PADEN: Record<string, string> = {
  elektra: '/elektra',
  laadpaal: '/laadpaal',
  airconditioning: '/airconditioning',
  ventilatie: '/ventilatie',
  'technisch-vastgoedbeheer': '/technisch-vastgoedbeheer',
  'cameras-systemen': '/cameras-systemen',
  'groepenkast-vervangen': '/groepenkast-vervangen',
  'storing-elektricien': '/storing-elektricien',
  airco: '/airconditioning',
  cameras: '/cameras-systemen',
  vastgoedbeheer: '/technisch-vastgoedbeheer',
  laadpalen: '/laadpaal',
}

interface OudeDienstPageProps {
  params: Promise<{ dienst: string }>
}

export default async function OudeDienstPage({ params }: OudeDienstPageProps) {
  const { dienst } = await params
  const doel = Object.hasOwn(OUDE_DIENST_PADEN, dienst.toLowerCase())
    ? OUDE_DIENST_PADEN[dienst.toLowerCase()]
    : undefined
  if (!doel) notFound()

  permanentRedirect(doel)
}
