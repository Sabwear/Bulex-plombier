import { NextResponse, type NextRequest } from 'next/server';
import { getAlternateLocalePath } from '../locale-routes';
import { adviceAlternate } from './advice-routes';
import { alternatePath } from './routes';
import { localeCookie } from './language';

const legacyFrCityMap: Record<string, string> = {
  alost: 'aalst',
  anvers: 'antwerpen',
  bruges: 'brugge',
  'bruxelles-ville': 'brussel',
  bruxelles: 'brussel',
  courtrai: 'kortrijk',
  gand: 'gent',
  liege: 'luik',
  louvain: 'leuven',
  malines: 'mechelen',
  mons: 'bergen',
  mouscron: 'moeskroen',
  namur: 'namen',
  ostende: 'oostende',
  roulers: 'roeselare',
  'saint-nicolas': 'sint-niklaas',
  termonde: 'dendermonde',
  tournai: 'doornik',
  ypres: 'ieper',
};

export function bulexMiddleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const configuredSite = process.env.BULEX_SITE_URL?.trim();
  if (configuredSite && /^https?:\/\//i.test(configuredSite)) {
    try {
      const canonical = new URL(configuredSite);
      const canonicalHost = canonical.hostname.toLowerCase();
      const alternateHost = canonicalHost.startsWith('www.') ? canonicalHost.slice(4) : `www.${canonicalHost}`;
      const rawHost = (request.headers.get('x-forwarded-host') || request.headers.get('host') || '')
        .split(',')[0]
        ?.trim()
        .toLowerCase()
        .replace(/:\d+$/, '');
      if (rawHost && rawHost === alternateHost) {
        const target = new URL(path + request.nextUrl.search, canonical.origin);
        return NextResponse.redirect(target, 308);
      }
    } catch {
      // Ignore malformed BULEX_SITE_URL
    }
  }
  if (path === '/sitemap') {
    const headers = new Headers(request.headers);
    headers.set('x-bulex-locale', 'en');
    return NextResponse.next({ request: { headers } });
  }
  if (path === '/llms.txt') {
    const url = request.nextUrl.clone();
    url.pathname = '/bulex-meta';
    return NextResponse.rewrite(url);
  }
  if (path.startsWith('/api/') || path.startsWith('/_next/') || /\.[a-zA-Z0-9]+$/.test(path)) {
    return NextResponse.next();
  }
  if (path.startsWith('/bulex/')) {
    return new NextResponse('Not found', { status: 404 });
  }

  const url = request.nextUrl.clone();
  const parts = path.split('/').filter(Boolean);

  // Legacy /nl/* URLs permanently redirect to unprefixed Dutch canonical URLs.
  if (parts[0] === 'nl') {
    let target = path.replace(/^\/nl(?=\/|$)/, '') || '/';
    target = target
      .replace('vaillant-herstelling-belgie', 'bulex-herstelling-belgie')
      .replace('vaillant-onderhoudscontract', 'bulex-onderhoudscontract');
    if (target === '/brussel') target = '/loodgieter/brussel';
    target = target.replace(/^\/loodgieter-([^/]+)$/, '/loodgieter/$1');
    if (parts[1] === 'blog' && parts[2]) {
      const slug = adviceAlternate(parts[2], 'nl');
      if (slug) target = '/blog/' + slug;
    }
    url.pathname = target;
    url.searchParams.delete('_rsc');
    const response = NextResponse.redirect(url, 308);
    response.cookies.set(localeCookie, 'nl', {
      path: '/',
      maxAge: 15552000,
      sameSite: 'lax',
      secure: request.nextUrl.protocol === 'https:',
    });
    return response;
  }

  // Legacy French Vaillant / old slug URLs permanently redirect to canonical /fr/* Bulex URLs.
  if (parts[0] === 'fr') {
    if (parts[1] === 'blog') {
      const slug = parts[2] ? adviceAlternate(parts[2], 'fr') || parts[2] : undefined;
      url.pathname = slug ? `/fr/conseils/${slug}` : '/fr/conseils';
      url.searchParams.delete('_rsc');
      return NextResponse.redirect(url, 308);
    }
    if (parts[1] === 'brussel' || parts[1] === 'bruxelles') {
      url.pathname = '/fr/plombier/brussel';
      url.searchParams.delete('_rsc');
      return NextResponse.redirect(url, 308);
    }
    if (parts[1] === 'plombier' && parts[2] && legacyFrCityMap[parts[2]]) {
      url.pathname = `/fr/plombier/${legacyFrCityMap[parts[2]]}`;
      url.searchParams.delete('_rsc');
      return NextResponse.redirect(url, 308);
    }
    if (parts[1]?.startsWith('plombier-')) {
      const raw = parts[1].slice('plombier-'.length);
      url.pathname = `/fr/plombier/${legacyFrCityMap[raw] || raw}`;
      url.searchParams.delete('_rsc');
      return NextResponse.redirect(url, 308);
    }
    if (parts[1] === 'services' && parts[2] && /vaillant/i.test(parts[2])) {
      let nlTarget = getAlternateLocalePath(path, 'nl');
      nlTarget = nlTarget
        .replace('vaillant-herstelling-belgie', 'bulex-herstelling-belgie')
        .replace('vaillant-onderhoudscontract', 'bulex-onderhoudscontract');
      url.pathname = alternatePath(nlTarget, 'fr');
      url.searchParams.delete('_rsc');
      return NextResponse.redirect(url, 308);
    }
  }

  // Serve Dutch on `/` (no automatic Accept-Language 307 redirect — Google international SEO best practice),
  // English on `/en/*`, and French on `/fr/*`.
  const locale = parts[0] === 'en' ? 'en' : parts[0] === 'fr' ? 'fr' : 'nl';
  url.pathname =
    locale === 'nl' ? '/bulex/nl' + (path === '/' ? '' : path) : '/bulex' + path;
  const headers = new Headers(request.headers);
  headers.set('x-bulex-locale', locale);
  return NextResponse.rewrite(url, { request: { headers } });
}
