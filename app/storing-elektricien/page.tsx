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
import { businessInfo, openingHoursDisplay, phoneDisplay, phoneTelHref } from '@/lib/business'
import { pageMetadata } from '@/lib/metadata'
import { buildOfferteHref } from '@/lib/offerte'
import { pageReviews } from '@/lib/reviews'
import { serviceAreaFromZwijndrecht } from '@/lib/service-area'

export const metadata: Metadata = pageMetadata.storingElektricien

const PAGE_PATH = '/storing-elektricien'
const offerteHref = buildOfferteHref('elektra')

const stroomuitvalSituaties = [
  {
    title: 'De hele straat of buurt heeft geen stroom',
    text: 'De storing zit dan in het elektriciteitsnet. Die lost de netbeheerder op. Meld de storing bij het Nationaal Storingsnummer 0800-9009 (gratis, dag en nacht).',
  },
  {
    title: 'Alleen uw woning heeft geen stroom',
    text: 'Kijk in de meterkast of de hoofdschakelaar of de aardlekschakelaar is uitgevallen.',
  },
  {
    title: 'Een deel van de woning heeft geen stroom',
    text: 'Meestal is dan één groep uitgeschakeld door een automaat of een doorgeslagen stop.',
  },
]

const aardlekStappen = [
  'Zet alle groepen achter de aardlekschakelaar uit.',
  'Zet de aardlekschakelaar weer aan. Valt hij direct opnieuw uit terwijl alle groepen uit staan, dan zit het probleem in de kast of in de schakelaar zelf. Bel dan een elektricien.',
  'Zet de groepen één voor één weer aan. De groep waarbij de aardlekschakelaar uitvalt, is de groep met de storing.',
  'Haal alle stekkers op die groep uit het stopcontact en zet de groep opnieuw aan. Blijft de stroom erop, sluit de apparaten dan één voor één weer aan tot u het defecte apparaat vindt.',
]

const belMomenten = [
  'U ruikt een brandlucht of ziet schroeiplekken bij een stopcontact, schakelaar of de groepenkast.',
  'De groepenkast, een stopcontact of een stekker wordt warm.',
  'De aardlekschakelaar of een groep blijft uitvallen en u vindt geen apparaat als oorzaak.',
  'Er is water in de meterkast, een stopcontact of een lamp gekomen.',
  'U voelt een schok of tinteling bij het aanraken van een apparaat of een kraan.',
  'Lampen knipperen of dimmen in meerdere ruimtes tegelijk.',
]

const faqItems = [
  {
    question: 'Wat moet ik doen als de stroom in het hele huis is uitgevallen?',
    answer:
      'Kijk eerst of de buren ook geen stroom hebben. Is dat zo, dan is het een storing in het net en lost de netbeheerder die op. U kunt die melden via 0800-9009. Heeft alleen u geen stroom, controleer dan in de meterkast of de hoofdschakelaar of de aardlekschakelaar is uitgevallen.',
  },
  {
    question: 'Waarom valt mijn aardlekschakelaar steeds uit?',
    answer:
      'Meestal lekt er stroom weg via een defect apparaat of via vocht in een aansluiting. Zet de groepen één voor één aan om te vinden op welke groep het probleem zit en haal daarna de apparaten op die groep los.',
  },
  {
    question: 'Wat is het verschil tussen kortsluiting en overbelasting?',
    answer:
      'Bij overbelasting vragen te veel apparaten tegelijk stroom van één groep en schakelt de beveiliging na enige tijd uit. Bij kortsluiting maken draden direct contact met elkaar en schakelt de beveiliging meteen uit.',
  },
  {
    question: 'Mag ik een uitgevallen groep zelf weer inschakelen?',
    answer:
      'Eén keer opnieuw inschakelen kan, nadat u het apparaat heeft losgehaald dat u net aanzette. Valt de groep weer uit, laat hem dan uit staan en laat de oorzaak opsporen.',
  },
  {
    question: 'Wanneer kan ik KMS Installaties bellen bij een storing?',
    answer: `U kunt ons bellen op ${phoneDisplay}. Wij zijn bereikbaar van maandag tot en met zondag, ${businessInfo.openingHours.opens}-${businessInfo.openingHours.closes}. Bij storingen kunt u ons ook buiten die tijden bellen. Bij brand of direct gevaar belt u eerst 112.`,
  },
  {
    question: 'In welke regio komen jullie langs bij een storing?',
    answer: serviceAreaFromZwijndrecht,
  },
]

