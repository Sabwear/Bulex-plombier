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
