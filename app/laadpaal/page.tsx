import type { Metadata } from 'next'
import Navbar from '@/components/navbar'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata.laadpaal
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
  {
    imageKey: 'laadpaal.thuis' as const,
    imageLabel: 'Foto: thuislaadpaal installatie',
    title: 'Laadpaal thuis',
    description:
      'Veilige installatie van uw laadpaal aan huis. Inclusief controle van de meterkast, uitleg bij oplevering en koppeling met zonnepanelen indien gewenst.',
  },
  {
    imageKey: 'laadpaal.zakelijk' as const,
    imageLabel: 'Foto: zakelijke laadpaal parkeerplaats',
    title: 'Laadpaal zakelijk',
    description:
      'Complete laadoplossingen voor bedrijven, VvE\'s en wagenparken. Inclusief meerdere laadpunten, load balancing en slim energiebeheer.',
  },
  {
    imageKey: 'laadpaal.meterkast' as const,
    imageLabel: 'Foto: meterkast aansluiting laadpaal',
    title: 'Meterkast en aansluiting',
    description:
      'Controle en uitbreiding van uw meterkast voor een veilige laadpaalinstallatie. Inclusief extra groep, aardlekbeveiliging en 1- of 3-fase aansluiting volgens NEN-normen.',
  },
  {
    imageKey: 'laadpaal.onderhoud' as const,
    imageLabel: 'Foto: laadpaal onderhoud en storing',
    title: 'Onderhoud en storingen',
    description:
      'Onderhoud, software-updates en snelle hulp bij storingen aan uw laadpaal, zodat u altijd zorgeloos kunt laden.',
  },
]

const waaromItems = [
  {
    title: 'Zaptec Certified',
    description:
      'Gecertificeerd installateur van Zaptec-laadpalen. Veilig, professioneel en volgens de fabrieksrichtlijnen geïnstalleerd.',
  },
  {
    title: 'NEN 3140 gecertificeerd',
    description:
      'Elke laadpaal wordt veilig aangesloten volgens de geldende normen en opgeleverd met een installatieverklaring.',
  },
  {
    title: '7 dagen per week bereikbaar',
    description:
      'Bereikbaar van 07:00 tot 20:00 uur voor advies en installatie in Zuid-Holland, Brabant, Zeeland en regio Utrecht. Bij storingen ook buiten die tijden.',
  },
]

const reviews = pageReviews.laadpaal