const textLinkClass = 'font-semibold text-kms-yellow-dark hover:underline'

export default function StoringElektricienPage() {
  return (
    <>
      <ServiceJsonLd
        name="Storing elektricien"
        description="Elektricien bij stroomuitval, een aardlekschakelaar die uitvalt of kortsluiting. KMS Installaties uit Zwijndrecht spoort de oorzaak op en herstelt de installatie."
        path={PAGE_PATH}
        faqItems={faqItems}
      />
      <Navbar />
      <main id="main-content">
        <ServiceHero
          title="Storing elektricien bij stroomuitval, aardlek of kortsluiting"
          subtitle="Valt de stroom uit of blijft de aardlekschakelaar uitvallen? Lees wat u zelf veilig kunt controleren en wanneer u ons belt. Bij storingen kunt u ons altijd bellen."
          imageKey="elektra.storingen"
          textNamespace="storingElektricien.hero"
          offerteDienst="elektra"
        />
        <TrustBar variant="slim" />

        <section className="bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Elektra', href: '/elektra' },
                { label: 'Storing elektricien', href: PAGE_PATH },
              ]}
              variant="light"
              className="mb-8"
            />
            <h2 className="heading-section mb-4 text-kms-navy">Wat doet u bij stroomuitval?</h2>
            <p className="mb-6 leading-relaxed text-gray-600">
              Valt de stroom uit, kijk dan eerst hoe groot de storing is. Dat bepaalt wie u nodig heeft.
            </p>
            <ul className="mb-6 space-y-4">
              {stroomuitvalSituaties.map((situatie) => (
                <li
                  key={situatie.title}
                  className="rounded-xl border border-gray-100 border-l-4 border-l-kms-yellow bg-kms-light p-5"
                >
                  <h3 className="font-bold text-kms-navy">{situatie.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-gray-600">{situatie.text}</p>
                </li>
              ))}
            </ul>
            <p className="leading-relaxed text-gray-600">
              Staat alles in de meterkast aan en heeft u toch geen stroom, terwijl de buren wel stroom
              hebben? Kijk dan of er bij de meter een schakelaar (hoofdautomaat) uit staat. Zet eerst zware
              apparaten uit en schakel hem daarna weer in. Zit er een gesloten, verzegelde kast, dan kan
              de hoofdzekering defect zijn. Die vervangt de netbeheerder. Bel daarvoor 0800-9009.
            </p>
          </div>
        </section>

        <section className="bg-kms-light py-12 sm:py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h2 className="heading-section mb-4 text-kms-navy">De aardlekschakelaar valt steeds uit</h2>
            <p className="mb-6 leading-relaxed text-gray-600">
              Een aardlekschakelaar schakelt uit als er stroom weglekt, bijvoorbeeld via een defect
              apparaat of via vocht in een aansluiting. In vier stappen vindt u waar het probleem zit.
            </p>
            <ol className="mb-6 space-y-4">
              {aardlekStappen.map((stap, index) => (
                <li key={stap} className="flex gap-4 rounded-xl border border-gray-100 bg-white p-5">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-kms-navy text-sm font-bold text-white">
                    {index + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-gray-600">{stap}</p>
                </li>
              ))}
            </ol>
            <p className="leading-relaxed text-gray-600">
              Vaak is de oorzaak een apparaat met water en een verwarmingselement, zoals een wasmachine,
              vaatwasser of waterkoker. Ook een buitenstopcontact of tuinverlichting waar vocht in is
              gekomen, komt veel voor. Valt de aardlekschakelaar uit terwijl er niets is aangesloten, dan
              zit de fout in de vaste bedrading. Die moet worden doorgemeten.
            </p>
          </div>
        </section>

        <section className="bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h2 className="heading-section mb-4 text-kms-navy">Kortsluiting of overbelasting?</h2>
            <p className="mb-4 leading-relaxed text-gray-600">
              Slaat één automaat of stop uit, dan is de groep overbelast of is er kortsluiting.
              Overbelasting ontstaat als er veel apparaten tegelijk aan staan, bijvoorbeeld een oven, een
              waterkoker en een droger op dezelfde groep. Verdeel de apparaten over andere groepen en
              schakel de groep weer in.
            </p>
            <p className="mb-4 leading-relaxed text-gray-600">
              Bij kortsluiting slaat de beveiliging direct uit, soms met een klap of een vonk. Haal het
              apparaat dat u net aanzette uit het stopcontact en schakel de groep opnieuw in. Slaat de
              groep weer uit, laat hem dan uit staan. Blijven proberen kan de bedrading beschadigen.
              Heeft u nog stoppen, vervang een doorgeslagen stop dan alleen door een stop met dezelfde
              waarde.
            </p>
            <p className="leading-relaxed text-gray-600">
              Is een groep vaak overbelast, dan heeft uw groepenkast waarschijnlijk te weinig groepen.
              Lees meer over{' '}
              <Link href="/groepenkast-vervangen" className={textLinkClass}>
                groepenkast vervangen of uitbreiden
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="bg-kms-light py-12 sm:py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h2 className="heading-section mb-4 text-kms-navy">Wanneer belt u een elektricien?</h2>
            <p className="mb-4 leading-relaxed text-gray-600">
              In deze situaties zoekt u niet zelf verder en laat u de installatie nakijken:
            </p>
            <ul className="mb-6 list-disc space-y-2 pl-5 leading-relaxed text-gray-600">
              {belMomenten.map((moment) => (
                <li key={moment}>{moment}</li>
              ))}
            </ul>
            <p className="mb-4 leading-relaxed text-gray-600">
              Schakel bij twijfel de betreffende groep of de hoofdschakelaar uit en raak niets aan dat nat
              of beschadigd is. Ziet u rook, vonken of vuur, ga dan naar buiten en bel 112. Ruikt u een
              brandlucht in de meterkast of is de meter warm, bel dan direct het Nationaal
              Storingsnummer 0800-9009 (gratis, dag en nacht). Bel ons daarna voor het herstel van uw
              installatie.
            </p>
            <h3 className="mb-2 mt-8 text-lg font-bold text-kms-navy">Zo helpen wij bij een storing</h3>
            <p className="mb-4 leading-relaxed text-gray-600">
              Bel ons op{' '}
              <a href={phoneTelHref} className={textLinkClass}>
                {phoneDisplay}
              </a>
              . Bereikbaar: {openingHoursDisplay}, bij storingen ook buiten die tijden. Vertel wat er
              uitvalt en wat u al heeft geprobeerd. Een foto van de groepenkast helpt ons om de situatie in te schatten.
            </p>
            <p className="leading-relaxed text-gray-600">
              Ter plaatse meten wij de installatie door, sporen wij de oorzaak op en bespreken wij met u
              wat er hersteld moet worden. Ligt het aan een verouderde kast of aan oude bedrading, dan
              krijgt u advies over een blijvende oplossing. Meer over ons elektrawerk leest u op de
              pagina{' '}
              <Link href="/elektra" className={textLinkClass}>
                elektra
              </Link>
              .
            </p>
          </div>
        </section>

        <Reviews reviews={pageReviews.elektra} title="Klanten over ons elektrawerk" />
        <FAQ items={faqItems} namespace="storingElektricien.faq" />
        <ClosingCTA
          title="Storing aan uw elektra?"
          subtitle="Bel ons of stuur een aanvraag met een korte omschrijving van de storing. Bij storingen kunt u ons ook buiten onze openingstijden bellen."
          primaryHref={offerteHref}
        />
      </main>
      <Footer />
    </>
  )
}
