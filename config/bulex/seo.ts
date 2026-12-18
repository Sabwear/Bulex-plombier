import type { BulexLocale, PageKey } from './routes';

export function mainMeta(locale: BulexLocale, key: PageKey): [string, string] {
  const entries: Record<BulexLocale, Record<PageKey, [string, string]>> = {
    nl: {
      reviews: ['Klantervaringen en feedback over Bulex-service', 'Bekijk de beoordelingssectie en deel uw ervaring met verwarming, sanitair of een Bulex-herstelling. Neem contact op met vragen over uw interventie.'],
      home: ['Bulex verwarming en loodgieterij in België', 'Bulex-ketelherstelling, tweejaarlijks onderhoud met attest, installatie en sanitair in België. Foutcodes F28, F22, F75 en duidelijke prijzen.'],
      services: ['Verwarming en sanitair: herstelling en installatie', 'Vergelijk ketelherstelling, onderhoud met wettelijk attest, nieuwe verwarming, warm water en sanitaire werken. Bereid uw aanvraag voor met toestel- en adresgegevens.'],
      solutions: ['Bulex-ketels, warmtepompen en boilers', 'Vergelijk Bulex-condensatieketels, GeniaAir-warmtepompen en boilers. Lees welke aansluitingen, regeling en woninggegevens de keuze bepalen.'],
      areas: ['Werkgebied voor Bulex-service in België', 'Zoek uw gemeente voor lokale woninginformatie en Bulex-service. Deel postcode en toegangsgegevens om beschikbaarheid voor uw adres te bespreken.'],
      about: ['Over Bulex Plombier: verwarming en sanitair', 'Leer hoe Bulex Plombier aanvragen voor verwarming en sanitair behandelt, bestaande toestellen beoordeelt en de omvang van werken bespreekt.'],
      contact: ['Contact voor Bulex-verwarming en sanitair', 'Een vraag over uw Bulex-toestel, waterlek of installatie? Bezorg model, postcode en probleemomschrijving om de juiste volgende stap te bespreken.'],
      booking: ['Vraag een Bulex-technieker aan', 'Vraag herstelling, onderhoud of installatie aan. Deel toestelmodel, foutcode en adres. Het team bespreekt beschikbaarheid, omvang en offerte.'],
      blog: ['Bulex-advies over verwarming en warm water', 'Praktische gidsen over keteldruk, foutcodes F28/F22/F75, radiatoren, warm water en toestelkeuze. Lees wat u kunt melden en wanneer beoordeling nodig is.'],
      faq: ['Vragen over Bulex-service en afspraken', 'Antwoorden over aanvragen, offertes, bereikbaarheid, wettelijk ketelonderhoud, Bulex-modelgegevens en voorbereiding op een bezoek.'],
      credentials: ['Bulex-partnerschap en toesteldocumentatie', 'Informatie over partnerdiensten, toestelidentificatie en het controleren van modeldocumentatie en voorwaarden voor uw Bulex-installatie.'],
      privacy: ['Privacybeleid', 'Lees welke aanvraaggegevens Bulex Plombier verwerkt, waarom ze nodig zijn, wie ze ontvangt en hoe u uw privacyrechten kunt uitoefenen.'],
      cookies: ['Cookiebeleid en voorkeuren', 'Lees welke noodzakelijke opslag deze website gebruikt, hoe lang uw cookiekeuze blijft bewaard en hoe u voorkeuren wijzigt of intrekt.'],
      terms: ['Websitevoorwaarden', 'Voorwaarden voor websitegebruik, aanvragen, productinformatie en externe links. Een formulier is geen betaalde bestelling of bevestigde afspraak.'],
      legal: ['Juridische informatie en bedrijfsidentiteit', 'Informatie over de exploitant van Bulex Plombier, bedrijfsidentificatie, btw-nummer, contact en de verhouding tussen fabrikant en partnerdienst.'],
      consumer: ['Consumenteninformatie en klachten', 'Informatie over offertes, herroeping bij toepasselijke overeenkomsten, dringende herstellingen en de behandeling van consumentenklachten.'],
      accessibility: ['Toegankelijkheid en hulp', 'Lees hoe u de website met toetsenbord en hulpmiddelen gebruikt en hoe u een toegangsprobleem meldt of een andere contactwijze vraagt.'],
    },
    en: {
      reviews: ['Customer feedback on Bulex heating and plumbing', 'Explore our customer feedback section and share your heating, plumbing or boiler service experience. Contact the team with questions about your visit.'],
      home: ['Bulex heating and plumbing services in Belgium', 'Bulex boiler repair, mandatory 2-year maintenance with certificate, installation and plumbing in Belgium. Fault codes F28, F22, F75 and clear pricing.'],
      services: ['Heating and plumbing: repairs and installation', 'Compare boiler repair, certified maintenance, heating, hot water and plumbing installation. Prepare an enquiry with your appliance and address details.'],
      solutions: ['Bulex boilers, heat pumps and water heaters', 'Compare Bulex condensing boilers, GeniaAir heat pumps and hot-water equipment. Learn which connections, controls and property details matter.'],
      areas: ['Bulex service areas in Belgium', 'Find your town for local property information and Bulex service enquiries. Share your postcode and access details to discuss availability.'],
      about: ['About Bulex Plombier: heating and plumbing', 'Learn how Bulex Plombier handles heating and plumbing requests, considers existing equipment and discusses the scope of proposed work.'],
      contact: ['Contact for Bulex heating and plumbing', 'Ask about a Bulex appliance, water leak or installation. Send your model, postcode and problem description so we can discuss the next step.'],
      booking: ['Request a Bulex technician', 'Request a repair, maintenance visit or installation. Share the appliance model, fault code and address to discuss availability, scope and quotation.'],
      blog: ['Bulex heating and hot-water advice', 'Practical guides to boiler pressure, fault codes F28/F22/F75, radiators, hot water and equipment choices. Find useful observations to share with your technician.'],
      faq: ['Bulex service and appointment questions', 'Answers about enquiries, quotations, coverage, legal boiler maintenance certificates, appliance identification and preparing for a visit.'],
      credentials: ['Bulex partnership and appliance documentation', 'Read about partner services, appliance identification and checking the right model documentation and conditions for your Bulex installation.'],
      privacy: ['Privacy policy', 'Learn which enquiry data Bulex Plombier processes, why it is needed, who receives it and how to exercise your data-protection rights.'],
      cookies: ['Cookie policy and preferences', 'See which necessary storage this website uses, how long your cookie choice is retained and how to change preferences or withdraw consent.'],
      terms: ['Website terms of use', 'Terms for website use, service requests, product guidance and external links. A form submission is not a paid order or confirmed appointment.'],
      legal: ['Legal information and business identity', 'Information about the Bulex Plombier website operator, business identification, VAT details and the distinction between manufacturer and service.'],
      consumer: ['Consumer information and complaints', 'Read about quotations, withdrawal where applicable, urgent-repair exceptions and how to raise a complaint about heating or plumbing services.'],
      accessibility: ['Accessibility and assistance', 'Find information about keyboard access, reporting a website barrier and requesting another way to contact our heating and plumbing team.'],
    },
    fr: {
      reviews: ['Avis clients sur nos interventions Bulex', 'Consultez les retours d’expérience de nos clients sur le dépannage, l’entretien et l’installation de chauffage Bulex et plomberie en Belgique.'],
      home: ['Chauffagiste & plombier Bulex en Belgique', 'Dépannage chaudière Bulex, entretien périodique obligatoire avec attestation, installation et plomberie en Belgique. Codes erreur F28, F22, F75 et tarifs clairs.'],
      services: ['Dépannage, entretien chaudière Bulex et plomberie', 'Comparez nos services de réparation Bulex, entretien légal avec attestation, installation chaudière, eau chaude et plomberie sanitaire en Belgique.'],
      solutions: ['Chaudières Bulex, pompes à chaleur et chauffe-eau', 'Comparez les chaudières gaz à condensation Bulex, pompes à chaleur GeniaAir et chauffe-eau. Découvrez les critères techniques pour votre logement.'],
      areas: ['Zones d’intervention plombier chauffagiste Bulex', 'Trouvez votre commune à Bruxelles ou en Belgique pour les informations locales et confirmer la disponibilité d’un technicien Bulex.'],
      about: ['À propos de Bulex Plombier : chauffage et sanitaire', 'Découvrez comment Bulex Plombier traite vos demandes de dépannage, d’entretien et d’installation de chauffage et plomberie en Belgique.'],
      contact: ['Contact plombier chauffagiste Bulex', 'Une panne sur votre chaudière Bulex, une fuite d’eau ou un projet d’installation ? Envoyez votre modèle, code postal et description du problème.'],
      booking: ['Demander un technicien Bulex', 'Demandez un dépannage, un entretien périodique ou un devis d’installation. Indiquez le modèle, le code erreur et votre adresse pour convenir d’un rendez-vous.'],
      blog: ['Conseils chauffage Bulex et codes erreur', 'Guides pratiques sur la pression de chaudière, les codes erreur F28/F22/F75, les radiateurs froids, l’eau chaude et le choix d’équipement.'],
      faq: ['Questions fréquentes sur nos services Bulex', 'Réponses sur les devis, les délais, l’entretien obligatoire tous les 2 ans en Belgique, l’identification du modèle Bulex et la préparation de visite.'],
      credentials: ['Partenariat Bulex et documentation appareils', 'Informations sur les services partenaire Bulex, l’identification des appareils et la consultation de la documentation officielle du fabricant.'],
      privacy: ['Politique de confidentialité', 'Découvrez quelles données Bulex Plombier traite pour votre demande, leur finalité, leurs destinataires et comment exercer vos droits RGPD.'],
      cookies: ['Politique de cookies et préférences', 'Consultez les cookies strictement nécessaires utilisés sur ce site, la durée de conservation de vos choix et comment modifier votre consentement.'],
      terms: ['Conditions d’utilisation du site', 'Conditions d’accès au site, traitement des demandes de devis, informations produits et liens externes. Un formulaire n’est pas une commande ferme.'],
      legal: ['Mentions légales et identité de l’entreprise', 'Informations sur l’exploitant de Bulex Plombier, numéro d’entreprise/TVA, coordonnées de contact et distinction entre fabricant et prestataire.'],
      consumer: ['Informations consommateur et réclamations', 'Informations sur les devis, le droit de rétractation, les dépannages urgents et la procédure de traitement des réclamations en Belgique.'],
      accessibility: ['Accessibilité du site et assistance', 'Découvrez comment naviguer au clavier sur le site, signaler un problème d’accessibilité ou demander un autre moyen de contact.'],
    },
  };
  return entries[locale][key];
}

