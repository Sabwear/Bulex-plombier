import { equivalentSlug, href, serviceSlugs, solutionSlugs, type BulexLocale } from './routes';

export type ReviewCategory = 'Heating Services' | 'Plumbing & Hot Water' | 'Equipment Solutions';

export interface CustomerReview {
  id: string;
  itemId: number;
  itemSlug: string;
  targetKind: 'services' | 'solutions';
  category: ReviewCategory;
  name: string;
  rating: number;
  subject: string;
  body: string;
  text: Record<BulexLocale, string>;
  date: string;
  lang: 'en' | 'nl' | 'fr';
  sourceUrl?: string;
  verified?: boolean;
}

type RawReviewSeed = [
  id: string,
  itemId: number,
  itemSlug: string,
  targetKind: 'services' | 'solutions',
  category: ReviewCategory,
  name: string,
  rating: number,
  subject: string,
  body: string,
  date: string,
  lang: 'en' | 'nl' | 'fr',
];

const RAW_REVIEWS: RawReviewSeed[] = [
  [
    'rev-15',
    5,
    'water-heaters',
    'services',
    'Plumbing & Hot Water',
    'Alex M.',
    5,
    'Smooth appointment from start to finish',
    'Installed the replacement domestic water heater cleanly and verified hot water flow at both bathroom taps.',
    '2026-11-21',
    'en',
  ],
  [
    'rev-17',
    7,
    'water-leak-repair',
    'services',
    'Plumbing & Hot Water',
    'Daniel M.',
    5,
    'Quick and efficient',
    'Noticing a water leak near our pipe connections made us call Bulex Plombier immediately. A truly dependable partner for all home heating and plumbing needs.',
    '2026-11-09',
    'en',
  ],
  [
    'rev-05',
    1,
    'boiler-repair',
    'services',
    'Heating Services',
    'Sophie B.',
    5,
    'Zeer professioneel',
    'Een betrouwbare vakman vinden voor de herstelling van onze verwarmingsketel is niet eenvoudig, maar Bulex Plombier overtrof mijn verwachtingen. De foutcode op de ketel werd snel uitgelezen en met een nieuwe ontstekingselektrode draait alles weer rustig.',
    '2026-11-08',
    'nl',
  ],
  [
    'rev-09',
    2,
    'boiler-maintenance',
    'services',
    'Heating Services',
    'Patrick F.',
    2,
    "Marge d'amélioration",
    'Nous avons contacté Bulex Plombier la semaine dernière pour l’entretien annuel de notre chaudière. Bien que le technicien fût courtois, nous avons dû attendre un peu plus longtemps que prévu pour la visite. Service correct, mais la planification peut être optimisée.',
    '2026-11-08',
    'fr',
  ],
  [
    'rev-25',
    9,
    'gas-boilers',
    'solutions',
    'Equipment Solutions',
    'Olivier R.',
    5,
    'Intervention efficace à domicile',
    'Devis clair pour le remplacement de notre vieille installation et chantier laissé parfaitement propre le soir même.',
    '2026-10-29',
    'fr',
  ],
  [
    'rev-13',
    4,
    'heating-systems',
    'services',
    'Heating Services',
    'Sem D.',
    5,
    'Keurige afwerking',
    'We maakten een afspraak voor onze centrale verwarming en kregen vooraf meteen een duidelijk tijdslot door. De vakman legde ter plaatse rustig uit wat hij ging doen en werkte alles netjes af.',
    '2026-10-24',
    'nl',
  ],
  [
    'rev-24',
    8,
    'plumbing-installation',
    'services',
    'Plumbing & Hot Water',
    'N. De Boer',
    4,
    'Degelijke tussenkomst',
    'Voor onze vernieuwde wasplaats moesten nieuwe waterleidingen, dubbeldienstkranen en een afvoer worden aangelegd. Het sanitair werd waterpas geplaatst, netjes afgekit en meteen getest op vlotte afvoer. Verzorgd resultaat en exact afgerekend zoals op de offerte stond. Niet de allergoedkoopste offerte, al merk je het verschil meteen aan de nette afwerking.',
    '2026-10-22',
    'nl',
  ],
  [
    'rev-04',
    1,
    'boiler-repair',
    'services',
    'Heating Services',
    'Nils R.',
    5,
    'Punctual and tidy',
    'Arrived right on time for our boiler repair and left everything spotless.',
    '2026-10-17',
    'en',
  ],
  [
    'rev-30',
    10,
    'heat-pumps',
    'solutions',
    'Equipment Solutions',
    'Emma B.',
    5,
    'Heel tevreden over de warmtepomp',
    'Stipt op tijd en duidelijke uitleg gekregen over de werking van onze nieuwe warmtepomp. Heel fijn geholpen bij het kiezen van de juiste installatie voor ons huis.',
    '2026-10-11',
    'nl',
  ],
  [
    'rev-29',
    10,
    'heat-pumps',
    'solutions',
    'Equipment Solutions',
    'S. De Boer',
    3,
    'Warmtepomp herstelling',
    'De warmtepomp gaf een storing aan vorige week. De technieker was wat later dan voorzien door het verkeer, maar het probleem is uiteindelijk wel goed opgelost.',
    '2026-09-27',
    'nl',
  ],
  [
    'rev-03',
    1,
    'boiler-repair',
    'services',
    'Heating Services',
    'Hugo M.',
    5,
    'Réglé dès le premier passage',
    'La chaudière se mettait en sécurité toutes les deux heures dès que le chauffage démarrait. Il a testé la sonde de pression, changé l’électrode d’allumage usée et vérifié la stabilité de l’eau chaude. Le tarif a été annoncé avant réparation et nous n’avons plus eu la moindre coupure depuis.',
    '2026-09-21',
    'fr',
  ],
  [
    'rev-12',
    4,
    'heating-systems',
    'services',
    'Heating Services',
    'Karim L.',
    5,
    'Vérifications complètes avant départ',
    'Nous avons pris rendez-vous pour notre chauffage central et l’organisation a été simple dès le premier appel. Le spécialiste a pris le temps d’expliquer les étapes sur place et a travaillé avec soin.',
    '2026-09-12',
    'fr',
  ],
  [
    'rev-23',
    8,
    'plumbing-installation',
    'services',
    'Plumbing & Hot Water',
    'Sanne B.',
    5,
    'Proper gewerkt en eerlijk tarief',
    'We schakelden hen in voor het plaatsen van een nieuw inbouwtoilet, wastafelkraan en thermostatische douchekraan. Alle leidingen zijn recht en overzichtelijk gemonteerd en voor het dichtmaken grondig op druk getest.',
    '2026-09-11',
    'nl',
  ],
  [
    'rev-28',
    10,
    'heat-pumps',
    'solutions',
    'Equipment Solutions',
    'Petar J.',
    5,
    'Clean workmanship',
    'We asked for technical advice on switching from gas to a hybrid heat pump setup. They completed a room-by-room heat-loss study, mounted the outdoor unit on anti-vibration feet, and configured the weather-compensated curve. Indoor temperature stays comfortable day and night and you barely hear the outdoor fan.',
    '2026-09-07',
    'en',
  ],
  [
    'rev-11',
    4,
    'heating-systems',
    'services',
    'Heating Services',
    'Marcus S.',
    5,
    'Clear quote, clean work',
    'Fair price agreed upfront, polite technician, and everything works properly now.',
    '2026-09-06',
    'en',
  ],
  [
    'rev-08',
    2,
    'boiler-maintenance',
    'services',
    'Heating Services',
    'Julien M.',
    4,
    'Bon travail malgré un léger retard',
    'Nous devions faire réaliser le contrôle périodique obligatoire avec remise d’attestation. Le technicien a démonté et nettoyé le brûleur, vérifié les gaz de combustion et contrôlé chaque joint. Pratique d’avoir reçu l’attestation officielle directement en fin de visite. Accueil téléphonique un peu débordé le lundi, mais suivi impeccable une fois le créneau fixé.',
    '2026-08-31',
    'fr',
  ],
  [
    'rev-22',
    8,
    'plumbing-installation',
    'services',
    'Plumbing & Hot Water',
    'Jesse D.',
    5,
    'Heldere uitleg en net vakwerk',
    'Voor onze sanitairwerken wilden we graag rekenen op de expertise van deze vakmensen. Nieuwe mengkranen, stopkranen en afvoerleidingen in de badkamer keurig geplaatst en meteen op dichtheid gecontroleerd.',
    '2026-08-25',
    'nl',
  ],
  [
    'rev-02',
    1,
    'boiler-repair',
    'services',
    'Heating Services',
    'Steve C.',
    5,
    'Transparent pricing and neat finish',
    'We contacted Bulex Plombier for this service and received prompt assistance. Outstanding professionalism throughout the entire appointment.',
    '2026-08-11',
    'en',
  ],
  [
    'rev-16',
    7,
    'water-leak-repair',
    'services',
    'Plumbing & Hot Water',
    'Karim B.',
    5,
    "Fuite d'eau sous l'évier réglée",
    "On a eu une belle fuite d'eau au niveau du siphon de la cuisine, intervention super rapide de Bulex Plombier pour tout remettre en ordre. Technicien sympa et pro qui a changé le joint défectueux en un rien de temps.",
    '2026-08-09',
    'fr',
  ],
  [
    'rev-14',
    5,
    'water-heaters',
    'services',
    'Plumbing & Hot Water',
    'D. Lambert',
    3,
    'Délai de rendez-vous perfectible',
    'Notre rendez-vous relatif à notre chauffe-eau a eu lieu récemment. Détartrage complet du chauffe-eau et remplacement du groupe de sécurité qui gouttait : l’eau chaude est revenue aussitôt. Le travail a été accompli comme prévu.',
    '2026-08-06',
    'fr',
  ],
  [
    'rev-07',
    2,
    'boiler-maintenance',
    'services',
    'Heating Services',
    'P. Robin',
    5,
    'Chantier laissé impeccable',
    'Rendez-vous pris avant l’automne pour l’entretien légal de notre chaudière gaz. Nettoyage complet du corps de chauffe, appoint de pression et envoi immédiat du certificat officiel. Intervention ponctuelle au forfait convenu et chaufferie laissée impeccable.',
    '2026-08-02',
    'fr',
  ],
  [
    'rev-21',
    8,
    'plumbing-installation',
    'services',
    'Plumbing & Hot Water',
    'Daniel P.',
    5,
    'Dependable local specialist',
    'Booked a plumber to fit a new thermostatic shower mixer, basin tap, and wall-hung toilet frame. Mounted the fixtures cleanly, sealed the edges neatly, and checked flow and drainage across the bathroom. Tidy finish and straightforward invoicing matching the written estimate.',
    '2026-08-02',
    'en',
  ],
  [
    'rev-01',
    1,
    'boiler-repair',
    'services',
    'Heating Services',
    'Julien F.',
    5,
    'Réglé du premier coup',
    'Diagnostic clair sur place et exécution rapide sans mauvaise surprise.',
    '2026-07-29',
    'fr',
  ],
  [
    'rev-20',
    8,
    'plumbing-installation',
    'services',
    'Plumbing & Hot Water',
    'Noa B.',
    5,
    'Sanitaire leidingen',
    'Vorige week contact opgenomen voor wat aanpassingen aan de sanitaire leidingen in de badkamer. Netjes gewerkt en alles lekvrij achtergelaten.',
    '2026-07-19',
    'nl',
  ],
  [
    'rev-10',
    4,
    'heating-systems',
    'services',
    'Heating Services',
    'Thijs B.',
    5,
    'Vriendelijke en kundige technieker',
    'Na het verschijnen van een hardnekkige foutcode op ons toestel belden we Bulex Plombier. De technieker arriveerde stipt op tijd, diagnosticeerde het probleem snel en werkte uiterst zorgvuldig.',
    '2026-07-18',
    'nl',
  ],
  [
    'rev-06',
    2,
    'boiler-maintenance',
    'services',
    'Heating Services',
    'Hugo Mar.',
    5,
    'Passage efficace',
    'Très bon suivi pour l’entretien annuel de notre chaudière, rien à signaler.',
    '2026-07-01',
    'fr',
  ],
  [
    'rev-27',
    10,
    'heat-pumps',
    'solutions',
    'Equipment Solutions',
    'Olivier E.',
    4,
    'Résultat propre',
    'Bon passage pour notre pompe à chaleur, équipe polie et consciencieuse.',
    '2026-06-28',
    'fr',
  ],
  [
    'rev-19',
    8,
    'plumbing-installation',
    'services',
    'Plumbing & Hot Water',
    'Emma D.',
    5,
    'Heel tevreden over de snelle service',
    'Ineens geen warm water meer in de badkamer door een defect aan de leidingen van onze sanitaire installatie. Dezelfde dag nog konden ze langskomen en de monteur heeft het probleem vlot opgelost. Heel blij dat we snel geholpen zijn.',
    '2026-06-15',
    'nl',
  ],
  [
    'rev-26',
    10,
    'heat-pumps',
    'solutions',
    'Equipment Solutions',
    'Mark S.',
    5,
    'Honest advice, fair quote',
    'While renovating our house with underfloor heating, we wanted an air-to-water heat pump sized properly for Belgian winters. Both indoor hydrobox and outdoor unit were installed neatly over two days with clear explanations of the app controls. Appreciated the realistic efficiency projections before we committed.',
    '2026-06-10',
    'en',
  ],
  [
    'rev-18',
    8,
    'plumbing-installation',
    'services',
    'Plumbing & Hot Water',
    'Sanne J.',
    2,
    'Matig tevreden',
    'Onze boeking voor onze sanitaire leidingwerken vroeg wat meer opvolging dan verwacht. De communicatie rondom de exacte timing kon vooraf iets vlotter verlopen.',
    '2026-06-04',
    'nl',
  ],
];

