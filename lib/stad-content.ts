import { formatBusinessAddress, openingHoursDisplay } from '@/lib/business'
import { allProjects, type Project } from '@/lib/projects'
import type { FaqItem } from '@/lib/schema'
import type { StadDienst } from '@/lib/steden'

export interface StadDienstContent {
  heading: string
  paragraphs: string[]
  /** Kop boven de projecten uit deze plaats. Alleen invullen als er projecten in deze plaats staan. */
  projectsHeading?: string
  faqTitle: string
  faq: FaqItem[]
}

type KernplaatsContent = Record<StadDienst, StadDienstContent>

const adres = formatBusinessAddress()
const bereikbaar = openingHoursDisplay

/** Projectcategorieën die bij een stadspagina horen. */
const projectCategoriesPerDienst: Record<StadDienst, Project['category'][]> = {
  elektra: ['Elektra', 'Laadpaal'],
  airconditioning: ['Airconditioning'],
}

/** Lokale inhoud voor de kernplaatsen rond de vestiging. Sleutel = slug uit lib/steden.ts. */
const kernplaatsen: Record<string, KernplaatsContent> = {
  zwijndrecht: {
    elektra: {
      heading: 'Uw elektricien uit Zwijndrecht zelf',
      paragraphs: [
        `KMS Installaties is gevestigd in Zwijndrecht, aan de ${adres}. Voor elektrawerk in Zwijndrecht hoeft u dus geen bedrijf van ver te laten komen: onze monteurs werken vanuit dezelfde plaats als waar u woont of onderneemt. Dat maakt het eenvoudig om langs te komen, de situatie te bekijken en samen af te spreken wat er moet gebeuren.`,
        `In Zwijndrecht hebben wij onder meer een groepenkast volledig vervangen nadat de meterkast waterschade had opgelopen. De beschadigde kast is veilig buiten bedrijf gesteld, de nieuwe kast is aangesloten en uitgebreid getest. Daarnaast kunt u bij ons terecht voor extra groepen en stopcontacten, verlichting binnen en buiten, het aansluiten van een laadpaal en het opsporen van storingen. Wij werken voor particulieren en voor bedrijven en zijn bereikbaar ${bereikbaar}.`,
      ],
      projectsHeading: 'Elektraproject in Zwijndrecht',
      faqTitle: 'Veelgestelde vragen over elektra in Zwijndrecht',
      faq: [
        {
          question: 'Waar is KMS Installaties in Zwijndrecht gevestigd?',
          answer: `Ons bedrijf zit aan de ${adres}. Wij voeren het werk bij u op locatie uit. Bel ons of vraag een offerte aan, dan plannen wij een afspraak bij u thuis of in uw pand.`,
        },
        {
          question: 'Welk elektrawerk heeft KMS in Zwijndrecht uitgevoerd?',
          answer:
            'In Zwijndrecht hebben wij onder meer een groepenkast vervangen na waterschade in de meterkast. De nieuwe kast is voorzien van moderne beveiligingen en na het aansluiten getest. Op onze projectenpagina vindt u meer voorbeelden.',
        },
        {
          question: 'Kan ik in Zwijndrecht ook in de avond of het weekend terecht?',
          answer: `Ja. Wij zijn bereikbaar ${bereikbaar}, ook voor spoedmeldingen en storingen buiten kantooruren.`,
        },
        {
          question: 'Komt u eerst kijken voordat u een offerte maakt?',
          answer:
            'Ja, wij komen vrijblijvend langs om uw meterkast en installatie te bekijken. Omdat wij zelf in Zwijndrecht zitten, is een bezoek eenvoudig in te plannen. Daarna ontvangt u een offerte op basis van wat wij bij u hebben gezien.',
        },
        {
          question: 'Werkt KMS in Zwijndrecht ook voor bedrijven?',
          answer:
            'Ja, wij werken voor particulieren en voor bedrijven. Denk aan elektra in een kantoor of bedrijfspand, laadpunten voor medewerkers en het verhelpen van storingen.',
        },
      ],
    },
    airconditioning: {
      heading: 'Airco laten plaatsen door een bedrijf uit Zwijndrecht',
      paragraphs: [
        `Zoekt u in Zwijndrecht een airco voor uw woning, kantoor of bedrijfsruimte? KMS Installaties zit zelf in Zwijndrecht, aan de ${adres}. Wij komen bij u langs, bekijken de ruimtes en adviseren welk systeem past: een enkele wandunit of een multisplit-systeem waarbij meerdere binnenunits op één buitenunit werken.`,
        `Wij leveren airconditioning van A-merken zoals Mitsubishi, Daikin en LG en verzorgen de plaatsing van begin tot eind. Na de installatie kunt u ook voor onderhoud, reiniging en storingen bij ons terecht. Wij zijn bereikbaar ${bereikbaar}.`,
        'Ook voor ventilatie kunt u bij ons terecht. In Zwijndrecht hebben wij bij een woning de bestaande WTW-installatie vervangen door een nieuwe, energiezuinige WTW-unit. Daarbij is het leidingwerk vernieuwd en is de complete installatie ingeregeld en getest.',
      ],
      faqTitle: 'Veelgestelde vragen over airco in Zwijndrecht',
      faq: [
        {
          question: 'Waar zit KMS Installaties in Zwijndrecht?',
          answer: `Wij zijn gevestigd aan de ${adres}. Voor advies komen wij naar u toe, zodat wij de ruimte en de plek voor de binnen- en buitenunit ter plaatse kunnen beoordelen.`,
        },
        {
          question: 'Komt u in Zwijndrecht vrijblijvend langs voor airco-advies?',
          answer:
            'Ja, wij komen vrijblijvend langs om de beste oplossing voor uw woning of pand te bepalen. Daarna ontvangt u een offerte voor levering en installatie.',
        },
        {
          question: 'Kan ik bij KMS ook terecht voor onderhoud of een storing aan mijn airco in Zwijndrecht?',
          answer: `Ja. Naast levering en installatie doen wij periodiek onderhoud, reiniging en reparaties. Wij zijn bereikbaar ${bereikbaar}.`,
        },
        {
          question: 'Doet KMS in Zwijndrecht ook ventilatie?',
          answer:
            'Ja. In Zwijndrecht hebben wij bij een woning de bestaande WTW-installatie vervangen door een nieuwe, energiezuinige WTW-unit en het leidingwerk vernieuwd.',
        },
      ],
    },
  },

  'hendrik-ido-ambacht': {
    elektra: {
      heading: 'Elektrawerk in Hendrik-Ido-Ambacht, vanuit de buurgemeente',
      paragraphs: [
        'Hendrik-Ido-Ambacht grenst aan Zwijndrecht, de plaats waar KMS Installaties is gevestigd. Onze monteurs komen dus uit de buurgemeente en zijn snel bij u ter plaatse, ook als er iets met spoed moet gebeuren. U kunt bellen of een bericht sturen. Wij reageren dezelfde dag, ook in het weekend.',
        'In Hendrik-Ido-Ambacht kunt u ons inschakelen voor uiteenlopend elektrawerk. Bijvoorbeeld het vervangen van een verouderde groepenkast, het aanpassen van de installatie bij een verbouwing, de aansluitpunten voor een nieuwe keuken of badkamer, tuin- en gevelverlichting of een laadpunt voor uw elektrische auto.',
        'Wij komen eerst vrijblijvend bij u kijken. Zo weet u vooraf wat er nodig is en krijgt u een offerte die past bij uw woning of pand. Is het werk klaar, dan leggen wij uit wat er is gedaan en laten wij de werkplek netjes achter.',
      ],
      faqTitle: 'Veelgestelde vragen over elektra in Hendrik-Ido-Ambacht',
      faq: [
        {
          question: 'Komt KMS Installaties ook naar Hendrik-Ido-Ambacht?',
          answer:
            'Ja. Wij zijn gevestigd in Zwijndrecht, de buurgemeente van Hendrik-Ido-Ambacht, en komen vanuit daar naar u toe.',
        },
        {
          question: 'Ik heb een storing in Hendrik-Ido-Ambacht. Wanneer kan ik bellen?',
          answer: `Wij zijn bereikbaar ${bereikbaar}, ook voor spoedmeldingen en storingen buiten kantooruren. Bel ons, dan bespreken wij direct wat er aan de hand is.`,
        },
        {
          question: 'Kan KMS mijn oude groepenkast in Hendrik-Ido-Ambacht vervangen?',
          answer:
            'Ja, het vervangen van oude groepenkasten hoort bij ons vaste werk. Wij plaatsen een nieuwe kast met automaten en aardlekbeveiliging en controleren daarbij de bestaande bedrading.',
        },
        {
          question: 'Wat kost elektrawerk in Hendrik-Ido-Ambacht?',
          answer:
            'Dat hangt af van het werk en de situatie in uw woning of pand. Beschrijf uw situatie in het offerteformulier, dan ontvangt u een vrijblijvende prijsindicatie. U krijgt binnen 1 werkdag een reactie, meestal dezelfde dag. In de offerte ziet u welke materialen en werkzaamheden zijn inbegrepen en wat de totaalprijs inclusief btw is. Moeten wij de situatie eerst zien, dan komen wij vrijblijvend langs.',
        },
      ],
    },
    airconditioning: {
      heading: 'Airco voor uw woning in Hendrik-Ido-Ambacht',
      paragraphs: [
        'Wilt u in Hendrik-Ido-Ambacht een koele slaapkamer in de zomer of een werkkamer die het hele jaar prettig aanvoelt? KMS Installaties adviseert, levert en installeert airconditioning voor woningen en bedrijfspanden. Wij zijn gevestigd in Zwijndrecht, direct naast Hendrik-Ido-Ambacht, en komen bij u thuis kijken voordat u iets beslist.',
        'Tijdens dat bezoek bespreken wij welke ruimtes u wilt koelen of verwarmen, waar de binnenunit het minst opvalt en waar de buitenunit kan staan. Voor één ruimte is een wandunit meestal voldoende. Wilt u meerdere kamers aansluiten, dan is een multisplit-systeem een logische keuze.',
        'Een moderne airco koelt niet alleen. In de koudere maanden gebruikt u hetzelfde toestel om te verwarmen. Wij werken met A-merken zoals Mitsubishi, Daikin en LG en zorgen voor een nette afwerking van leidingen en afvoer.',
      ],
      faqTitle: 'Veelgestelde vragen over airco in Hendrik-Ido-Ambacht',
      faq: [
        {
          question: 'Installeert KMS ook airco in Hendrik-Ido-Ambacht?',
          answer:
            'Ja. Hendrik-Ido-Ambacht ligt naast onze vestigingsplaats Zwijndrecht. Wij komen vanuit Zwijndrecht naar u toe voor advies, levering en installatie.',
        },
        {
          question: 'Komt u eerst bij mij thuis in Hendrik-Ido-Ambacht kijken?',
          answer:
            'Ja, wij komen vrijblijvend langs. Ter plaatse bepalen wij welke unit past en waar de binnen- en buitenunit het beste geplaatst kunnen worden.',
        },
        {
          question: 'Kan ik de airco ook gebruiken om te verwarmen?',
          answer:
            'Ja, moderne airco-systemen kunnen ook verwarmen. U gebruikt hetzelfde toestel dan in de winter als verwarming.',
        },
        {
          question: 'Welke merken levert KMS in Hendrik-Ido-Ambacht?',
          answer:
            'Wij werken met A-merken zoals Mitsubishi, Daikin en LG. Welk toestel het beste past, hangt af van de ruimte en uw wensen.',
        },
      ],
    },
  },

  dordrecht: {
    elektra: {
      heading: 'Elektricien voor woningen en bedrijven in Dordrecht',
      paragraphs: [
        'Dordrecht ligt aan de overkant van de Oude Maas, tegenover onze vestigingsplaats Zwijndrecht. Vanuit Zwijndrecht komen onze monteurs naar Dordrecht voor zowel kleine klussen als grotere installaties, bij particulieren en bij bedrijven.',
        'Een voorbeeld van zakelijk werk in Dordrecht: op het parkeerterrein van een bedrijfspand hebben wij drie laadpalen geïnstalleerd. De palen zijn gekoppeld via dynamic loadbalancing, zodat het totale vermogen binnen de capaciteit van de aansluiting blijft. De bekabeling, de uitbreiding van de groepenkast en een gebruikersinstructie voor de medewerkers hoorden bij de opdracht.',
        'Voor woningen in Dordrecht doen wij onder meer het vervangen van groepenkasten, het vernieuwen van oude bedrading bij een renovatie, het aanleggen van verlichting en het opsporen van kortsluiting. Wij komen vooraf vrijblijvend langs, zodat u weet waar u aan toe bent voordat het werk begint.',
      ],
      projectsHeading: 'Laadpaalproject in Dordrecht',
      faqTitle: 'Veelgestelde vragen over elektra in Dordrecht',
      faq: [
        {
          question: 'Is KMS Installaties gevestigd in Dordrecht?',
          answer: `Nee, wij zijn gevestigd in Zwijndrecht, aan de ${adres}. Vanuit Zwijndrecht werken wij ook in Dordrecht.`,
        },
        {
          question: 'Heeft KMS ervaring met laadpalen voor bedrijven in Dordrecht?',
          answer:
            'Ja. Bij een bedrijfspand in Dordrecht hebben wij drie laadpalen geplaatst met dynamic loadbalancing, inclusief bekabeling en uitbreiding van de groepenkast.',
        },
        {
          question: 'Kan ik in Dordrecht ook buiten kantooruren een storing melden?',
          answer: `Ja, wij zijn bereikbaar ${bereikbaar}, ook voor spoedmeldingen en storingen.`,
        },
        {
          question: 'Doet KMS in Dordrecht ook elektra bij een renovatie of verbouwing?',
          answer:
            'Ja. Wij passen bestaande installaties aan, vervangen oude bedrading en leggen nieuwe aansluitpunten aan. Wij komen vooraf vrijblijvend kijken wat er nodig is.',
        },
      ],
    },
    airconditioning: {
      heading: 'Airconditioning in Dordrecht voor kantoor, bedrijf en woning',
      paragraphs: [
        'Een kantoor of bedrijfsruimte in Dordrecht waar het in de zomer te warm wordt, werkt niet prettig. KMS Installaties verzorgt klimaatbeheersing voor bedrijven en airconditioning voor woningen. Wij zitten in Zwijndrecht, aan de andere kant van de Oude Maas, en komen vanuit daar naar Dordrecht.',
        'Voor bedrijven bekijken wij hoe de ruimte gebruikt wordt: hoeveel werkplekken er zijn, welke zones apart geregeld moeten worden en waar de buitenunits kunnen staan. Afhankelijk daarvan adviseren wij wandunits, plafondunits of een multisplit-systeem. Thuis gaat het vaak om één of twee kamers en volstaat een eenvoudiger opstelling.',
        'Heeft u in Dordrecht al een airco hangen? Dan kunt u ons ook bellen voor periodiek onderhoud, het reinigen van de binnen- en buitenunit of een storing. Wij stellen eerst vast wat er aan de hand is en vervangen onderdelen alleen als dat nodig is.',
      ],
      projectsHeading: 'Aircoprojecten in Dordrecht',
      faqTitle: 'Veelgestelde vragen over airco in Dordrecht',
      faq: [
        {
          question: 'Vanuit waar komt KMS naar Dordrecht?',
          answer: `Vanuit Zwijndrecht. Onze vestiging zit aan de ${adres}.`,
        },
        {
          question: 'Plaatst KMS in Dordrecht ook airco in kantoren en bedrijfspanden?',
          answer:
            'Ja. Wij installeren klimaatbeheersing voor kantoren en bedrijven, van losse wandunits tot multisplit-systemen met meerdere zones.',
        },
        {
          question: 'Mijn airco in Dordrecht is niet door KMS geplaatst. Kunt u toch onderhoud doen?',
          answer:
            'U kunt ons bellen voor onderhoud, reiniging of een storing. Wij bespreken dan om welk toestel het gaat en wat wij voor u kunnen doen.',
        },
        {
          question: 'Wanneer is KMS bereikbaar voor klanten in Dordrecht?',
          answer: `Wij zijn bereikbaar ${bereikbaar}. U kunt bellen of online een offerte aanvragen.`,
        },
      ],
    },
  },

  ridderkerk: {
    elektra: {
      heading: 'Meterkast, bedrading en storingen in Ridderkerk',
      paragraphs: [
        'In Ridderkerk hebben wij een verouderde groepenkast vervangen door een moderne installatie met voldoende groepen en aardlekbeveiliging. Daarbij is de bestaande bedrading gecontroleerd en is het werk opgeleverd met een groepenverklaring. Het resultaat is een veilige en overzichtelijke meterkast waar later eenvoudig een groep bij kan.',
        'Heeft u in Ridderkerk ook een oude kast met te weinig groepen? Zeker als u van plan bent elektrisch te gaan koken of een laadpaal te laten plaatsen, is het verstandig eerst naar de meterkast te laten kijken. Wij beoordelen of de bestaande kast volstaat of dat vervangen de betere keuze is.',
        'KMS Installaties is gevestigd in Zwijndrecht en komt vanuit daar naar Ridderkerk. Naast groepenkasten verzorgen wij complete huisinstallaties, aanpassingen bij een verbouwing, verlichting en het verhelpen van storingen. Een eerste bezoek voor advies is vrijblijvend.',
      ],
      projectsHeading: 'Elektraproject in Ridderkerk',
      faqTitle: 'Veelgestelde vragen over elektra in Ridderkerk',
      faq: [
        {
          question: 'Heeft KMS al groepenkasten vervangen in Ridderkerk?',
          answer:
            'Ja. In Ridderkerk hebben wij een verouderde groepenkast vervangen door een moderne kast met aardlekbeveiliging, inclusief controle van de bestaande bedrading en oplevering met groepenverklaring.',
        },
        {
          question: 'Waar komt de elektricien van KMS vandaan?',
          answer: `Onze monteurs werken vanuit Zwijndrecht. Het bedrijf is gevestigd aan de ${adres}.`,
        },
        {
          question: 'Krijg ik in Ridderkerk een groepenverklaring na het werk?',
          answer:
            'Ja, wij leveren een groepenverklaring bij de installatie. Die hoort bij ons in Ridderkerk, net als elders, standaard bij de oplevering.',
        },
        {
          question: 'Kan ik KMS in Ridderkerk ook in het weekend bereiken?',
          answer: `Ja, wij zijn bereikbaar ${bereikbaar}, ook voor storingen.`,
        },
      ],
    },
    airconditioning: {
      heading: 'Airco en binnenklimaat in Ridderkerk',
      paragraphs: [
        'KMS Installaties houdt zich in Ridderkerk bezig met het binnenklimaat in brede zin. Zo hebben wij in Ridderkerk een verouderde WTW-unit vervangen en de ventilatiekanalen waar nodig vernieuwd. Voor koeling en verwarming leveren en installeren wij airconditioning, bij particulieren en bij bedrijven.',
        'Bij een aanvraag uit Ridderkerk komen wij vanuit Zwijndrecht bij u langs. Wij kijken naar de grootte van de ruimte, de ligging ten opzichte van de zon en de route voor de koelleidingen. Op basis daarvan krijgt u een voorstel voor een wandunit of, bij meerdere kamers, een multisplit-systeem.',
        'Een airco die goed onderhouden wordt, blijft zuinig en stil werken. Daarom kunt u ons ook inschakelen voor periodiek onderhoud: wij reinigen de binnen- en buitenunit, vervangen filters en controleren of het systeem naar behoren werkt.',
      ],
      projectsHeading: 'Aircoprojecten in Ridderkerk',
      faqTitle: 'Veelgestelde vragen over airco in Ridderkerk',
      faq: [
        {
          question: 'Levert en installeert KMS airco in Ridderkerk?',
          answer:
            'Ja. Wij adviseren, leveren en installeren airconditioning in Ridderkerk en komen daarvoor vanuit onze vestiging in Zwijndrecht.',
        },
        {
          question: 'Doet KMS in Ridderkerk ook ventilatie?',
          answer:
            'Ja. In Ridderkerk hebben wij een oude WTW-unit vervangen door een modern systeem en de ventilatiekanalen geïnspecteerd en waar nodig vernieuwd.',
        },
        {
          question: 'Kan ik mijn airco in Ridderkerk door KMS laten onderhouden?',
          answer:
            'Ja, wij doen periodiek onderhoud. Daarbij reinigen wij de binnen- en buitenunit, vervangen wij filters en testen wij de werking.',
        },
        {
          question: 'Hoe vraag ik airco-advies aan voor mijn woning in Ridderkerk?',
          answer: `Vraag online een offerte aan of bel ons. Wij zijn bereikbaar ${bereikbaar} en komen vrijblijvend langs om de mogelijkheden te bekijken.`,
        },
      ],
    },
  },

  papendrecht: {
    elektra: {
      heading: 'Elektra en laadoplossingen in Papendrecht',
      paragraphs: [
        'Voor een zakelijke klant in Papendrecht hebben wij een Alfen-laadpaal geïnstalleerd die dagelijks wordt gebruikt. De installatie is voorzien van Siemens load balancing. Daarmee wordt het beschikbare vermogen automatisch verdeeld en raakt de elektrische installatie niet overbelast wanneer er tegelijk geladen en gewerkt wordt.',
        'Die volgorde houden wij bij elke klus in Papendrecht aan: eerst kijken wat de bestaande installatie aankan, daarna pas iets toevoegen. Dat geldt voor een laadpaal, maar net zo goed voor een inductiekookplaat, een extra groep voor de schuur of nieuwe verlichting in en om het huis.',
        'KMS Installaties werkt vanuit Zwijndrecht en komt voor particulieren en bedrijven naar Papendrecht. U kunt bij ons terecht voor groepenkasten, complete installaties, aanpassingen bij een verbouwing en storingen. Wij komen vrijblijvend langs om de situatie te bekijken en maken daarna een offerte.',
      ],
      projectsHeading: 'Laadpaalproject in Papendrecht',
      faqTitle: 'Veelgestelde vragen over elektra in Papendrecht',
      faq: [
        {
          question: 'Welk project heeft KMS in Papendrecht gedaan?',
          answer:
            'Voor een zakelijke klant in Papendrecht hebben wij een Alfen-laadpaal geïnstalleerd met Siemens load balancing, afgestemd op de bestaande elektrische installatie.',
        },
        {
          question: 'Kan mijn meterkast in Papendrecht een laadpaal aan?',
          answer:
            'Dat beoordelen wij ter plaatse. Wij bekijken de bestaande installatie en adviseren of een uitbreiding van de groepenkast of load balancing nodig is.',
        },
        {
          question: 'Komt KMS ook voor een kleine klus naar Papendrecht?',
          answer:
            'Ja. Wij komen vanuit Zwijndrecht naar Papendrecht, ook voor kleinere werkzaamheden zoals een extra groep, stopcontacten of verlichting.',
        },
        {
          question: 'Wanneer kan ik KMS bereiken vanuit Papendrecht?',
          answer: `Wij zijn bereikbaar ${bereikbaar}, ook voor spoedmeldingen en storingen buiten kantooruren.`,
        },
      ],
    },
    airconditioning: {
      heading: 'Airco in Papendrecht, per kamer of voor het hele huis',
      paragraphs: [
        'Wilt u niet alleen de woonkamer koelen, maar ook de slaapkamers of de werkplek op zolder? In Papendrecht kunt u daarvoor bij KMS Installaties terecht. Wij komen vanuit Zwijndrecht bij u langs en zetten de mogelijkheden op een rij.',
        'Kiest u voor meerdere kamers, dan is een multisplit-systeem geschikt: één buitenunit met meerdere binnenunits. Elke kamer krijgt een eigen bediening. Met een wifi-module regelt u de temperatuur bovendien via een app, ook als u niet thuis bent. Wilt u alleen één ruimte aanpakken, dan plaatsen wij een losse wandunit.',
        'Wij leveren toestellen van A-merken zoals Mitsubishi, Daikin en LG. Omdat wij zowel de levering als de installatie doen, heeft u één aanspreekpunt van het eerste advies tot en met de oplevering. Ook daarna kunt u bij ons terecht voor onderhoud en storingen.',
      ],
      projectsHeading: 'Aircoprojecten in Papendrecht',
      faqTitle: 'Veelgestelde vragen over airco in Papendrecht',
      faq: [
        {
          question: 'Komt KMS voor airco-advies naar Papendrecht?',
          answer:
            'Ja. Wij zijn gevestigd in Zwijndrecht en komen vanuit daar vrijblijvend bij u in Papendrecht langs om de mogelijkheden te bekijken.',
        },
        {
          question: 'Kan ik in mijn woning in Papendrecht meerdere kamers koelen met één buitenunit?',
          answer:
            'Ja, dat kan met een multisplit-systeem. Daarbij sluiten wij meerdere binnenunits aan op één buitenunit.',
        },
        {
          question: 'Kan ik de airco via mijn telefoon bedienen?',
          answer:
            'Ja. Wij leveren wifi-modules waarmee u de airco via een app bedient, ook op afstand.',
        },
        {
          question: 'Bij wie kan ik in Papendrecht terecht als de airco een storing heeft?',
          answer: `Bij ons. Wij stellen een diagnose en vervangen defecte onderdelen. Wij zijn bereikbaar ${bereikbaar}.`,
        },
      ],
    },
  },

  barendrecht: {
    elektra: {
      heading: 'Elektricien in Barendrecht voor thuis en op kantoor',
      paragraphs: [
        'Bij een kantoorlocatie in Barendrecht hebben wij twee laadpunten geïnstalleerd voor medewerkers en bezoekers. Vooraf zijn de kabelroutes gepland en bij de oplevering hebben de gebruikers een korte instructie gekregen. De laadvoorziening is sindsdien klaar voor dagelijks zakelijk gebruik.',
        'Ondernemers in Barendrecht kunnen ons daarnaast inschakelen voor elektra in kantoor of bedrijfsruimte, verlichting en preventief onderhoud. Voor bewoners verzorgen wij onder meer nieuwe groepenkasten, elektra in keuken en badkamer, buitenverlichting en een laadpaal aan huis.',
        'KMS Installaties is gevestigd in Zwijndrecht en komt vanuit daar naar Barendrecht. Wij maken graag eerst een afspraak om bij u te komen kijken. Dat bezoek is vrijblijvend. U krijgt uitleg over wat er nodig is en een offerte waarin het werk duidelijk is omschreven.',
      ],
      projectsHeading: 'Laadpaalproject in Barendrecht',
      faqTitle: 'Veelgestelde vragen over elektra in Barendrecht',
      faq: [
        {
          question: 'Heeft KMS in Barendrecht al laadpunten geplaatst?',
          answer:
            'Ja. Bij een kantoorlocatie in Barendrecht hebben wij twee laadpunten geïnstalleerd voor medewerkers en bezoekers, inclusief planning van de kabelroutes en een korte gebruikersinstructie.',
        },
        {
          question: 'Zit KMS Installaties in Barendrecht?',
          answer: `Nee, ons bedrijf zit in Zwijndrecht, aan de ${adres}. Vanuit Zwijndrecht komen wij naar Barendrecht.`,
        },
        {
          question: 'Kan ik als particulier in Barendrecht ook bij KMS terecht?',
          answer:
            'Ja, wij werken voor particulieren en voor bedrijven. Bijvoorbeeld voor een nieuwe groepenkast, extra aansluitpunten of een laadpaal bij uw woning.',
        },
        {
          question: 'Hoe snel reageert KMS op een aanvraag uit Barendrecht?',
          answer: `Wij reageren dezelfde dag, ook in het weekend. Wij zijn bereikbaar ${bereikbaar}.`,
        },
      ],
    },
    airconditioning: {
      heading: 'Airco in Barendrecht: levering, plaatsing en service',
      paragraphs: [
        'Een airco kopen is meer dan een toestel uitzoeken. De capaciteit moet kloppen met de ruimte, de leidingen moeten netjes weggewerkt worden en de buitenunit moet op een plek komen waar hij niemand stoort. KMS Installaties regelt dat voor woningen en bedrijven in Barendrecht.',
        'Wij komen vanuit Zwijndrecht naar u toe en beginnen met een vrijblijvend bezoek. U krijgt advies over het type unit en de plaatsing. Daarna leveren en installeren wij het systeem zelf. Wij werken met A-merken zoals Mitsubishi, Daikin en LG, zodat u een toestel krijgt dat zuinig koelt en ook kan verwarmen.',
        'Werkt uw huidige airco in Barendrecht niet goed meer, lekt er water of koelt hij minder dan voorheen? Ook dan kunt u ons bellen. Wij zoeken de oorzaak op en herstellen het probleem. Met periodiek onderhoud voorkomt u dat soort storingen zoveel mogelijk.',
      ],
      projectsHeading: 'Aircoprojecten in Barendrecht',
      faqTitle: 'Veelgestelde vragen over airco in Barendrecht',
      faq: [
        {
          question: 'Werkt KMS Installaties ook in Barendrecht?',
          answer:
            'Ja. Barendrecht hoort bij ons werkgebied. Wij komen vanuit onze vestiging in Zwijndrecht naar u toe.',
        },
        {
          question: 'Mijn airco in Barendrecht lekt of koelt slecht. Kan KMS helpen?',
          answer: `Ja, bel ons voor een diagnose. Wij zijn bereikbaar ${bereikbaar} en vervangen defecte onderdelen waar nodig.`,
        },
        {
          question: 'Levert KMS de airco zelf of moet ik die apart kopen?',
          answer:
            'Wij leveren complete A-merk systemen en installeren die ook. U heeft dus één aanspreekpunt voor advies, levering en plaatsing.',
        },
        {
          question: 'Is het eerste advies in Barendrecht vrijblijvend?',
          answer:
            'Ja. Wij komen vrijblijvend langs om de beste oplossing voor uw woning of pand te bepalen.',
        },
      ],
    },
  },
}

export function getStadDienstContent(slug: string, dienst: StadDienst): StadDienstContent | undefined {
  return kernplaatsen[slug]?.[dienst]
}

/** Alleen projecten die in lib/projects.ts bij deze plaats staan. */
export function getStadProjects(stadName: string, dienst: StadDienst): Project[] {
  const categories = projectCategoriesPerDienst[dienst]
  return allProjects.filter(
    (project) => project.city === stadName && categories.includes(project.category),
  )
}
