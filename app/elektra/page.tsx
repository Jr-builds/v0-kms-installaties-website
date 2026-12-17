import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Navbar from '@/components/navbar'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata.elektra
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
import { ServiceJsonLd } from '@/components/service-json-ld'
import { pageReviews } from '@/lib/reviews'
import { serviceAreaInPhrase } from '@/lib/service-area'

const dienstenCards = [
  { imageKey: 'elektra.huisinstallatie' as const, imageLabel: 'Foto: huisinstallatie nieuwbouw', title: 'Huisinstallaties (Nieuwbouw & Bestaande Bouw)', description: 'Complete elektrotechnische installaties voor nieuwbouw, renovatie en bestaande woningen. Veilig, vakkundig en volgens de nieuwste normen.' },
  { imageKey: 'elektra.renovatie' as const, imageLabel: 'Foto: renovatie bedrading', title: 'Renovatie & Verbouwingen', description: 'Wij vernieuwen bestaande installaties, vervangen oude bedrading en breiden uw elektra veilig uit tijdens renovaties en verbouwingen.' },
  { imageKey: 'elektra.groepenkast' as const, imageLabel: 'Foto: groepenkast modern', title: 'Groepen- & Meterkasten', description: 'Vervanging, uitbreiding en modernisering van groepenkasten. Inclusief aardlekbeveiliging, extra groepen en veilige afwerking.' },
  { imageKey: 'elektra.verlichting' as const, imageLabel: 'Foto: LED verlichting interieur', title: 'Binnen- & Buitenverlichting', description: 'Energiezuinige LED-verlichting voor binnen en buiten. Van sfeerverlichting tot functionele verlichting voor woningen en bedrijven.' },
  { imageKey: 'elektra.keukenBadkamer' as const, imageLabel: 'Foto: elektra keuken badkamer', title: 'Elektra in Keuken & Badkamer', description: 'Veilige aansluitingen voor keukens en badkamers, inclusief kookgroepen, verlichting, stopcontacten en afzuiging.' },
  { imageKey: 'elektra.cameras' as const, imageLabel: 'Foto: camera bewaking systeem', title: 'Camerasystemen', description: "Professionele beveiligingscamera's voor woningen en bedrijven. Altijd zicht op uw eigendommen, waar u ook bent." },
  { imageKey: 'elektra.storingen' as const, imageLabel: 'Foto: storingsmelding elektricien', title: 'Storingen & Onderhoud', description: 'Snel ter plaatse bij storingen, kortsluiting en stroomuitval. Ook voor periodiek onderhoud en veiligheidscontroles.' },
]

const dienstLinks = [
  { href: '/groepenkast-vervangen', label: 'Meer over groepenkast vervangen' },
  { href: '/storing-elektricien', label: 'Meer over storingen en stroomuitval' },
]

const waaromItems = [
  { title: 'Volgens NEN 1010 en NEN 3140', description: 'Wij leggen installaties aan volgens NEN 1010 en werken veilig volgens NEN 3140. Bij oplevering controleren wij de installatie en u krijgt een groepenverklaring.' },
  { title: 'Ma-Zo 07:00-20:00 bereikbaar', description: 'Bij spoedmeldingen en storingen ook buiten die tijden.' },
  { title: '200+ afgeronde elektraprojecten', description: `Van nieuwbouw tot renovatie, particulier en zakelijk ${serviceAreaInPhrase}.` },
]

const reviews = pageReviews.elektra

const faqItems = [
  { question: 'Hebben jullie een NEN-certificering?', answer: 'Wij werken volgens NEN 3140, de norm voor veilig werken aan elektrische installaties en voor het beheer en de inspectie ervan. Nieuwe installaties leggen wij aan volgens NEN 1010. Dat is de norm waar de bouwregels naar verwijzen.' },
  { question: 'Hoe lang duurt een groepenkast vervanging?', answer: 'Gemiddeld een halve tot hele werkdag, afhankelijk van de omvang van de installatie en het aantal groepen.' },
  { question: "Komen jullie ook 's avonds of in het weekend?", answer: 'Ja, wij zijn bereikbaar van maandag tot zondag 07:00-20:00. Bij spoedmeldingen en storingen kunt u ons ook buiten die tijden bellen.' },
  { question: 'Leveren jullie een groepenverklaring?', answer: 'Ja, bij elke installatie krijgt u een groepenverklaring. Daarop staat welke groepen er in uw meterkast zitten en wat erop is aangesloten. Of de installatie veilig is en voldoet aan NEN 1010, blijkt uit de controle en de metingen bij oplevering.' },
]

export default function ElektraPage() {
  return (
    <>
      <ServiceJsonLd
        name="Elektra Installatie"
        description={`Complete elektrische installaties voor particulier en bedrijf ${serviceAreaInPhrase}. Groepenkasten, laadpalen en storingen. NEN-gecertificeerd met groepenverklaring.`}
        path="/elektra"
        faqItems={faqItems}
      />
      <Navbar />
      <main id="main-content">
        <ServiceHero
          title="Uw specialist in elektrotechnische installaties"
          subtitle="Betrouwbare elektra voor woningen, kantoren en bedrijfspanden. Veilig geïnstalleerd, professioneel afgewerkt en snel uitgevoerd."
          imageKey="hero.elektra"
          textNamespace="elektra.hero"
          offerteDienst="elektra"
        />
        <TrustBar variant="slim" />

        {/* Intro quote */}
        <section className="bg-white py-12">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <blockquote className="text-xl font-semibold italic text-gray-700 border-l-4 border-l-kms-yellow pl-6 text-left">
              &ldquo;Elektrotechnisch maatwerk, veilig geïnstalleerd door gecertificeerd vakmanschap.&rdquo;
            </blockquote>
          </div>
        </section>

        <DienstenGrid title="Onze elektradiensten" titleKey="elektra.diensten.title" cards={dienstenCards} />
        <section className="-mt-8 bg-kms-light pb-16 sm:-mt-10 sm:pb-20">
          <ul className="mx-auto flex max-w-7xl flex-col items-center gap-3 px-4 text-center sm:flex-row sm:justify-center sm:gap-10 sm:px-6 lg:px-8">
            {dienstLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group inline-flex items-center gap-1.5 font-semibold text-kms-yellow-dark hover:underline"
                >
                  {item.label}
                  <ArrowRight
                    className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={2.5}
                    aria-hidden
                  />
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <WaaromKMS items={waaromItems} />
        <MerkLogos brands={['ABB', 'Hager', 'Alfen', 'Gira', 'Jung', 'Zaptec']} />
        <Reviews reviews={reviews} title="Klanten over ons elektrawerk" />
        <FAQ items={faqItems} namespace="elektra.faq" />
        <WerkgebiedLinks dienst="elektricien" />
        <ClosingCTA primaryHref="/offerte?dienst=elektra" />
      </main>
      <Footer />
    </>
  )
}
