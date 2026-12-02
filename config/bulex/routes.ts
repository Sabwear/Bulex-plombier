import { adviceAlternate } from './advice-routes';

export type BulexLocale = 'nl' | 'en' | 'fr';
export const BULEX_LOCALES: readonly BulexLocale[] = ['nl', 'en', 'fr'] as const;

const localeIndex = (locale: BulexLocale) => (locale === 'nl' ? 0 : locale === 'en' ? 1 : 2);

export const pageSegments = {
  home: ['', '', ''],
  services: ['diensten', 'services', 'services'],
  solutions: ['oplossingen', 'solutions', 'solutions'],
  areas: ['loodgieter', 'service-areas', 'plombier'],
  about: ['over-ons', 'about', 'a-propos'],
  contact: ['contact', 'contact', 'contact'],
  booking: ['demande-offerte', 'book-a-technician', 'demande-devis'],
  blog: ['blog', 'advice', 'conseils'],
  faq: ['faq', 'faq', 'faq'],
  reviews: ['klantervaringen', 'reviews', 'avis-clients'],
  credentials: ['certificeringen', 'credentials', 'certifications'],
  privacy: ['privacy', 'privacy', 'confidentialite'],
  cookies: ['cookies', 'cookies', 'cookies'],
  consumer: ['consumenteninfo', 'consumer-information', 'informations-consommateur'],
  accessibility: ['toegankelijkheid', 'accessibility', 'accessibilite'],
  terms: ['gebruiksvoorwaarden', 'terms', 'conditions-utilisation'],
  legal: ['juridische-vermelding', 'legal', 'mentions-legales'],
} as const;

export type PageKey = keyof typeof pageSegments;

export function href(locale: BulexLocale, key: PageKey, slug?: string) {
  const prefix = locale === 'nl' ? '' : `/${locale}`;
  const seg = pageSegments[key][localeIndex(locale)];
  return `${prefix}${seg ? '/' + seg : ''}${slug ? '/' + slug : ''}` || '/';
}

export function pageKey(locale: BulexLocale, segment = ''): PageKey | undefined {
  const idx = localeIndex(locale);
  return (Object.keys(pageSegments) as PageKey[]).find((k) => pageSegments[k][idx] === segment);
}

export const serviceSlugs = [
  ['bulex-herstelling-belgie', 'boiler-repair', 'reparation-bulex-belgique'],
  ['bulex-onderhoudscontract', 'boiler-maintenance', 'entretien-chaudiere-bulex'],
  ['boiler-vervangen-belgie', 'boiler-installation', 'installation-chaudiere-bulex'],
  ['nieuwe-verwarming-belgie', 'heating-systems', 'systemes-chauffage-belgique'],
  ['warm-water', 'water-heaters', 'chauffe-eau-boiler'],
  ['spoeddienst', 'emergency-service', 'depannage-urgence'],
  ['waterlek-herstellen-belgie', 'water-leak-repair', 'reparation-fuite-eau'],
  ['sanitair-installatie-belgie', 'plumbing-installation', 'installation-sanitaire'],
] as const;

export const solutionSlugs = [
  ['gasketels', 'gas-boilers', 'chaudieres-gaz'],
  ['warmtepompen', 'heat-pumps', 'pompes-a-chaleur'],
  ['boilers', 'water-heaters', 'chauffe-eau'],
] as const;

export function equivalentSlug(slug: string, locale: BulexLocale, key?: PageKey) {
  const rows =
    key === 'solutions'
      ? solutionSlugs
      : key === 'services'
        ? serviceSlugs
        : [...serviceSlugs, ...solutionSlugs];
  const row = rows.find((r) => r.some((s) => s === slug));
  return row ? row[localeIndex(locale)] : slug;
}

export function alternatePath(path: string, locale: BulexLocale) {
  const { locale: from, segments } = parsePublicPath(path);
  const key = pageKey(from, segments[0]);
  return key
    ? href(
        locale,
        key,
        segments[1]
          ? key === 'blog'
            ? adviceAlternate(segments[1], locale)
            : equivalentSlug(segments[1], locale, key)
          : undefined,
      )
    : href(locale, 'home');
}