const faqItems = [
  {
    question: 'Is mijn meterkast geschikt voor een laadpaal?',
    answer:
      'Dat hangt af van de beschikbare groepen en uw gewenste laadvermogen. Wij inspecteren uw meterkast en adviseren of een extra groep of 3-fase aansluiting nodig is.',
  },
  {
    question: 'Heb ik altijd een aparte groep nodig?',
    answer:
      'Ja, een laadpaal moet op een eigen groep in de meterkast worden aangesloten, met aardlekbeveiliging. Dat is verplicht volgens de NEN-normen en voorkomt dat andere apparaten in uw woning worden belast. Wij controleren of er ruimte is in uw meterkast of dat een uitbreiding nodig is.',
  },
  {
    question: 'Wat is het verschil tussen 1-fase en 3-fase laden?',
    answer:
      'Bij 1-fase laden gebruikt de laadpaal één fase van uw netaansluiting. Thuis levert dat meestal tot ongeveer 7,4 kW (32A), voldoende voor de meeste particulieren die \'s nachts laden. Bij 3-fase laden worden drie fasen gebruikt, waardoor u sneller kunt laden (tot ongeveer 11 kW of meer, afhankelijk van uw aansluiting en auto). Dat vereist een 3-fase aansluiting en is vooral interessant als u sneller wilt laden of meerdere auto\'s laadt. Wij bekijken welke optie past bij uw meterkast, auto en situatie.',
  },
  {
    question: 'Hoe lang duurt een laadpaalinstallatie?',
    answer:
      'Een standaard thuisinstallatie duurt gemiddeld een halve tot hele werkdag. Bij een uitbreiding van de meterkast of langere kabelroute kan dit langer duren.',
  },
  {
    question: 'Welke merken installeren jullie?',
    answer: 'Wij werken met A-merken zoals Alfen en Zaptec. Samen kiezen we de laadpaal die past bij uw auto, woning en situatie.',
  },
  {
    question: 'Kan ik slim laden met zonnepanelen?',
    answer:
      'Ja, met een slimme laadpaal laadt u efficiënter en kunt u laden afstemmen op uw stroomverbruik of zonnepanelen. Wij adviseren u over de mogelijkheden voor uw situatie.',
  },
  {
    question: 'Is er subsidie voor een laadpaal bij mijn woning?',
    answer:
      'Voor een laadpaal bij uw eigen woning kunt u geen gebruikmaken van de SPRILA van RVO: die regeling geldt niet voor particuliere bewoners. Woont u in een appartement met een VvE? Dan kan de VvE via de SVVE van RVO subsidie krijgen voor advies en de basisvoorziening bij de eigen parkeerplaatsen, niet voor de laadpalen zelf. Sommige gemeenten geven wel subsidie voor een laadpaal thuis, soms alleen als de paal ook voor anderen toegankelijk is. Kijk daarvoor op de website van uw gemeente. Stand: december 2026.',
  },
  {
    question: 'Wat betekent het einde van de salderingsregeling voor mijn laadpaal?',
    answer:
      'De salderingsregeling stopt op 1 januari 2027. Vanaf dan kunt u stroom van uw zonnepanelen die u teruglevert niet meer wegstrepen tegen de stroom die u afneemt. U krijgt voor teruggeleverde stroom een terugleververgoeding van uw energieleverancier, maar veel leveranciers rekenen ook terugleverkosten. Die worden met elkaar verrekend, dus terugleveren kan weinig opleveren of zelfs geld kosten. Dat verschilt per contract. Laadt u uw auto op het moment dat uw panelen stroom opwekken, dan gebruikt u die stroom zelf en betaalt u daarover geen terugleverkosten. Met een slimme laadpaal kunt u het laden daarop afstemmen. Stand: december 2026.',
  },
  {
    question: 'Kan ik geld krijgen voor het laden van mijn auto thuis?',
    answer:
      'Ja, onder voorwaarden. Sinds 1 januari 2026 kunt u geld verdienen met het laden van uw auto aan uw eigen laadpaal, via emissiereductie-eenheden (ERE\'s). Dit is geen subsidie. Uw laadpaal heeft daarvoor een ingebouwde kWh-meter nodig, een zogenoemde MID-meter. U meldt zich aan bij een inboekdienstverlener, die de ERE\'s voor u verkoopt en daar kosten voor rekent. Stand: december 2026.',
  },
  {
    question: 'Is er subsidie voor laadpalen bij mijn bedrijf?',
    answer:
      'Ondernemers die bij de KVK staan ingeschreven, kunnen bij RVO subsidie aanvragen voor laadpunten op hun eigen of gehuurde terrein: de SPRILA. Voor 2027 kunt u aanvragen van 26 januari tot en met 16 december 2027. Vraagt u minder dan € 25.000 aan? Dien de aanvraag dan in binnen 13 weken na de datum waarop de installatie is uitgevoerd. Vraagt u € 25.000 of meer aan? Dan vraagt u de subsidie aan voordat u de opdracht geeft. Kijk op rvo.nl voor het budget en de voorwaarden. Wij adviseren u over de installatie. Stand: december 2026.',
  },
]

export default function LaadpaalPage() {
  return (
    <>
      <ServiceJsonLd
        name="Laadpaal Installeren"
        description={`Laadpaal installatie thuis of op kantoor ${serviceAreaInPhrase}. Advies over meterkast, slim laden en installatie van Alfen en Zaptec laadpalen. NEN-gecertificeerd.`}
        path="/laadpaal"
        faqItems={faqItems}
      />
      <Navbar />
      <main id="main-content">
        <ServiceHero
          title="Laadpaal professioneel geïnstalleerd bij u thuis of op kantoor"
          subtitle={`Wij verzorgen de complete installatie van uw laadpaal, inclusief advies over de meterkast, extra groepen en de beste laadoplossing. Gecertificeerde installatie van Alfen- en Zaptec-laadpalen ${serviceAreaInPhrase}.`}
          imageKey="hero.laadpaal"
          textNamespace="laadpaal.hero"
          offerteDienst="laadpaal"
        />
        <TrustBar variant="slim" />

        <section className="bg-white py-12">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <blockquote className="text-xl font-semibold italic text-gray-700 border-l-4 border-l-kms-yellow pl-6">
              &ldquo;Elektrisch rijden wordt pas echt makkelijk met een eigen laadpaal. Wij regelen het complete traject, van meterkast tot oplevering.&rdquo;
            </blockquote>
          </div>
        </section>

        <DienstenGrid title="Onze laadpaal diensten" titleKey="laadpaal.diensten.title" cards={dienstenCards} />
        <WaaromKMS
          items={waaromItems}
          title="Waarom kiezen voor KMS Installaties?"
          namespace="laadpaal.waarom"
        />
        <MerkLogos brands={['Alfen', 'Zaptec', 'ABB', 'Hager']} />
        <Reviews reviews={reviews} title="Klanten over onze laadpaal installaties" />
        <FAQ items={faqItems} namespace="laadpaal.faq" />
        <WerkgebiedLinks dienst="elektricien" />
        <ClosingCTA primaryHref="/offerte?dienst=laadpaal" />
      </main>
      <Footer />
    </>
  )
}