export function formatSeoTitle(title: string, max = 60): string {
  const clean = title.replace(/\s+/g, ' ').trim();
  const withBrand = `${clean} | Bulex Plombier`;
  if (withBrand.length <= max) return withBrand;
  if (clean.length <= max) return clean;
  const excerpt = clean.slice(0, max - 1);
  return (
    excerpt
      .slice(0, excerpt.lastIndexOf(' ') > max * 0.6 ? excerpt.lastIndexOf(' ') : excerpt.length)
      .replace(/[ ,;:.|\-–—]+$/, '') + '…'
  );
}

export function metaSummary(text: string, max = 160) {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const excerpt = clean.slice(0, max - 1);
  return (
    excerpt
      .slice(0, excerpt.lastIndexOf(' ') > max * 0.6 ? excerpt.lastIndexOf(' ') : excerpt.length)
      .replace(/[ ,;:.]+$/, '') + '…'
  );
}

export const serviceMetaDescriptions: Record<BulexLocale, readonly string[]> = {
  nl: [
    'Stopt uw verwarming of toont uw Bulex-ketel een foutcode? Noteer model en code. Onze technicus stelt de diagnose en bespreekt de herstelling vooraf.',
    'Regelmatig ketelonderhoud helpt slijtage opsporen. Vraag uw wettelijk tweejaarlijks Bulex-onderhoud met attest aan volgens uw installatie.',
    'Een Bulex-ketel vervangen begint bij uw woning. We bekijken uw bestaande installatie, ruimte en warmwaterbehoefte voor een passende oplossing.',
    'Ongelijke warmte, koude radiatoren of een haperende regeling? We beoordelen het volledige verwarmingssysteem en stemmen uw comfort opnieuw af.',
    'Van boilerkeuze tot wisselende watertemperatuur: we bekijken uw gezinsgrootte, verbruik en Bulex-toestel voor betrouwbaar sanitair warm water.',
    'Dringend verwarmings- of sanitair probleem? Bel ons met uw situatie en adres. We bevestigen de beschikbaarheid van een technicus en de volgende stap.',
    'Waterlek of vocht opgemerkt? Meld waar en sinds wanneer het lekt. Foto’s helpen ons de diagnose en herstelling in uw woning goed voor te bereiden.',
    'Van een kraan vervangen tot sanitair plaatsen: we bespreken aansluitingen, ruimte en gebruik voordat we een heldere offerte voorstellen.',
  ],
  en: [
    'Heating stopped or Bulex boiler showing a fault code? Note the model and code. Our technician checks the system and explains the repair upfront.',
    'Regular boiler servicing identifies wear early and supports reliable operation. Book statutory Bulex maintenance matched to your model and setup.',
    'Replacing a boiler starts with your property. We review your existing heating circuit, space and hot-water needs to propose the right Bulex unit.',
    'Uneven warmth, cold radiators or unresponsive controls? We inspect the entire heating system rather than assuming the boiler alone is at fault.',
    'From choosing a water heater to fixing lukewarm taps, we assess household demand and existing connections for reliable Bulex hot water.',
    'Urgent heating or plumbing fault? Call with your location and issue. We confirm technician availability and next steps without unrealistic promises.',
    'Spotted a water leak or damp patch? Share where it appears, when it started and photos if safe so we can prepare diagnosis and repair access.',
    'From tap replacement to bathroom sanitary installation, we check pipework, space and usage before proposing a clear installation quote.',
  ],
  fr: [
    'Chauffage à l’arrêt ou code erreur (F28, F22, F75) ? Notez le modèle Bulex et le code. Diagnostic précis et explication des travaux avant intervention.',
    'En Belgique, l’entretien d’une chaudière gaz Bulex est obligatoire tous les 2 ans par un technicien agréé, avec remise de l’attestation officielle.',
    'Remplacer une chaudière commence par l’analyse de votre logement : circuit existant, évacuation et besoins en eau chaude pour choisir votre Bulex.',
    'Radiateurs froids ou régulation imprécise ? Nous évaluons l’ensemble du circuit de chauffage et la compatibilité des régulations Bulex.',
    'Du choix d’un chauffe-eau Opalia ou boiler électrique au diagnostic d’eau tiède, nos conseils s’adaptent à votre foyer et votre installation.',
    'Panne urgente de chauffage ou fuite d’eau ? Appelez avec votre adresse. Nous confirmons la disponibilité d’un technicien et la marche à suivre.',
    'Fuite d’eau ou trace d’humidité ? Indiquez l’endroit et envoyez des photos si possible pour préparer la détection et la réparation.',
    'Remplacement de robinetterie ou pose sanitaire : nous vérifions les raccordements, l’espace et l’usage avant de vous remettre un devis clair.',
  ],
};

