import Link from 'next/link'
import { steden, getStadLandingspad, type StadDienst } from '@/lib/steden'
import { serviceAreaFromZwijndrecht } from '@/lib/service-area'

type WerkgebiedDienst = 'elektricien' | 'airconditioning'

const DIENST_CONFIG: Record<WerkgebiedDienst, { stadDienst: StadDienst; label: string }> = {
  elektricien: { stadDienst: 'elektra', label: 'Elektricien' },
  airconditioning: { stadDienst: 'airconditioning', label: 'Airco' },
}

interface WerkgebiedLinksProps {
  dienst: WerkgebiedDienst
}

export default function WerkgebiedLinks({ dienst }: WerkgebiedLinksProps) {
  const { stadDienst, label } = DIENST_CONFIG[dienst]

  return (
    <section className="bg-white py-12 sm:py-16" aria-labelledby="werkgebied-heading">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 id="werkgebied-heading" className="heading-section text-kms-navy mb-3">
            Werkgebied
          </h2>
          <p className="text-gray-600 leading-relaxed max-w-2xl mx-auto">
            {serviceAreaFromZwijndrecht} Kies uw plaats voor meer informatie.
          </p>
        </div>
        <ul className="flex flex-wrap justify-center gap-2">
          {steden.map((stad) => (
            <li key={stad.slug}>
              <Link
                href={getStadLandingspad(stadDienst, stad.slug)}
                className="inline-flex items-center rounded-full bg-kms-navy/8 px-4 py-2 text-sm font-medium text-kms-navy transition-colors hover:bg-kms-navy/12 hover:ring-1 hover:ring-kms-navy/20"
              >
                {`${label} ${stad.name}`}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
