import { JsonLd } from '@/components/service-json-ld'
import { buildFaqPageSchema, type FaqItem } from '@/lib/schema'
import { buildStadBreadcrumbSchema, buildStadServiceSchema } from '@/lib/stad-schema'
import type { Stad, StadDienst } from '@/lib/steden'

interface StadJsonLdProps {
  stad: Stad
  dienst: StadDienst
  /** Alleen meegeven als dezelfde vragen zichtbaar op de pagina staan. */
  faqItems?: FaqItem[]
}

/** BreadcrumbList + Service voor stadspagina's, plus FAQPage als er een FAQ op de pagina staat. */
export default function StadJsonLd({ stad, dienst, faqItems }: StadJsonLdProps) {
  return (
    <>
      <JsonLd data={buildStadBreadcrumbSchema(stad, dienst)} />
      <JsonLd data={buildStadServiceSchema(stad, dienst)} />
      {faqItems && faqItems.length > 0 && <JsonLd data={buildFaqPageSchema(faqItems)} />}
    </>
  )
}
