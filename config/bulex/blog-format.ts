import type { BulexLocale } from './routes';
import type { BlogPost } from './blog';

export const blogCategoryLabels: Record<BulexLocale, Record<string, string>> = {
  en: {
    faults: 'Faults & repairs',
    maintenance: 'Maintenance',
    equipment: 'Models & equipment',
    'hot-water': 'Hot water',
    heating: 'Heating',
    plumbing: 'Plumbing',
  },
  nl: {
    faults: 'Storingen & herstelling',
    maintenance: 'Onderhoud',
    equipment: 'Modellen & toestellen',
    'hot-water': 'Warm water',
    heating: 'Verwarming',
    plumbing: 'Sanitair',
  },
  fr: {
    faults: 'Pannes & codes erreur',
    maintenance: 'Entretien',
    equipment: 'Modèles & équipements',
    'hot-water': 'Eau chaude',
    heating: 'Chauffage',
    plumbing: 'Plomberie',
  },
};

export function blogDate(value: string, locale: BulexLocale) {
  const tag = locale === 'nl' ? 'nl-BE' : locale === 'fr' ? 'fr-BE' : 'en-GB';
  return new Intl.DateTimeFormat(tag, {
    timeZone: 'Europe/Brussels',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(value));
}

export function blogReadTime(post: BlogPost, locale: BulexLocale) {
  const answer = post.answer[locale] || post.answer.en;
  const sectionsText = post.sections.map((s) => s.body[locale] || s.body.en).join(' ');
  return Math.max(2, Math.ceil((answer + ' ' + sectionsText).split(/\s+/).length / 180));
}