export const blogSeoOverrides: Record<string, Record<BulexLocale, { title?: string; description: string }>> = {
  faults: {
    nl: {
      description: 'Noteer de exacte Bulex-foutcode en het volledige model voor u belt. Lees wat F.28 en F.75 betekenen en wat u zelf veilig controleert.',
    },
    en: {
      description: 'Record the exact Bulex error code and full boiler model before booking. Understand F.28 and F.75 faults and safe homeowner checks.',
    },
    fr: {
      title: 'Codes erreur Bulex F28, F22, F75 : que faire ?',
      description: 'Notez le code exact (F28, F22, F75) et le modèle de votre chaudière Bulex. Découvrez la cause probable et les gestes sûrs avant dépannage.',
    },
  },
  maintenance: {
    nl: {
      description: 'Bereid uw Bulex-ketelonderhoud in Antwerpen en België voor: bewaar attesten, check de installatie en ontdek het juiste interval.',
    },
    en: {
      description: 'Prepare your Bulex boiler service in Antwerp and Belgium: keep prior certificates, record changes and follow statutory intervals.',
    },
    fr: {
      title: 'Entretien chaudière Bulex : règles et préparation',
      description: 'En Belgique, l’entretien d’une chaudière gaz Bulex est obligatoire tous les 2 ans par un technicien agréé avec attestation officielle.',
    },
  },
  hotwater: {
    nl: {
      description: 'Geen warm water in Gent? Test één of alle kranen, herken uw Bulex-ketel, Opalia-geiser of voorraadboiler en bereid de diagnose voor.',
    },
    en: {
      description: 'No hot water in Ghent? Check whether one or all taps are affected and identify your Bulex boiler, Opalia heater or cylinder.',
    },
    fr: {
      title: 'Eau chaude Bulex : ThemaFast, Opalia ou boiler',
      description: 'Chaudière mixte ThemaFast Condens, chauffe-eau Opalia ou ballon séparé : choisissez la solution d’eau chaude adaptée à votre foyer.',
    },
  },
  pressure: {
    nl: {
      description: 'Daalt de waterdruk van uw Bulex-ketel in Anderlecht? Noteer koude en warme drukwaarden en vermijd herhaald bijvullen zonder lekcheck.',
    },
    en: {
      description: 'Bulex boiler pressure dropping in Anderlecht? Record cold and warm readings and find why repeated topping up signals a fault.',
    },
    fr: {
      title: 'Pression chaudière Bulex basse : comment réagir ?',
      description: 'La pression d’une chaudière Bulex à froid se situe entre 1,0 et 1,5 bar. Sachez quand faire l’appoint et quand diagnostiquer une fuite.',
    },
  },
  heatpump: {
    nl: {
      description: 'Overweegt u een Bulex GeniaAir-warmtepomp in Leuven? Bekijk warmteverlies, radiatortemperatuur, warm water en buitenunitruimte.',
    },
    en: {
      title: 'GeniaAir heat pump in Leuven: radiator compatibility',
      description: 'Considering a Bulex GeniaAir heat pump in Leuven? Check heat demand, radiator flow temperatures, hot water and outdoor unit space.',
    },
    fr: {
      title: 'Pompe à chaleur Bulex GeniaAir : votre logement ?',
      description: 'Avant d’installer une pompe à chaleur Bulex GeniaAir, évaluez l’isolation, la température des radiateurs et l’emplacement extérieur.',
    },
  },
  leak: {
    nl: {
      description: 'Waterlek in Brussel? Meld waar het water verschijnt, maak enkel veilig foto’s en geef bij een appartement uw verdieping en kraanpositie door.',
    },
    en: {
      description: 'Water leak in Brussels? Note where water appears, take safe photos and confirm shut-off access in houses or apartments before a visit.',
    },
    fr: {
      title: 'Fuite d’eau urgente en Belgique : bons réflexes',
      description: 'En cas de fuite d’eau, coupez l’arrivée générale en sécurité, protégez les zones électriques et décrivez la source au plombier.',
    },
  },
  f29: {
    nl: {
      description: 'Bulex F.29 in Antwerpen wijst op vlamverlies tijdens werking en mislukte herontsteking. Noteer het model en laat gas en ontsteking testen.',
    },
    en: {
      description: 'Bulex F.29 in Antwerp indicates flame loss during operation and failed re-ignition. Record your model for safe ignition and gas checks.',
    },
    fr: {
      title: 'Code erreur Bulex F29 à Anvers : cause et gestes',
      description: 'Le code Bulex F29 signale une perte de flamme suivie d’un échec de réallumage. Notez les symptômes et demandez un diagnostic sécurisé.',
    },
  },
  replacement: {
    nl: {
      description: 'Bulex ThemaFast vervangen in Brussel? Controleer model, rookgasafvoer, aansluitingen en warmwaterdebiet vóór de bestelling.',
    },
    en: {
      title: 'Replacing a Bulex ThemaFast in Brussels: checklist',
      description: 'Check your existing model, flue route, pipe connections and simultaneous hot-water demand before replacing a Bulex ThemaFast in Brussels.',
    },
    fr: {
      title: 'Remplacer par une Bulex ThemaFast à Bruxelles',
      description: 'Remplacer une chaudière par une Bulex ThemaFast Condens à Bruxelles impose de contrôler le tubage, les condensats et les raccords.',
    },
  },
  radiators: {
    nl: {
      title: 'Koude radiatoren in Gent: oorzaak en aanpak',
      description: 'Radiatoren koud in Gent terwijl warm water werkt? Noteer welke kamers koud blijven voor gerichte controle van lucht, kranen of regeling.',
    },
    en: {
      title: 'Cold radiators in Ghent while hot water works',
      description: 'Cold radiators in Ghent when hot water works? Note which rooms or floors stay cold to check balancing, airlocks, valves or controls.',
    },
    fr: {
      title: 'Radiateurs froids à Gand : purge ou équilibrage',
      description: 'Radiateurs froids en haut, en bas ou dans une pièce à Gand ? Identifiez s’il s’agit d’air à purger, d’équilibrage ou d’un réglage chaudière.',
    },
  },
  controls: {
    nl: {
      description: 'Kies een Bulex MiPro Sense, MiGo Select of MiGo Link op basis van ketelcompatibiliteit en het verwarmingscircuit in uw woning in Leuven.',
    },
    en: {
      description: 'Choose Bulex MiPro Sense, MiGo Select or MiGo Link controls by boiler compatibility and circuit layout in your Leuven home.',
    },
    fr: {
      title: 'Thermostat Bulex MiPro Sense ou MiGo à Louvain',
      description: 'Les régulations Bulex MiPro Sense et MiGo Select offrent un pilotage précis selon la génération de chaudière et vos zones de chauffage.',
    },
  },
  noise: {
    nl: {
      description: 'Luidruchtige Bulex-ketel in Anderlecht? Noteer of het geluid bij opstart, warm water of circulatie optreedt voor een snelle diagnose.',
    },
    en: {
      description: 'Noisy Bulex boiler in Anderlecht? Record whether noises happen on ignition, hot-water draw or circulation before booking a technician.',
    },
    fr: {
      title: 'Bulex bruyante à Anderlecht : que noter ?',
      description: 'Sifflement, claquement ou vibration sur une chaudière Bulex à Anderlecht ? Notez le moment d’apparition pour guider le diagnostic.',
    },
  },
  capacity: {
    nl: {
      title: 'Boiler te klein in Antwerpen? Warm water kiezen',
      description: 'Onvoldoende warm water in Antwerpen? Vergelijk gelijktijdig verbruik, doorstroom en voorraadcapaciteit vóór vervanging.',
    },
    en: {
      title: 'Water heater too small in Antwerp? Check demand',
      description: 'Running out of hot water in Antwerp? Compare simultaneous tap demand, combi flow rate and cylinder storage before replacing.',
    },
    fr: {
      title: 'Eau chaude insuffisante à Anvers : dimensionnement',
      description: 'Débit d’eau chaude trop faible à Anvers ? Comparez vos puisages simultanés avant de dimensionner une chaudière ou un boiler Bulex.',
    },
  },
};