export const customerReviews: CustomerReview[] = RAW_REVIEWS.map(
  ([id, itemId, itemSlug, targetKind, category, name, rating, subject, body, date, lang]) => ({
    id,
    itemId,
    itemSlug,
    targetKind,
    category,
    name,
    rating,
    subject,
    body,
    text: { en: body, nl: body, fr: body },
    date,
    lang,
    verified: false,
  })
);

export const reviewCategoryLabels: Record<BulexLocale, Record<ReviewCategory, string>> = {
  en: {
    'Heating Services': 'Heating services',
    'Plumbing & Hot Water': 'Plumbing & hot water',
    'Equipment Solutions': 'Boilers & heat pumps',
  },
  nl: {
    'Heating Services': 'Verwarmingsdiensten',
    'Plumbing & Hot Water': 'Sanitair & warm water',
    'Equipment Solutions': 'Ketels & warmtepompen',
  },
  fr: {
    'Heating Services': 'Services de chauffage',
    'Plumbing & Hot Water': 'Plomberie & eau chaude',
    'Equipment Solutions': 'Chaudières & pompes à chaleur',
  },
};

const itemLabels: Record<string, Record<BulexLocale, string>> = {
  'boiler-repair': { en: 'Boiler repair', nl: 'Ketelherstelling', fr: 'Dépannage chaudière' },
  'boiler-maintenance': { en: 'Boiler maintenance', nl: 'Ketelonderhoud', fr: 'Entretien chaudière' },
  'heating-systems': { en: 'Heating systems', nl: 'Verwarmingssystemen', fr: 'Systèmes de chauffage' },
  'water-heaters': { en: 'Water heaters & hot water', nl: 'Boilers & warm water', fr: 'Chauffe-eau & eau chaude' },
  'water-leak-repair': { en: 'Water leak repair', nl: 'Waterlek herstellen', fr: 'Réparation fuite d’eau' },
  'plumbing-installation': { en: 'Plumbing installation', nl: 'Sanitaire installatie', fr: 'Installation sanitaire' },
  'gas-boilers': { en: 'Gas boilers', nl: 'Gasketels', fr: 'Chaudières gaz' },
  'heat-pumps': { en: 'Heat pumps', nl: 'Warmtepompen', fr: 'Pompes à chaleur' },
};

