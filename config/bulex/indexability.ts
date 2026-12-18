import geoEn from '@/config/bulex/geo-en.json';
import type { PageKey } from '@/config/bulex/routes';
import { getCityBySlug } from '@/data/city-data';

const profiledAreaKeys = new Set(Object.keys(geoEn));

const nonIndexablePageKeys = new Set<PageKey>([
  'privacy',
  'cookies',
  'consumer',
  'accessibility',
  'terms',
  'legal',
]);

/**
 * Utility and legal policy pages (~130-245 words of boilerplate) stay live with `noindex, follow`
 * and are excluded from `sitemap.xml` so Googlebot focuses crawl budget on commercial and guide pages.
 */
export function isIndexablePageKey(key: PageKey): boolean {
  return !nonIndexablePageKeys.has(key);
}

/**
 * Only index service-area pages backed by unique local property profiles (the 19 Brussels communes).
 * Unprofiled cities remain accessible to visitors with `noindex, follow` and are excluded from sitemap.xml
 * to prevent thin-content / Scaled Content Abuse dilution.
 */
export function isIndexableArea(slug: string): boolean {
  if (!getCityBySlug('nl', slug)) return false;
  const key = slug === 'brussel' ? 'bruxelles-ville' : slug;
  return profiledAreaKeys.has(key);
}

/**
 * Only index advice articles backed by a full published guide (`blogPost`).
 * Short legacy advice stubs (~25-35 words) stay accessible to visitors with `noindex, follow`
 * and are excluded from sitemap.xml to prevent thin-content / Discovered-not-indexed dilution.
 */
export function isIndexableAdvice(article: { blogPost?: unknown }): boolean {
  return Boolean(article.blogPost);
}