export function parsePublicPath(path: string): { locale: BulexLocale; segments: string[] } {
  const parts = path.split(/[?#]/, 1)[0].split('/').filter(Boolean);
  const locale: BulexLocale = parts[0] === 'en' ? 'en' : parts[0] === 'fr' ? 'fr' : 'nl';
  if (parts[0] === 'nl' || parts[0] === 'en' || parts[0] === 'fr') parts.shift();
  return { locale, segments: parts };
}

const cityDisplayNames: Record<string, Partial<Record<BulexLocale, string>>> = {
  brussel: { nl: 'Brussel', en: 'Brussels', fr: 'Bruxelles' },
  antwerpen: { nl: 'Antwerpen', en: 'Antwerp', fr: 'Anvers' },
  gent: { nl: 'Gent', en: 'Ghent', fr: 'Gand' },
  brugge: { nl: 'Brugge', en: 'Bruges', fr: 'Bruges' },
  leuven: { nl: 'Leuven', en: 'Leuven', fr: 'Louvain' },
  mechelen: { nl: 'Mechelen', en: 'Mechelen', fr: 'Malines' },
  aalst: { nl: 'Aalst', en: 'Aalst', fr: 'Alost' },
  kortrijk: { nl: 'Kortrijk', en: 'Kortrijk', fr: 'Courtrai' },
  oostende: { nl: 'Oostende', en: 'Ostend', fr: 'Ostende' },
  roeselare: { nl: 'Roeselare', en: 'Roeselare', fr: 'Roulers' },
  'sint-niklaas': { nl: 'Sint-Niklaas', en: 'Sint-Niklaas', fr: 'Saint-Nicolas' },
  dendermonde: { nl: 'Dendermonde', en: 'Dendermonde', fr: 'Termonde' },
  ieper: { nl: 'Ieper', en: 'Ypres', fr: 'Ypres' },
  luik: { nl: 'Luik', en: 'Liège', fr: 'Liège' },
  namen: { nl: 'Namen', en: 'Namur', fr: 'Namur' },
  bergen: { nl: 'Bergen', en: 'Mons', fr: 'Mons' },
  doornik: { nl: 'Doornik', en: 'Tournai', fr: 'Tournai' },
  moeskroen: { nl: 'Moeskroen', en: 'Mouscron', fr: 'Mouscron' },
  auderghem: { nl: 'Oudergem', en: 'Auderghem', fr: 'Auderghem' },
  'berchem-sainte-agathe': { nl: 'Sint-Agatha-Berchem', en: 'Berchem-Sainte-Agathe', fr: 'Berchem-Sainte-Agathe' },
  forest: { nl: 'Vorst', en: 'Forest', fr: 'Forest' },
  ixelles: { nl: 'Elsene', en: 'Ixelles', fr: 'Ixelles' },
  molenbeek: { nl: 'Sint-Jans-Molenbeek', en: 'Molenbeek-Saint-Jean', fr: 'Molenbeek-Saint-Jean' },
  'saint-gilles': { nl: 'Sint-Gillis', en: 'Saint-Gilles', fr: 'Saint-Gilles' },
  'saint-josse-ten-noode': { nl: 'Sint-Joost-ten-Node', en: 'Saint-Josse-ten-Noode', fr: 'Saint-Josse-ten-Noode' },
  schaerbeek: { nl: 'Schaarbeek', en: 'Schaerbeek', fr: 'Schaerbeek' },
  uccle: { nl: 'Ukkel', en: 'Uccle', fr: 'Uccle' },
  'watermael-boitsfort': { nl: 'Watermaal-Bosvoorde', en: 'Watermael-Boitsfort', fr: 'Watermael-Boitsfort' },
  'woluwe-saint-lambert': { nl: 'Sint-Lambrechts-Woluwe', en: 'Woluwe-Saint-Lambert', fr: 'Woluwe-Saint-Lambert' },
  'woluwe-saint-pierre': { nl: 'Sint-Pieters-Woluwe', en: 'Woluwe-Saint-Pierre', fr: 'Woluwe-Saint-Pierre' },
};

export function localizedCityName(slug: string, fallback: string, locale: BulexLocale): string {
  return cityDisplayNames[slug]?.[locale] || fallback;
}
