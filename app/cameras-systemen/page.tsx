import type { Metadata } from 'next'
import Navbar from '@/components/navbar'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata.cameras
import Footer from '@/components/footer'
import TrustBar from '@/components/trust-bar'
import ServiceHero from '@/components/service-hero'
import DienstenGrid from '@/components/diensten-grid'
import WaaromKMS from '@/components/waarom-kms'
import Reviews from '@/components/reviews'
import FAQ from '@/components/faq'
import ClosingCTA from '@/components/closing-cta'
import { ServiceJsonLd } from '@/components/service-json-ld'
import { pageReviews } from '@/lib/reviews'

const dienstenCards = [
  { imageKey: 'camera.installatie' as const, imageLabel: 'Foto: camera bekabeling installatie', title: 'Installatie & montage', description: 'Professionele installatie van camerasystemen, inclusief bekabeling, PoE-netwerk, recorder en optimale cameraposities voor maximale beveiliging.' },
  { imageKey: 'camera.inbedrijfstelling' as const, imageLabel: 'Foto: camera configuratie systeem', title: 'Inbedrijfstelling', description: 'Complete configuratie van het camerasysteem, inclusief bewegingsdetectie, privacyzones, beeldkwaliteit en uitgebreide functietesten.' },
  { imageKey: 'camera.levering' as const, imageLabel: 'Foto: camera assortiment buiten', title: 'Cameralevering', description: "Levering van hoogwaardige camerasystemen voor woningen en bedrijven. Keuze uit diverse camera's, recorders en complete beveiligingsoplossingen." },
  { imageKey: 'camera.app' as const, imageLabel: 'Foto: smartphone app camera live', title: 'App-koppeling', description: 'Veilige app-koppeling voor live meekijken, terugkijken van opnames en het beheren van gebruikers en meldingen op afstand.' },
  { imageKey: 'camera.onderhoud' as const, imageLabel: 'Foto: camera onderhoud reparatie', title: 'Storingen, reparaties & onderhoud', description: 'Snelle diagnose, reparatie en periodiek onderhoud van camerasystemen. Inclusief software-updates, controles en optimalisatie van de installatie.' },
]

const waaromItems = [
  { title: 'Ingericht met oog voor privacy', description: "Wij richten de camera's zo in dat ze alleen filmen wat nodig is, en leggen uit wat u zelf moet regelen, zoals een bordje of sticker en de bewaartermijn." },
  { title: 'Lokale NVR-opslag', description: 'Beelden worden lokaal opgeslagen, zonder cloud. De bewaartermijn stellen we samen met u in: zo kort als nodig.' },
  { title: 'Woning en bedrijf', description: "Van 2 camera's bij een voordeur tot een volledig beveiligingssysteem voor een bedrijfspand." },
]

const reviews = pageReviews.cameras

const faqItems = [
  { question: 'Installeren jullie AVG-conform?', answer: "Wij installeren met oog voor de AVG: de camera's filmen alleen wat nodig is, en waar het kan stellen we privacyzones in. Of het gebruik aan de AVG voldoet, hangt ook af van hoe u de camera gebruikt. Wij leggen uit wat u zelf moet regelen, zoals een bordje of sticker en een bewaartermijn. Voor bedrijven gelden extra regels, bijvoorbeeld als er personeel in beeld komt. U kunt uw camera vrijwillig aanmelden bij Camera in Beeld van de politie." },
  { question: 'Hoelang worden beelden bewaard?', answer: 'Zo kort als nodig. Wij stellen de bewaartermijn samen met u in op de recorder (NVR). Voor een camera bij uw woning noemt de Autoriteit Persoonsgegevens als voorbeeld 24 uur. Een bedrijf mag beelden van een incident, zoals een diefstal, bewaren tot het incident is afgehandeld. De beelden blijven lokaal, zonder cloud.' },
  { question: 'Kan ik live meekijken via mijn telefoon?', answer: 'Ja, wij koppelen het systeem aan een app naar keuze. U kunt op elk moment en overal live meekijken op uw smartphone of tablet.' },
  { question: 'Werken jullie ook voor bedrijven?', answer: 'Ja, van kleine woning tot groot bedrijfspand. Wij leveren, installeren en onderhouden camerasystemen voor zowel particulieren als zakelijke klanten.' },
]

export default function CamerasSystemenPage() {
  return (
    <>
      <ServiceJsonLd
        name="Camera's & Beveiligingssystemen"
        description="Camerasystemen voor woning en bedrijf, met oog voor privacy, app-koppeling, NVR-opslag en jaarlijks onderhoud."
        path="/cameras-systemen"
        faqItems={faqItems}
      />
      <Navbar />
      <main id="main-content">
        <ServiceHero
          title="Altijd zicht op uw pand, met oog voor privacy"
          subtitle="Wij leveren en installeren hoogwaardige camerasystemen voor woningen en bedrijven. Inclusief app-bediening, meldingen op afstand en professioneel onderhoud."
          imageKey="hero.cameras"
          textNamespace="cameras.hero"
          offerteDienst="cameras"
        />
        <TrustBar variant="slim" />

        <section className="bg-white py-12">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <blockquote className="text-xl font-semibold italic text-gray-700 border-l-4 border-l-kms-yellow pl-6">
              &ldquo;Met een goed camerasysteem heeft u altijd zicht op wat er gebeurt. Van bedrijfspand tot woning, KMS levert, monteert en beheert camerasystemen die passen bij uw beveiligingsvraag.&rdquo;
            </blockquote>
          </div>
        </section>

        <DienstenGrid title="Onze camera diensten" titleKey="cameras.diensten.title" cards={dienstenCards} />
        <WaaromKMS items={waaromItems} />
        <Reviews reviews={reviews} title="Klanten over onze camerasystemen" />
        <FAQ items={faqItems} namespace="cameras.faq" />
        <ClosingCTA primaryHref="/offerte?dienst=cameras" />
      </main>
      <Footer />
    </>
  )
}
