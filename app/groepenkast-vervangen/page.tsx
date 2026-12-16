import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import TrustBar from '@/components/trust-bar'
import ServiceHero from '@/components/service-hero'
import Breadcrumbs from '@/components/breadcrumbs'
import Reviews from '@/components/reviews'
import FAQ from '@/components/faq'
import ClosingCTA from '@/components/closing-cta'
import { ServiceJsonLd } from '@/components/service-json-ld'
import { openingHoursDisplay } from '@/lib/business'
import { pageMetadata } from '@/lib/metadata'
import { buildOfferteHref } from '@/lib/offerte'
import { pageReviews } from '@/lib/reviews'

export const metadata: Metadata = pageMetadata.groepenkastVervangen

const PAGE_PATH = '/groepenkast-vervangen'
const offerteHref = buildOfferteHref('elektra')

const signalen = [
  'Uw kast heeft nog schroefzekeringen (stoppen) in plaats van installatieautomaten.',
  'Er zit geen aardlekschakelaar in, of één aardlekschakelaar beveiligt de hele woning.',
  'Alle groepen zijn bezet, waardoor er geen plek is voor een kookgroep, laadpaal of zonnepanelen.',
  'Zekeringen of automaten slaan regelmatig uit als er meerdere apparaten tegelijk aan staan.',
  'De kast of de bedrading wordt warm, bromt of ruikt verbrand.',
  'Er is water of vocht in de meterkast gekomen.',
]

const drieFaseToepassingen = [
  'een inductiekookplaat met krachtaansluiting',
  'een laadpaal waarmee u sneller wilt laden',
  'een warmtepomp',
  'een groter aantal zonnepanelen',
]

const stappen = [
  {
    title: 'U stuurt een aanvraag met foto',
    text: 'Stuur een foto van uw huidige groepenkast mee en vertel wat u wilt aansluiten. Met een duidelijke foto en een korte omschrijving kunnen wij vaak al een eerste inschatting maken.',
  },
  {
    title: 'Opname en offerte',
    text: 'Moet de situatie ter plaatse worden beoordeeld, dan plannen wij een opname en bekijken wij de kast en de bedrading. Daarna ontvangt u een offerte waarin staat welke materialen en werkzaamheden zijn inbegrepen.',
  },
  {
    title: 'De kast wordt vervangen',
    text: 'Op de afgesproken dag schakelen wij de stroom uit, halen wij de oude kast weg en plaatsen wij de nieuwe. Dat duurt meestal een halve tot een hele werkdag, afhankelijk van het aantal groepen. In die tijd heeft u geen stroom.',
  },
  {
    title: 'Testen en opleveren',
    text: 'Wij testen alle groepen en de aardlekbeveiliging, leveren de kast op met een groepenverklaring en leggen uit welke groep bij welke ruimte hoort. De werkplek laten wij opgeruimd achter.',
  },
]

const faqItems = [
  {
    question: 'Hoe lang duurt het vervangen van een groepenkast?',
    answer:
      'Meestal een halve tot een hele werkdag, afhankelijk van de omvang van de installatie en het aantal groepen. Tijdens het werk is de stroom uitgeschakeld.',
  },
  {
    question: 'Kan mijn bestaande groepenkast worden uitgebreid?',
    answer:
      'Vaak wel, als er nog ruimte in de kast is en de kast zelf in goede staat is. Is de kast vol of verouderd, dan adviseren wij om te vervangen.',
  },
  {
    question: 'Heb ik een 3-fase groepenkast nodig?',
    answer:
      'Dat hangt af van wat u wilt aansluiten. Voor een inductiekookplaat met krachtaansluiting, een laadpaal met een hoger laadvermogen of een warmtepomp is 3-fase vaak nodig. Wij kijken tijdens de opname wat in uw situatie past.',
  },
  {
    question: 'Wie regelt de overstap van 1-fase naar 3-fase?',
    answer:
      'De netbeheerder verzwaart de aansluiting en past de meter aan. Wij maken de groepenkast geschikt voor 3-fase en sluiten de groepen aan.',
  },
  {
    question: 'Moet de groepenkast worden vervangen voor een laadpaal of zonnepanelen?',
    answer:
      'Niet altijd. Er is een vrije groep met de juiste beveiliging nodig. Wij beoordelen of bijplaatsen kan of dat vervangen verstandiger is en nemen dat op in het voorstel.',
  },
  {
    question: "Kan ik een offerte krijgen op basis van foto's?",
    answer:
      "Bij veel aanvragen kunnen wij met duidelijke foto's van de groepenkast en een korte omschrijving beginnen. Als de situatie ter plaatse beoordeeld moet worden, plannen wij een opname.",
  },
]

const textLinkClass = 'font-semibold text-kms-yellow-dark hover:underline'