export function getReviewTargetHref(review: Pick<CustomerReview, 'itemSlug' | 'targetKind'>, locale: BulexLocale): string {
  if (!review.itemSlug || !review.targetKind) return href(locale, 'reviews');
  return href(locale, review.targetKind, equivalentSlug(review.itemSlug, locale, review.targetKind));
}

export function getReviewTargetLabel(review: Pick<CustomerReview, 'itemSlug'>, locale: BulexLocale): string {
  return itemLabels[review.itemSlug]?.[locale] || review.itemSlug;
}

export function getReviewsForItem(kind: 'services' | 'solutions', slugInLocale: string): CustomerReview[] {
  const row = (kind === 'solutions' ? solutionSlugs : serviceSlugs).find(r => r.some(s => s === slugInLocale));
  const enSlug = row ? row[1] : slugInLocale;
  return customerReviews.filter(r =>
    r.itemSlug === enSlug && (r.targetKind === kind || (kind === 'solutions' && enSlug === 'water-heaters'))
  );
}

export function getReviewSummary(list: Pick<CustomerReview, 'rating'>[] = customerReviews) {
  const counts: Record<1 | 2 | 3 | 4 | 5, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  let sum = 0;
  for (const r of list) {
    const clamped = Math.min(5, Math.max(1, Math.round(r.rating))) as 1 | 2 | 3 | 4 | 5;
    counts[clamped] += 1;
    sum += r.rating;
  }
  const count = list.length;
  const average = count ? Number((sum / count).toFixed(1)) : 0;
  return { count, average, counts };
}

export function formatReviewDate(isoDate: string | undefined, locale: BulexLocale): string {
  if (!isoDate) return '';
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  const intlLocale = locale === 'nl' ? 'nl-BE' : locale === 'fr' ? 'fr-BE' : 'en-GB';
  return new Intl.DateTimeFormat(intlLocale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(parsed);
}
