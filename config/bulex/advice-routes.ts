import rows from './advice-slugs.json';
import type { BulexLocale } from './routes';

// Slugs only: client navigation must not bundle unpublished article bodies.
export function adviceAlternate(slug: string, locale: BulexLocale) {
  const row = rows.find((r) => r.includes(slug));
  if (!row) return undefined;
  return row[locale === 'nl' ? 1 : locale === 'en' ? 2 : 3];
}
