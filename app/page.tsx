import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import TrustBar from '@/components/trust-bar'
import EditableImage from '@/components/cms/editable-image'
import EditableText from '@/components/cms/editable-text'
import SiteImageOrPlaceholder from '@/components/site-image-or-placeholder'
import ClosingCTA from '@/components/closing-cta'
import Werkgebied from '@/components/werkgebied'
import StatsBar from '@/components/stats-bar'
import { siteStats } from '@/lib/site-stats'
import Werkwijze from '@/components/werkwijze'
import Reviews from '@/components/reviews'
import TrustHighlightGrid from '@/components/trust-highlight-grid'
import { Button } from '@/components/ui/button'
import type { SiteImageKey } from '@/lib/images'
import { resolveImage } from '@/lib/supabase/site-images'
import { resolveText } from '@/lib/supabase/site-texts'
import { pageReviews } from '@/lib/reviews'
import { pageMetadata, SITE_NAME, SITE_URL } from '@/lib/metadata'
import { DEFAULT_HERO_SUBTITLE } from '@/lib/seasonal'
import HeroPhoneButton from '@/components/hero-phone-button'
import AudienceTiles from '@/components/audience-tiles'
import { JsonLd } from '@/components/service-json-ld'
import { BUSINESS_ID } from '@/lib/schema'
import { serviceAreaInPhrase } from '@/lib/service-area'

export const metadata: Metadata = pageMetadata.home

const dienstenCards: {
  imageKey: SiteImageKey
  textKey: string
  title: string
  description: string
  href: string
}[] = [
  {
    imageKey: 'hero.elektra',
    textKey: 'dienst.elektra',
    title: 'Elektra',
    description: 'Complete elektrische installaties voor particulier en bedrijf',
    href: '/elektra',
  },
  {
    imageKey: 'hero.laadpaal',
    textKey: 'dienst.laadpaal',
    title: 'Laadpaal Installeren',
    description:
      'Thuis of op kantoor: vakkundige installatie van uw laadpaal, inclusief advies over meterkast en slim laden',
    href: '/laadpaal',
  },
  {
    imageKey: 'hero.airconditioning',
    textKey: 'dienst.airconditioning',
    title: 'Airconditioning',
    description: 'Comfortabel binnenklimaat het hele jaar, STEK-gecertificeerd geïnstalleerd',
    href: '/airconditioning',
  },
  {
    imageKey: 'hero.ventilatie',
    textKey: 'dienst.ventilatie',
    title: 'Ventilatie',
    description: 'Gezonde lucht in elke ruimte, inclusief advies over ISDE-subsidie',
    href: '/ventilatie',
  },
  {
    imageKey: 'hero.vastgoedbeheer',
    textKey: 'dienst.vastgoedbeheer',
    title: 'Technisch Vastgoedbeheer',
    description: 'Zorgeloos technisch beheer van uw pand met vaste onderhoudscontracten',
    href: '/technisch-vastgoedbeheer',
  },
  {
    imageKey: 'hero.cameras',
    textKey: 'dienst.cameras',
    title: "Camera's en Systemen",
    description: 'Altijd zicht op uw pand, met oog voor privacy',
    href: '/cameras-systemen',
  },
]

const recenteProjecten: {
  imageKey: SiteImageKey
  category: string
  city: string
  title: string
  description: string
  resultaat: string
}[] = [
  {
    imageKey: 'project.elektra-dordrecht-verlichting',
    category: 'Elektra',
    city: 'Zwijndrecht',
    title: 'Vervanging van een groepenkast na waterschade',
    description:
      'Beschadigde groepenkast veilig buiten bedrijf gesteld en volledig vervangen, inclusief testen van de installatie.',
    resultaat: 'Veilige, bedrijfszekere groepenkast; stroomvoorziening betrouwbaar hersteld.',
  },
  {
    imageKey: 'project.laadpaal-zwijndrecht-thuis',
    category: 'Laadpaal',
    city: 'Papendrecht',
    title: 'Installatie van een zakelijke Alfen-laadpaal met Siemens load balancing',
    description:
      'Alfen-laadpaal voor dagelijks zakelijk gebruik, inclusief Siemens load balancing voor veilig en efficiënt laden.',
    resultaat: 'Veilige, slimme laadoplossing die het beschikbare vermogen optimaal benut.',
  },
  {
    imageKey: 'project.airco-rotterdam-schilderij',
    category: 'Airconditioning',
    city: 'Rotterdam',
    title: 'Grootschalig onderhoud aan airconditioning in een kantoorpand',
    description:
      'Periodiek onderhoud aan meer dan 30 airco’s in een kantoorpand: reinigen, filters en controle.',
    resultaat: 'Alle installaties weer optimaal; comfortabel en energiezuinig binnenklimaat.',
  },
]

