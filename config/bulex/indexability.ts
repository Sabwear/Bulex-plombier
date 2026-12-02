import geoEn from '@/config/bulex/geo-en.json';
import { getCityBySlug } from '@/data/city-data';

const profiledAreaKeys = new Set(Object.keys(geoEn));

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
