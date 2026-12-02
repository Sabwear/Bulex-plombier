import type { BulexLocale } from './routes';

export const BULEX_MAPS_URL = 'https://maps.app.goo.gl/yxASuzZAjbo9xV3u7';

export const BULEX_POSTAL_ADDRESS = {
  streetAddress: 'Chaussée de Charleroi 112',
  postalCode: '5000',
  addressLocality: 'Namur',
  addressCountry: 'BE',
} as const;

export const BULEX_GEO = {
  latitude: 50.4614761,
  longitude: 4.8394235,
} as const;

export function getBusinessAddress(locale: BulexLocale): string {
  const configured = process.env.BULEX_COMPANY_ADDRESS?.trim();
  if (configured) return configured;
  const country = locale === 'nl' ? 'België' : locale === 'fr' ? 'Belgique' : 'Belgium';
  return `${BULEX_POSTAL_ADDRESS.streetAddress}, ${BULEX_POSTAL_ADDRESS.postalCode} ${BULEX_POSTAL_ADDRESS.addressLocality}, ${country}`;
}
