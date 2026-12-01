import type { Metadata } from 'next'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import SpecialistCard from '@/components/specialist-card'
import ClosingCTA from '@/components/closing-cta'
import StatsBar from '@/components/stats-bar'
import Reviews from '@/components/reviews'
import Werkgebied from '@/components/werkgebied'
import { pageReviews } from '@/lib/reviews'
import { pageMetadata } from '@/lib/metadata'
import { serviceAreaFromZwijndrecht } from '@/lib/service-area'
import { siteStats } from '@/lib/site-stats'
import { getImage } from '@/lib/images'

export const metadata: Metadata = pageMetadata.overOns

const reviews = pageReviews.overOns

const specialists = [
  { name: 'Kerem Sen', role: 'Eigenaar & Elektrotechnicus', imageKey: 'team.kerem' },
  { name: 'Mevlut Sumer', role: 'Eigenaar & Installatiespecialist', imageKey: 'team.mevlut' },
] as const

export default function OverOnsPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <section className="hero-navy py-16 sm:py-24">
          <div className="hero-navy-content max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="heading-hero-home text-white mb-5">
              Vakmanschap met een persoonlijk verhaal
            </h1>
            <p className="text-blue-200 text-lg leading-relaxed max-w-2xl mx-auto">
              KMS Installaties is opgericht door Kerem Sen en Mevlut Sumer, twee vakmannen met een gedeelde passie voor techniek en kwaliteit. {serviceAreaFromZwijndrecht}
            </p>
          </div>
        </section>

        <section className="bg-white py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="heading-section text-center mb-10 text-kms-navy">
              Onze specialisten
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
              {specialists.map((person) => {
                const photo = getImage(person.imageKey)
                return (
                  <SpecialistCard
                    key={person.name}
                    name={person.name}
                    role={person.role}
                    imageSrc={photo.src ?? ''}
                    imageAlt={photo.alt}
                  />
                )
              })}
            </div>
          </div>
        </section>

        <StatsBar
          columns={4}
          size="md"
          items={[
            {
              value: siteStats.jaren.value,
              valueKey: siteStats.jaren.key,
              valueLabel: siteStats.jaren.editorLabel,
              label: 'Jaar',
              sub: 'Vakmanschap',
            },
            {
              value: siteStats.projecten.value,
              valueKey: siteStats.projecten.key,
              valueLabel: siteStats.projecten.editorLabel,
              label: 'Afgeronde',
              sub: 'projecten',
            },
            {
              value: siteStats.reviews.value,
              valueKey: siteStats.reviews.key,
              valueLabel: siteStats.reviews.editorLabel,
              label: 'Vijfsterren',
              sub: 'reviews',
            },
            { value: '4', label: 'Regio\'s', sub: 'Actief' },
          ]}
        />

        <Reviews reviews={reviews} title="Wat klanten zeggen" columns={4} />

        <Werkgebied />

        <ClosingCTA />
      </main>
      <Footer />
    </>
  )
}