export default function GroepenkastVervangenPage() {
  return (
    <>
      <ServiceJsonLd
        name="Groepenkast vervangen"
        description="Groepenkast vervangen of uitbreiden voor woning en bedrijf, 1-fase en 3-fase. Advies, montage en oplevering door KMS Installaties uit Zwijndrecht."
        path={PAGE_PATH}
        faqItems={faqItems}
      />
      <Navbar />
      <main id="main-content">
        <ServiceHero
          title="Groepenkast vervangen of uitbreiden"
          subtitle="Een veilige meterkast met genoeg groepen voor koken, laden en zonnepanelen. KMS Installaties uit Zwijndrecht adviseert, monteert en test de nieuwe kast."
          imageKey="elektra.groepenkast"
          textNamespace="groepenkastVervangen.hero"
          offerteDienst="elektra"
        />
        <TrustBar variant="slim" />

        <section className="bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Elektra', href: '/elektra' },
                { label: 'Groepenkast vervangen', href: PAGE_PATH },
              ]}
              variant="light"
              className="mb-8"
            />
            <h2 className="heading-section mb-4 text-kms-navy">
              Wanneer laat u uw groepenkast vervangen?
            </h2>
            <p className="mb-4 leading-relaxed text-gray-600">
              De groepenkast verdeelt de stroom over uw woning en schakelt die uit als er iets misgaat. Een
              kast van enkele tientallen jaren oud is gemaakt voor een huishouden dat veel minder stroom
              gebruikte dan nu. Dat merkt u vaak pas als er een inductiekookplaat, laadpaal of warmtepomp
              bij komt.
            </p>
            <p className="mb-4 leading-relaxed text-gray-600">
              Aan deze signalen herkent u een groepenkast die aan vervanging toe is:
            </p>
            <ul className="mb-6 list-disc space-y-2 pl-5 leading-relaxed text-gray-600">
              {signalen.map((signaal) => (
                <li key={signaal}>{signaal}</li>
              ))}
            </ul>
            <p className="leading-relaxed text-gray-600">
              Ziet u rook, vonken of vuur, ga dan naar buiten en bel 112. Ruikt u een brandlucht in de
              meterkast of is de meter warm, schakel dan de hoofdschakelaar uit als dat veilig kan en bel
              direct het Nationaal Storingsnummer 0800-9009 (gratis, dag en nacht). Bel ons daarna voor
              het herstel van de groepenkast. Op de pagina{' '}
              <Link href="/storing-elektricien" className={textLinkClass}>
                storing elektricien
              </Link>{' '}
              leest u wat u bij een storing zelf kunt controleren.
            </p>
          </div>
        </section>

        <section className="bg-kms-light py-12 sm:py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h2 className="heading-section mb-4 text-kms-navy">Vervangen of uitbreiden?</h2>
            <p className="mb-4 leading-relaxed text-gray-600">
              Niet elke kast hoeft er helemaal uit. Is de kast nog in goede staat en is er ruimte over,
              dan kunnen wij vaak een groep of een extra aardlekschakelaar bijplaatsen. Dat is
              bijvoorbeeld genoeg voor een eigen groep voor de wasmachine, de droger of de vaatwasser.
            </p>
            <p className="leading-relaxed text-gray-600">
              Vervangen ligt meer voor de hand als de kast vol zit, als er nog stoppen in zitten of als de
              opbouw niet past bij wat u van plan bent. Bij een nieuwe kast houden wij rekening met wat
              er de komende jaren bij kan komen, zoals een{' '}
              <Link href="/laadpaal" className={textLinkClass}>
                laadpaal
              </Link>{' '}
              of zonnepanelen. Zo hoeft de kast later niet opnieuw te worden aangepast.
            </p>
          </div>
        </section>

        <section className="bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h2 className="heading-section mb-4 text-kms-navy">
              1-fase of 3-fase: wat is het verschil?
            </h2>
            <p className="mb-4 leading-relaxed text-gray-600">
              Veel oudere woningen hebben een 1-fase aansluiting. Alle stroom komt dan over één
              fasedraad binnen. Voor verlichting, stopcontacten en gewone huishoudelijke apparaten is dat
              voldoende.
            </p>
            <p className="mb-4 leading-relaxed text-gray-600">
              Bij een 3-fase aansluiting komt de stroom over drie fasen binnen. Er is dan meer vermogen
              beschikbaar en dat kan beter over de groepen worden verdeeld. Een 3-fase groepenkast is
              vaak nodig bij:
            </p>
            <ul className="mb-6 list-disc space-y-2 pl-5 leading-relaxed text-gray-600">
              {drieFaseToepassingen.map((toepassing) => (
                <li key={toepassing}>{toepassing}</li>
              ))}
            </ul>
            <p className="mb-4 leading-relaxed text-gray-600">
              De overstap bestaat uit twee delen. De netbeheerder past de aansluiting en de meter aan.
              Wij maken de groepenkast geschikt voor 3-fase en sluiten de nieuwe groepen aan.
            </p>
            <p className="leading-relaxed text-gray-600">
              Tijdens de opname kijken wij welke aansluiting u nu heeft en of verzwaren voor uw plannen
              nodig is. Dat is lang niet altijd zo. Met een goede verdeling over de groepen of met slim
              laden bij een laadpaal kan een bestaande aansluiting soms volstaan.
            </p>
          </div>
        </section>

        <section className="bg-kms-light py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h2 className="heading-section mb-10 text-center text-kms-navy">Zo verloopt een afspraak</h2>
            <ol className="space-y-4">
              {stappen.map((stap, index) => (
                <li key={stap.title} className="flex gap-4 rounded-xl border border-gray-100 bg-white p-5">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-kms-navy text-sm font-bold text-white">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-bold text-kms-navy">{stap.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-gray-600">{stap.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-center leading-relaxed text-gray-600">
              Meer over ons overige elektrawerk leest u op de pagina{' '}
              <Link href="/elektra" className={textLinkClass}>
                elektra
              </Link>
              .
            </p>
          </div>
        </section>

        <Reviews reviews={pageReviews.elektra} title="Klanten over ons elektrawerk" />
        <FAQ items={faqItems} namespace="groepenkastVervangen.faq" />
        <ClosingCTA
          title="Uw groepenkast laten vervangen?"
          subtitle={`Vraag een vrijblijvende offerte aan of bel ons. Bereikbaar: ${openingHoursDisplay}.`}
          primaryHref={offerteHref}
        />
      </main>
      <Footer />
    </>
  )
}