const reviews = pageReviews.home

const merken = ['ABB', 'Hager', 'Alfen', 'Gira', 'Jung', 'Zaptec', 'Mitsubishi Heavy', 'Daikin', 'LG', 'Mitsubishi Electric', 'Itho Daalderop', 'DUCO']

export default async function HomePage() {
  const [heroImage, heroTitle, heroTitleAccent, heroSubtitle] = await Promise.all([
    resolveImage('hero.home'),
    resolveText('home.hero.title', 'Elektra en Airco, vakkundig geïnstalleerd - '),
    resolveText('home.hero.titleAccent', 'altijd bereikbaar'),
    resolveText('home.hero.subtitle', DEFAULT_HERO_SUBTITLE),
  ])

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          '@id': `${SITE_URL}/#website`,
          name: SITE_NAME,
          url: `${SITE_URL}/`,
          publisher: { '@id': BUSINESS_ID },
        }}
      />
      <Navbar />
      <main id="main-content">
        {/* HERO */}
        <section className="hero-navy hero-home pt-8 pb-12 sm:py-24 lg:py-0">
          <div className="absolute inset-y-0 right-0 hidden w-[69%] lg:block">
            <Image
              src="/hero-home-team.jpg"
              alt="Kerem Sen en Mevlüt Sümer van KMS Installaties bij hun bedrijfsbussen"
              fill
              priority
              sizes="69vw"
              className="object-cover object-center"
            />
          </div>
          <div className="hero-home-blend pointer-events-none absolute inset-0 hidden lg:block" aria-hidden />
          <div className="hero-navy-content mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 lg:pt-24 lg:pb-12">
            <div className="relative max-w-xl">
              <div className="relative">
                <h1 className="heading-hero-home text-white mb-5">
                  <EditableText
                    textKey="home.hero.title"
                    label="Homepage hero titel"
                    defaultValue={heroTitle}
                    as="span"
                  />
                  <EditableText
                    textKey="home.hero.titleAccent"
                    label="Homepage hero accent"
                    defaultValue={heroTitleAccent}
                    as="span"
                    className="text-kms-yellow"
                  />
                </h1>
                <p className="text-blue-200 text-lg mb-8 leading-relaxed">
                  <EditableText
                    textKey="home.hero.subtitle"
                    label="Homepage hero ondertitel"
                    defaultValue={heroSubtitle}
                    as="span"
                    multiline
                  />
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button render={<Link href="/offerte" />} nativeButton={false} variant="primary" size="cta-sm" className="text-center">
                    Vraag een offerte aan
                  </Button>
                  <HeroPhoneButton className="text-center" />
                </div>
              </div>
            </div>
            <div className="hero-photo hero-photo-collage mt-10 lg:hidden">
              <EditableImage
                imageKey="hero.home"
                label={heroImage.label}
                src="/hero-home-team.jpg"
                alt="Kerem Sen en Mevlüt Sümer van KMS Installaties bij hun bedrijfsbussen"
                aspectRatio="aspect-[3/2]"
                className="w-full"
                priority
                sizePreset="hero"
              />
            </div>
          </div>
        </section>

        {/* TRUST BAR */}
        <TrustBar />

        <AudienceTiles />

        {/* DIENSTEN GRID */}
        <section id="diensten" className="bg-white py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="heading-section text-center mb-4 text-kms-navy">
              <EditableText
                textKey="home.diensten.title"
                label="Homepage diensten titel"
                defaultValue="Onze diensten"
                as="span"
              />
            </h2>
            <p className="text-center text-gray-600 max-w-3xl mx-auto mb-10 leading-relaxed">
              <EditableText
                textKey="home.diensten.intro"
                label="Homepage diensten intro"
                defaultValue={`KMS Installaties is uw betrouwbare partner voor elektra, airconditioning, laadpalen, ventilatie, technisch vastgoedbeheer en camerasystemen. Wij leveren vakwerk voor particulieren en bedrijven ${serviceAreaInPhrase}.`}
                as="span"
                multiline
              />
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {dienstenCards.map((card) => (
                <Link
                  key={card.href}
                  href={card.href}
                  className="group flex h-full flex-col bg-kms-light rounded-xl overflow-hidden border border-gray-100 hover:shadow-md transition-shadow"
                >
                  <SiteImageOrPlaceholder
                    imageKey={card.imageKey}
                    placeholderLabel={`Homepage dienst: ${card.title}`}
                    aspectRatio="aspect-video"
                    className="w-full shrink-0"
                  />
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-bold text-base mb-1.5 text-kms-navy group-hover:text-kms-yellow-dark transition-colors">
                      <EditableText
                        textKey={`${card.textKey}.title`}
                        label={`${card.title} - titel`}
                        defaultValue={card.title}
                        as="span"
                      />
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed mb-3 flex-1">
                      <EditableText
                        textKey={`${card.textKey}.description`}
                        label={`${card.title} - beschrijving`}
                        defaultValue={card.description}
                        as="span"
                        multiline
                      />
                    </p>
                    <span className="text-sm font-semibold text-kms-yellow-dark mt-auto">Meer informatie &rarr;</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <Werkwijze />

        <StatsBar
          items={[
            {
              value: siteStats.projecten.value,
              valueKey: siteStats.projecten.key,
              valueLabel: siteStats.projecten.editorLabel,
              label: 'Afgeronde projecten',
            },
            {
              value: siteStats.jaren.value,
              valueKey: siteStats.jaren.key,
              valueLabel: siteStats.jaren.editorLabel,
              label: 'Jaar vakmanschap',
            },
            {
              value: siteStats.reviews.value,
              valueKey: siteStats.reviews.key,
              valueLabel: siteStats.reviews.editorLabel,
              label: 'Vijfsterrenreviews',
            },
          ]}
        />

        {/* RECENTE PROJECTEN */}
        <section className="bg-kms-light py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="heading-section text-center mb-10 text-kms-navy">
              Recente projecten
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recenteProjecten.map((project) => (
                <article
                  key={project.imageKey}
                  className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm"
                >
                  <SiteImageOrPlaceholder
                    imageKey={project.imageKey}
                    placeholderLabel={`Project: ${project.title}`}
                    aspectRatio="aspect-video"
                  />
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="badge-yellow px-2.5 py-0.5 text-xs font-bold">{project.category}</span>
                      <span className="text-xs text-gray-500">{project.city}</span>
                    </div>
                    <h3 className="font-bold text-base mb-1.5 text-kms-navy">{project.title}</h3>
                    <p className="text-sm text-gray-600 mb-3 leading-relaxed">{project.description}</p>
                    <p className="text-sm font-semibold text-kms-yellow-dark">Resultaat: {project.resultaat}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="text-center mt-8">
              <Button render={<Link href="/projecten" />} nativeButton={false} variant="secondary">
                Bekijk alle projecten
              </Button>
            </div>
          </div>
        </section>

        <Reviews reviews={reviews} />

        {/* CERTIFICERINGEN + MERKEN */}
        <section className="bg-kms-light py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="heading-subsection text-center mb-8 text-kms-navy">
              Certificeringen
            </h2>
            <TrustHighlightGrid className="mb-10" />
            <p className="text-center text-xs font-semibold uppercase tracking-widest text-gray-500 mb-5">Waarmee wij werken</p>
            <div className="flex flex-wrap justify-center gap-3">
              {merken.map((merk) => (
                <div key={merk} className="px-4 py-2 rounded-lg bg-white border border-gray-200 text-sm font-semibold text-gray-600 shadow-sm">
                  {merk}
                </div>
              ))}
            </div>
          </div>
        </section>

        <Werkgebied />

        <ClosingCTA />
      </main>
      <Footer />
    </>
  )
}
