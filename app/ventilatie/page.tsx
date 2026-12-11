import type { Metadata } from 'next'
import Navbar from '@/components/navbar'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata.ventilatie
import Footer from '@/components/footer'
import TrustBar from '@/components/trust-bar'
import ServiceHero from '@/components/service-hero'
import DienstenGrid from '@/components/diensten-grid'
import WaaromKMS from '@/components/waarom-kms'
import MerkLogos from '@/components/merklogos'
import Reviews from '@/components/reviews'
import FAQ from '@/components/faq'
import ClosingCTA from '@/components/closing-cta'
import IsdeCallout from '@/components/isde-callout'
import { ServiceJsonLd } from '@/components/service-json-ld'
import { pageReviews } from '@/lib/reviews'
import { serviceAreaInPhrase } from '@/lib/service-area'

const dienstenCards = [
  { imageKey: 'ventilatie.lbk' as const, imageLabel: 'Foto: luchtbehandelingskast utiliteit', title: 'Luchtbehandelingskasten (LBK) voor utiliteit', description: 'Levering, installatie en onderhoud van luchtbehandelingskasten voor utiliteitsgebouwen. Inclusief filtervervanging, inspecties en GBS-controles.' },
  { imageKey: 'ventilatie.wtw' as const, imageLabel: 'Foto: WTW systeem woning', title: 'WTW-systemen', description: 'Ontwerp, levering en installatie van WTW-systemen voor woningen en utiliteitsgebouwen. Energiezuinige ventilatie met warmteterugwinning voor een gezond binnenklimaat.' },
  { imageKey: 'ventilatie.mechanisch' as const, imageLabel: 'Foto: mechanische ventilatie installatie', title: 'Mechanische ventilatie', description: 'Professionele aanleg, vervanging en onderhoud van mechanische ventilatiesystemen. Voor een gezonde luchtkwaliteit en optimale ventilatie in iedere ruimte.' },
  { imageKey: 'ventilatie.dakventilator' as const, imageLabel: 'Foto: dakventilator plat dak', title: 'Dakventilatoren', description: 'Ontwerp, aanleg en vervanging' },
  { imageKey: 'ventilatie.onderhoud' as const, imageLabel: 'Foto: ventilatie onderhoud filter', title: 'Onderhoud & storingen', description: 'Snelle diagnose, regelmatig onderhoud, rapportage' },
]

const waaromItems = [
  { title: 'Advies over ISDE-subsidie', description: 'Een WTW-installatie kan onder voorwaarden subsidie krijgen. Wij kijken gratis met u mee of uw situatie in aanmerking komt.' },
  { title: 'Energiezuinig advies', description: 'Wij adviseren altijd de meest energiezuinige oplossing voor uw situatie.' },
  { title: 'Particulier en zakelijk', description: 'Van woning tot utiliteitsgebouw, wij installeren en onderhouden alle typen systemen.' },
]

const reviews = pageReviews.ventilatie

const faqItems = [
  { question: 'Wat is een WTW-systeem?', answer: 'WTW staat voor warmteterugwinning. Het systeem ventileert verse lucht naar binnen terwijl het de warmte uit de afgevoerde lucht hergebruikt. Dit bespaart energie en verbetert de luchtkwaliteit.' },
  { question: 'Is een WTW-installatie subsidiabel?', answer: 'Soms. Een WTW-installatie kan onder voorwaarden ISDE-subsidie krijgen. Of u in aanmerking komt, hangt onder meer af van uw woning en van de andere maatregelen die u neemt. De actuele voorwaarden staan op rvo.nl. Wij kijken graag gratis met u mee.' },
  { question: 'Hoe vaak moet ventilatie onderhouden worden?', answer: 'Minimaal een keer per jaar voor optimale werking. Filters moeten regelmatig vervangen worden om luchtkwaliteit en energieverbruik op peil te houden.' },
  { question: 'Wat kost een WTW-installatie?', answer: 'Dit hangt af van uw woning en de gewenste oplossing. Vraag een vrijblijvende offerte aan via ons contactformulier.' },
  { question: 'Komen jullie ook voor kleine storingen?', answer: 'Ja, ook voor onderhoud en kleine reparaties zijn wij bereikbaar. Wij zijn beschikbaar van maandag tot zondag 07:00-20:00. Bij storingen kunt u ons ook buiten die tijden bellen.' },
]

export default function VentilatiePage() {
  return (
    <>
      <ServiceJsonLd
        name="Ventilatie & WTW-systemen"
        description={`WTW-systemen, mechanische ventilatie en onderhoud voor woning en utiliteit. Gratis advies over ISDE-subsidie ${serviceAreaInPhrase}.`}
        path="/ventilatie"
        faqItems={faqItems}
      />
      <Navbar />
      <main id="main-content">
        <ServiceHero
          title="Gezonde lucht in elke ruimte, inclusief advies over ISDE-subsidie"
          subtitle="WTW-systemen, mechanische ventilatie en onderhoud voor particulier en bedrijf."
          imageKey="hero.ventilatie"
          textNamespace="ventilatie.hero"
          offerteDienst="ventilatie"
        />
        <TrustBar variant="slim" />

        <section className="bg-white py-8">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <IsdeCallout variant="ventilatie" />
          </div>
        </section>

        <section className="bg-white py-12">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <blockquote className="text-xl font-semibold italic text-gray-700 border-l-4 border-l-kms-yellow pl-6">
              &ldquo;Slechte ventilatie zorgt voor vocht, schimmel en vermoeidheid. Een goed systeem lost dit op. Wij adviseren en installeren van A tot Z.&rdquo;
            </blockquote>
          </div>
        </section>

        <DienstenGrid title="Onze ventilatiediensten" titleKey="ventilatie.diensten.title" cards={dienstenCards} />
        <WaaromKMS items={waaromItems} />
        <MerkLogos brands={['Itho Daalderop', 'DUCO']} />
        <Reviews reviews={reviews} title="Klanten over onze ventilatie installaties" />
        <FAQ items={faqItems} namespace="ventilatie.faq" />
        <ClosingCTA primaryHref="/offerte?dienst=ventilatie" />
      </main>
      <Footer />
    </>
  )
}
