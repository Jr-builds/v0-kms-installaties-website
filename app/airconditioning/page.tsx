import type { Metadata } from 'next'
import Navbar from '@/components/navbar'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata.airconditioning
import Footer from '@/components/footer'
import TrustBar from '@/components/trust-bar'
import ServiceHero from '@/components/service-hero'
import DienstenGrid from '@/components/diensten-grid'
import WaaromKMS from '@/components/waarom-kms'
import MerkLogos from '@/components/merklogos'
import Reviews from '@/components/reviews'
import FAQ from '@/components/faq'
import ClosingCTA from '@/components/closing-cta'
import WerkgebiedLinks from '@/components/werkgebied-links'
import IsdeCallout from '@/components/isde-callout'
import { ServiceJsonLd } from '@/components/service-json-ld'
import { pageReviews } from '@/lib/reviews'
import { serviceAreaInPhrase } from '@/lib/service-area'

const dienstenCards = [
  { imageKey: 'airco.klimaatbeheersing' as const, imageLabel: 'Foto: kantoor klimaatbeheersing', title: 'Klimaatbeheersing kantoor & bedrijven', description: 'Complete klimaatoplossingen voor kantoren, winkels en bedrijfspanden. Comfortabel koelen, verwarmen en energiezuinig werken.' },
  { imageKey: 'airco.installatie' as const, imageLabel: 'Foto: wandunit airco installatie', title: 'Professionele installatie', description: 'Wandunits, plafondunits, multisplit-systemen' },
  { imageKey: 'airco.onderhoud' as const, imageLabel: 'Foto: airco onderhoud service', title: 'Service & onderhoud', description: 'Periodiek onderhoud, reiniging en controle voor optimale prestaties, een langere levensduur en een gezond binnenklimaat.' },
  { imageKey: 'airco.storingen' as const, imageLabel: 'Foto: airco storing reparatie', title: 'Storingen & reparaties', description: 'Snelle diagnose en vakkundige reparatie van airconditioningsystemen. Ook voor storingen en het vervangen van onderdelen.' },
  { imageKey: 'airco.levering' as const, imageLabel: 'Foto: airco unit showroom', title: 'Levering van airco-units', description: 'Levering van A-merk airconditioners voor woningen en bedrijven. Advies op maat en professionele installatie.' },
  { imageKey: 'airco.wifi' as const, imageLabel: 'Foto: slimme app bediening airco', title: 'Wifi-modules & slimme bediening', description: 'Bedien uw airconditioning eenvoudig via uw smartphone. Slimme wifi-oplossingen voor optimaal comfort en energiebesparing.' },
]

const waaromItems = [
  {
    title: 'STEK-gecertificeerd',
    description:
      'Wij zijn STEK-gecertificeerd en bevoegd om met koudemiddelen te werken. Zo bent u verzekerd van een veilige en professionele installatie volgens de geldende regelgeving.',
  },
  {
    title: 'A-merk apparatuur',
    description:
      'Wij werken uitsluitend met betrouwbare A-merken zoals Mitsubishi Electric, Daikin en LG. Dat betekent kwaliteit, energiezuinigheid en een lange levensduur.',
  },
  {
    title: 'Koelen én verwarmen het hele jaar door',
    description:
      'Met een moderne airconditioning geniet u in de zomer van verkoeling en in de winter van comfortabele verwarming. Wij adviseren de juiste oplossing voor uw woning of bedrijf.',
  },
]

const reviews = pageReviews.airconditioning

const faqItems = [
  { question: 'Zijn jullie STEK-gecertificeerd?', answer: 'Ja, wettelijk verplicht voor koelmiddelen en wij voldoen hieraan. Dit garandeert dat het werk veilig en conform de regelgeving wordt uitgevoerd.' },
  { question: 'Kan een airco ook verwarmen?', answer: 'Ja, moderne airco-systemen zijn ook warmtepompen en verwarmen efficiënt. In de winter kunt u uw airco gebruiken als verwarmingsbron.' },
  { question: 'Hoe lang duurt een airco installatie?', answer: 'Gemiddeld 1 werkdag voor een standaard wandunit. Bij grotere installaties of meerdere units kan dit langer duren.' },
  { question: 'Is een airco subsidiabel?', answer: 'Nee. Een airco is een lucht-lucht-warmtepomp, en daarvoor geeft de ISDE volgens RVO geen subsidie. Wilt u weten welke regelingen er voor uw woning wel zijn? Kijk op rvo.nl of vraag het ons.' },
]

export default function AirconditioningPage() {
  return (
    <>
      <ServiceJsonLd
        name="Airconditioning Installatie & Onderhoud"
        description={`STEK-gecertificeerde airco-installatie en onderhoud met A-merken zoals Mitsubishi, Daikin en LG. Particulier en zakelijk ${serviceAreaInPhrase}.`}
        path="/airconditioning"
        faqItems={faqItems}
      />
      <Navbar />
      <main id="main-content">
        <ServiceHero
          title="Comfortabel koelen én verwarmen met een energiezuinige airco."
          subtitle="Levering, installatie en onderhoud van A-merk airconditioning."
          imageKey="hero.airconditioning"
          textNamespace="airconditioning.hero"
          offerteDienst="airconditioning"
        />
        <TrustBar variant="slim" />

        <section className="bg-white py-8">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <IsdeCallout variant="airconditioning" />
          </div>
        </section>

        <section className="bg-white py-12">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <blockquote className="text-xl font-semibold italic text-gray-700 border-l-4 border-l-kms-yellow pl-6">
              &ldquo;Altijd een comfortabel binnenklimaat, vakkundig geregeld via A-merk airconditioning.&rdquo;
            </blockquote>
          </div>
        </section>

        <DienstenGrid title="Onze airconditioning diensten" titleKey="airconditioning.diensten.title" cards={dienstenCards} />
        <WaaromKMS items={waaromItems} namespace="airconditioning.waarom" />
        <MerkLogos brands={['Mitsubishi Heavy', 'Daikin', 'LG', 'Mitsubishi Electric']} />
        <Reviews reviews={reviews} title="Klanten over onze airco installaties" />
        <FAQ items={faqItems} namespace="airconditioning.faq" />
        <WerkgebiedLinks dienst="airconditioning" />
        <ClosingCTA primaryHref="/offerte?dienst=airconditioning" />
      </main>
      <Footer />
    </>
  )
}
