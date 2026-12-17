import type { SiteImageKey } from '@/lib/images'
import { getProjectImageKey, isSiteImageKey } from '@/lib/images'

export interface Project {
  id: string
  category: 'Elektra' | 'Laadpaal' | 'Airconditioning' | 'Ventilatie' | "Camera's" | 'Vastgoed'
  city: string
  title: string
  description: string
  details: string
  resultaat: string
}

export const projectCategories = [
  'Alle',
  'Elektra',
  'Laadpaal',
  'Airconditioning',
  'Ventilatie',
  "Camera's",
  'Vastgoed',
] as const
export type ProjectCategory = (typeof projectCategories)[number]

/** Doel aantallen per categorie: Elektra 4, Laadpaal 3, Airco 3, overige 1. */
export const allProjects: Project[] = [
  // Elektra (4)
  {
    id: 'elektra-zwijndrecht-meterkast',
    category: 'Elektra',
    city: 'Roosendaal',
    title: 'Zakelijke laadoplossing bij tandartspraktijk in Roosendaal',
    description:
      'Voor een zakelijke klant hebben wij een krachtstekkeraansluiting met een handmatige net-/aggregaatomschakelaar geïnstalleerd. Hierdoor kan bij een stroomuitval eenvoudig worden overgeschakeld van het elektriciteitsnet naar een noodstroomaggregaat. Zo blijven essentiële installaties en bedrijfsprocessen ook tijdens een stroomonderbreking operationeel.',
    details:
      'Voor een tandartspraktijk in Roosendaal heeft KMS Installaties een Zaptec Go 2-laadstation geleverd en geïnstalleerd.\n\nMet deze slimme laadoplossing profiteert de praktijk van efficiënt laden, inzicht in het laadverbruik, lagere laadkosten en een duurzamere bedrijfsvoering.\n\nKMS Installaties biedt zakelijke klanten toekomstgerichte laadoplossingen op maat, van persoonlijk advies tot professionele installatie en oplevering.\n\nOok uw bedrijf voorbereiden op elektrisch rijden? KMS Installaties helpt u graag verder.',
    resultaat:
      'Dankzij de Zaptec Go 2 kunnen elektrische voertuigen efficiënt en veilig worden opgeladen op eigen terrein. Hiermee draagt de praktijk bij aan een duurzamere bedrijfsvoering en is zij voorbereid op de groei van elektrisch rijden.',
  },
  {
    id: 'elektra-rotterdam-nieuwbouw',
    category: 'Elektra',
    city: 'Rotterdam',
    title: 'Complete renovatie van de elektrische installatie in een woning',
    description:
      'Voor deze woning hebben wij de volledige elektrische installatie vernieuwd. De werkzaamheden omvatten het frezen van sleuven, het aanleggen van nieuwe bekabeling met aarding, het plaatsen van stopcontacten, schakelmateriaal en wandverlichting, en het realiseren van een veilige en toekomstbestendige installatie volgens de geldende NEN-normen.',
    details:
      'Voor deze woning hebben wij de volledige elektrische installatie vernieuwd. De werkzaamheden omvatten het frezen van sleuven, het aanleggen van nieuwe bekabeling met aarding, het plaatsen van stopcontacten, schakelmateriaal en wandverlichting, en het realiseren van een veilige en toekomstbestendige installatie volgens de geldende NEN-normen.',
    resultaat:
      'De woning beschikt nu over een volledig vernieuwde, veilige en moderne elektrische installatie die klaar is voor jarenlang betrouwbaar gebruik.',
  },
  {
    id: 'elektra-ridderkerk-groepenkast',
    category: 'Elektra',
    city: 'Rotterdam',
    title: 'Splitsing van één woning naar twee zelfstandige woningen',
    description:
      'Voor dit project hebben wij de complete elektrische installatie vernieuwd ten behoeve van de woningsplitsing. De bestaande installatie is veilig buiten bedrijf gesteld en volledig vervangen door twee afzonderlijke installaties, elk voorzien van een eigen groepenkast, bekabeling, schakelmateriaal en stopcontacten. De installaties zijn aangelegd volgens de geldende NEN-normen en volledig afgestemd op de nieuwe indeling van beide woningen.',
    details:
      'Voor dit project hebben wij de complete elektrische installatie vernieuwd ten behoeve van de woningsplitsing. De bestaande installatie is veilig buiten bedrijf gesteld en volledig vervangen door twee afzonderlijke installaties, elk voorzien van een eigen groepenkast, bekabeling, schakelmateriaal en stopcontacten. De installaties zijn aangelegd volgens de geldende NEN-normen en volledig afgestemd op de nieuwe indeling van beide woningen.',
    resultaat:
      'Beide woningen beschikken nu over een volledig zelfstandige, veilige en toekomstbestendige elektrische installatie, gereed voor zelfstandig gebruik.',
  },
  {
    id: 'elektra-dordrecht-verlichting',
    category: 'Elektra',
    city: 'Zwijndrecht',
    title: 'Vervanging van een groepenkast na waterschade',
    description:
      'Na waterschade aan de meterkast hebben wij de beschadigde groepenkast veilig buiten bedrijf gesteld en volledig vervangen. De nieuwe groepenkast is voorzien van moderne beveiligingen, zorgvuldig aangesloten en uitgebreid getest, zodat de elektrische installatie weer veilig en betrouwbaar functioneert.',
    details:
      'Na waterschade aan de meterkast hebben wij de beschadigde groepenkast veilig buiten bedrijf gesteld en volledig vervangen. De nieuwe groepenkast is voorzien van moderne beveiligingen, zorgvuldig aangesloten en uitgebreid getest, zodat de elektrische installatie weer veilig en betrouwbaar functioneert.',
    resultaat:
      'De woning beschikt weer over een veilige en volledig bedrijfszekere groepenkast, waardoor de stroomvoorziening betrouwbaar is hersteld.',
  },

  // Laadpaal (3)
  {
    id: 'laadpaal-dordrecht-bedrijf',
    category: 'Laadpaal',
    city: 'Kappelle',
    title: 'Installatie van een Zaptec Go 2 op laadzuil met load balancing en zonneladen',
    description:
      'Voor deze klant hebben wij een Zaptec Go 2 laadpaal op een vrijstaande laadzuil geïnstalleerd. De installatie is voorzien van dynamische load balancing en volledig ingeregeld voor zonneladen, zodat de laadpaal automatisch gebruikmaakt van overtollige energie uit de zonnepanelen en het beschikbare vermogen optimaal verdeelt.',
    details:
      'Voor deze klant hebben wij een Zaptec Go 2 laadpaal op een vrijstaande laadzuil geïnstalleerd. De installatie is voorzien van dynamische load balancing en volledig ingeregeld voor zonneladen, zodat de laadpaal automatisch gebruikmaakt van overtollige energie uit de zonnepanelen en het beschikbare vermogen optimaal verdeelt.',
    resultaat:
      'De klant beschikt nu over een slimme en toekomstbestendige laadoplossing die veilig laadt, optimaal gebruikmaakt van zonne-energie en overbelasting van de elektrische installatie voorkomt.',
  },
  {
    id: 'laadpaal-zwijndrecht-thuis',
    category: 'Laadpaal',
    city: 'Papendrecht',
    title: 'Installatie van een zakelijke Alfen-laadpaal met Siemens load balancing',
    description:
      'Voor een zakelijke klant hebben wij een Alfen-laadpaal geïnstalleerd voor dagelijks zakelijk gebruik. De installatie is voorzien van Siemens load balancing, waardoor het beschikbare vermogen automatisch wordt verdeeld en overbelasting van de elektrische installatie wordt voorkomen. De laadoplossing is volledig afgestemd op de bestaande elektrische installatie en voorbereid op toekomstig gebruik.',
    details:
      'Voor een zakelijke klant hebben wij een Alfen-laadpaal geïnstalleerd voor dagelijks zakelijk gebruik. De installatie is voorzien van Siemens load balancing, waardoor het beschikbare vermogen automatisch wordt verdeeld en overbelasting van de elektrische installatie wordt voorkomen. De laadoplossing is volledig afgestemd op de bestaande elektrische installatie en voorbereid op toekomstig gebruik.',
    resultaat:
      'De klant beschikt nu over een veilige, slimme en toekomstbestendige laadoplossing die betrouwbaar functioneert en het beschikbare vermogen optimaal benut.',
  },
  {
    id: 'laadpaal-barendrecht-zakelijk',
    category: 'Laadpaal',
    city: 'Ridderkerk',
    title: 'Installatie van een gebruiksvriendelijke laadpaal aan huis',
    description:
      'Voor deze particuliere klant hebben wij een laadpaal aan huis geïnstalleerd, inclusief aansluiting op de meterkast en volledige configuratie. De laadoplossing is eenvoudig te bedienen en speciaal overzichtelijk ingesteld, zodat ook senioren er veilig en zonder ingewikkelde handelingen gebruik van kunnen maken.',
    details:
      'Voor deze particuliere klant hebben wij een laadpaal aan huis geïnstalleerd, inclusief aansluiting op de meterkast en volledige configuratie. De laadoplossing is eenvoudig te bedienen en speciaal overzichtelijk ingesteld, zodat ook senioren er veilig en zonder ingewikkelde handelingen gebruik van kunnen maken.',
    resultaat:
      'De klant beschikt nu over een veilige, gebruiksvriendelijke laadoplossing waarmee de elektrische auto eenvoudig thuis kan worden opgeladen.',
  },

  // Airconditioning (3)
  {
    id: 'airco-rotterdam-schilderij',
    category: 'Airconditioning',
    city: 'Rotterdam',
    title: 'Grootschalig onderhoud aan airconditioning in een kantoorpand',
    description:
      'Voor een zakelijke klant hebben wij het periodieke onderhoud uitgevoerd aan meer dan 30 airconditioninginstallaties in een groot kantoorpand. De werkzaamheden bestonden uit het reinigen van de binnen- en buitenunits, het controleren van de koeltechnische installatie, het vervangen van filters, het uitvoeren van functietesten en het controleren van de algehele werking om een optimaal binnenklimaat te waarborgen.',
    details:
      'Voor een zakelijke klant hebben wij het periodieke onderhoud uitgevoerd aan meer dan 30 airconditioninginstallaties in een groot kantoorpand. De werkzaamheden bestonden uit het reinigen van de binnen- en buitenunits, het controleren van de koeltechnische installatie, het vervangen van filters, het uitvoeren van functietesten en het controleren van de algehele werking om een optimaal binnenklimaat te waarborgen.',
    resultaat:
      'Alle installaties functioneren weer optimaal, waardoor het kantoorpand verzekerd is van een betrouwbaar, energiezuinig en comfortabel binnenklimaat.',
  },
  {
    id: 'airco-rotterdam-mitsubishi',
    category: 'Airconditioning',
    city: 'Rotterdam',
    title: 'Installatie van drie Mitsubishi Heavy airconditioners in een woning',
    description:
      'Voor deze particuliere klant hebben wij drie Mitsubishi Heavy airconditioners geïnstalleerd in de slaapkamers voor optimaal comfort. De werkzaamheden zijn uitgevoerd in samenwerking met een dakdekker en betonboorder, waarbij de leidingdoorvoeren professioneel en waterdicht zijn afgewerkt. De installaties zijn zorgvuldig geplaatst voor een nette afwerking, optimale prestaties en een comfortabel binnenklimaat.',
    details:
      'Voor deze particuliere klant hebben wij drie Mitsubishi Heavy airconditioners geïnstalleerd in de slaapkamers voor optimaal comfort. De werkzaamheden zijn uitgevoerd in samenwerking met een dakdekker en betonboorder, waarbij de leidingdoorvoeren professioneel en waterdicht zijn afgewerkt. De installaties zijn zorgvuldig geplaatst voor een nette afwerking, optimale prestaties en een comfortabel binnenklimaat.',
    resultaat: 'Comfortabel binnenklimaat alle verdiepingen, app-gestuurd.',
  },
  {
    id: 'airco-zwijndrecht-kantoor',
    category: 'Airconditioning',
    city: 'Breda',
    title: 'Installatie van een LG ARTCOOL Gallery (schilderijmodel) airconditioner',
    description:
      'Voor deze particuliere klant hebben wij een LG ARTCOOL Gallery airconditioner geïnstalleerd. Ondanks de beperkte beschikbare wandruimte hebben wij door nauwkeurig inmeten en vakmanschap een strakke, symmetrische plaatsing gerealiseerd. De installatie is netjes afgewerkt, waarbij design en comfort perfect samenkomen.',
    details:
      'Voor deze particuliere klant hebben wij een LG ARTCOOL Gallery airconditioner geïnstalleerd. Ondanks de beperkte beschikbare wandruimte hebben wij door nauwkeurig inmeten en vakmanschap een strakke, symmetrische plaatsing gerealiseerd. De installatie is netjes afgewerkt, waarbij design en comfort perfect samenkomen.',
    resultaat:
      'De klant geniet nu van een stijlvolle airconditioner die naadloos in het interieur past, gecombineerd met een comfortabel en energiezuinig binnenklimaat.',
  },

  // Ventilatie (1)
  {
    id: 'ventilatie-ridderkerk-wtw',
    category: 'Ventilatie',
    city: 'Zwijndrecht',
    title: 'Vervanging van een WTW-unit inclusief leidingwerk',
    description:
      'Voor deze woning hebben wij de bestaande WTW-installatie vervangen door een nieuwe, energiezuinige WTW-unit. Daarnaast is het leidingwerk vernieuwd en geoptimaliseerd voor een betere luchtverdeling, hogere efficiëntie en een gezond binnenklimaat. De complete installatie is zorgvuldig ingeregeld en getest voor optimale prestaties.',
    details:
      'Voor deze woning hebben wij de bestaande WTW-installatie vervangen door een nieuwe, energiezuinige WTW-unit. Daarnaast is het leidingwerk vernieuwd en geoptimaliseerd voor een betere luchtverdeling, hogere efficiëntie en een gezond binnenklimaat. De complete installatie is zorgvuldig ingeregeld en getest voor optimale prestaties.',
    resultaat:
      'De woning beschikt nu over een moderne en energiezuinige WTW-installatie die zorgt voor een comfortabel en gezond binnenklimaat met optimale ventilatie.',
  },

  // Camera's (1)
  {
    id: 'cameras-almere-woning',
    category: "Camera's",
    city: 'Almere',
    title: 'Installatie van camerabeveiliging bij een woning',
    description:
      "Voor deze particuliere klant hebben wij een compleet camerabeveiligingssysteem geïnstalleerd rondom de woning. De camera's zijn strategisch geplaatst voor optimale dekking van de entree, oprit en tuin. Het systeem is volledig geconfigureerd, inclusief live meekijken via een smartphone en bewegingsmeldingen.",
    details:
      "Voor deze particuliere klant hebben wij een compleet camerabeveiligingssysteem geïnstalleerd rondom de woning. De camera's zijn strategisch geplaatst voor optimale dekking van de entree, oprit en tuin. Het systeem is volledig geconfigureerd, inclusief live meekijken via een smartphone en bewegingsmeldingen.",
    resultaat:
      'De woning is nu optimaal beveiligd met een betrouwbaar camerasysteem, waardoor de klant altijd en overal zicht heeft op de eigen woning.',
  },

  // Vastgoed (1)
  {
    id: 'vastgoed-rotterdam-onderhoudscontract',
    category: 'Vastgoed',
    city: 'Rotterdam',
    title: 'Preventief technisch vastgoedonderhoud voor een bedrijfspand',
    description:
      'Voor een zakelijke opdrachtgever hebben wij het periodieke technische onderhoud uitgevoerd aan een bedrijfspand. De werkzaamheden bestonden uit het controleren en onderhouden van de elektrotechnische installaties, verlichting, ventilatie en algemene technische voorzieningen. Eventuele gebreken zijn direct verholpen om storingen te voorkomen en de bedrijfscontinuïteit te waarborgen.',
    details:
      'Voor een zakelijke opdrachtgever hebben wij het periodieke technische onderhoud uitgevoerd aan een bedrijfspand. De werkzaamheden bestonden uit het controleren en onderhouden van de elektrotechnische installaties, verlichting, ventilatie en algemene technische voorzieningen. Eventuele gebreken zijn direct verholpen om storingen te voorkomen en de bedrijfscontinuïteit te waarborgen.',
    resultaat:
      'Dankzij het preventieve onderhoud verkeren de technische installaties weer in optimale staat en is de kans op onverwachte storingen aanzienlijk verminderd.',
  },
]

export function getProjectImageKeyForProject(project: Project): SiteImageKey {
  const key = `project.${project.id}`
  return isSiteImageKey(key) ? key : getProjectImageKey(project.category)
}

export type ProjectImageSource = {
  src: string | null
  alt: string
}

export function filterProjects(category: ProjectCategory): Project[] {
  if (category === 'Alle') return allProjects
  return allProjects.filter((project) => project.category === category)
}
