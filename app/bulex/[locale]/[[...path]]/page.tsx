import EmailLink from '@/components/bulex/EmailLink';
import { BULEX_GEO, BULEX_MAPS_URL, BULEX_POSTAL_ADDRESS, getBusinessAddress } from '@/config/bulex/address';
import ReviewsHub, { ItemReviewsSection } from '@/components/bulex/ReviewsHub';
import { getReviewsForItem } from '@/config/bulex/reviews';
import { isIndexableAdvice, isIndexableArea, isIndexablePageKey } from '@/config/bulex/indexability';
import geoEn from '@/config/bulex/geo-en.json';
import { getPublicPhoneE164Digits, getPublicPhoneDisplay, getPublicPhoneTelHref, getWhatsAppE164Digits } from '@/config/public-phone';
import { getBulexOrigin } from '@/config/bulex/request-origin';
import { googleBusinessProfileUrl } from '@/config/bulex/google-business';
import { blogSeoOverrides, formatSeoTitle, mainMeta, metaSummary, serviceMetaDescriptions } from '@/config/bulex/seo';
import BlogIndex from '@/components/bulex/BlogIndex';
import BlogArticle from '@/components/bulex/BlogArticle';
import { getPublishedBlogPosts, getScheduledBlogPosts } from '@/config/bulex/blog';
import MobileCallBar from '@/components/bulex/MobileCallBar';
import WhatsAppWidget from '@/components/WhatsAppWidget';
import Editorial from '@/components/bulex/Editorial';
import CookieConsent from '@/components/bulex/CookieConsent';
import { LocalDetails, ProductDetails, FaultDetails } from '@/components/bulex/ContentDetails';
import type { Metadata } from 'next';
import Link from '@/components/bulex/BulexLink';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ChevronRight, Phone, MapPin } from 'lucide-react';
import Header from '@/components/bulex/Header';
import Home from '@/components/bulex/Home';
import { CTA, Footer, Services, Solutions, Partner, FAQ, Process, Actions, Checklist } from '@/components/bulex/Shared';
import EnquiryForm from '@/components/bulex/EnquiryForm';
import AreaList from '@/components/bulex/AreaList';
import Legal from '@/components/bulex/Legal';
import { copy, getServices, getSolutions } from '@/config/bulex/content';
import { getAdvice, adviceAlternate } from '@/config/bulex/advice';
import { href, pageKey, equivalentSlug, localizedCityName, type BulexLocale, type PageKey } from '@/config/bulex/routes';
import { bulexIndexable, isBulex } from '@/config/bulex/brand';
import { getCities, getCityBySlug } from '@/data/city-data';
import { loadMarkdownReviews } from '@/lib/bulex-reviews';
import { HtmlLang } from '@/components/HtmlLang';
import '@/components/bulex/bulex.css';

export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ locale: string; path?: string[] }> };

function normalizeLocale(raw: string): BulexLocale | null {
  if (raw === 'nl' || raw === 'en' || raw === 'fr') return raw;
  return null;
}

function resolve(locale: BulexLocale, path: string[] = []) {
  const key = pageKey(locale, path[0]);
  if (!key || path.length > 2) return null;
  const slug = path[1];
  if (slug && !['services', 'solutions', 'areas', 'blog'].includes(key)) return null;
  const record = slug
    ? key === 'services'
      ? getServices(locale).find((s) => s.slug === slug)
      : key === 'solutions'
        ? getSolutions(locale).find((s) => s.slug === slug)
        : key === 'areas'
          ? getCityBySlug('nl', slug)
          : getAdvice(locale).find((a) => a.slug === slug)
    : undefined;
  if (slug && !record) return null;
  return { key, slug, record };
}

function titleFor(locale: BulexLocale, key: PageKey, slug?: string) {
  const t = copy[locale];
  if (slug) {
    if (key === 'services') return getServices(locale).find((s) => s.slug === slug)!.title;
    if (key === 'solutions') return getSolutions(locale).find((s) => s.slug === slug)!.title;
    if (key === 'blog') return getAdvice(locale).find((a) => a.slug === slug)!.title;
    if (key === 'areas') {
      const city = getCityBySlug('nl', slug)!;
      const cityName = localizedCityName(city.slug, city.name, locale);
      if (locale === 'nl') return `Verwarming & loodgieterij in ${cityName}`;
      if (locale === 'fr') return `Chauffagiste & plombier Bulex à ${cityName}`;
      return `Heating & plumbing in ${cityName}`;
    }
  }
  return {
    home: t.heroSub,
    services: t.nav[1],
    solutions: t.nav[2],
    areas: t.areasTitle,
    about: t.about,
    contact: t.contactTitle,
    booking: t.book,
    blog: t.advice,
    faq: t.faq,
    credentials: t.partner,
    reviews: locale === 'nl' ? 'Klantervaringen' : locale === 'fr' ? 'Avis clients' : 'Customer reviews',
    privacy: t.privacy,
    terms: t.terms,
    cookies: t.cookies,
    legal: t.legal,
    consumer: locale === 'nl' ? 'Consumenteninformatie' : locale === 'fr' ? 'Informations consommateur' : 'Consumer information',
    accessibility: locale === 'nl' ? 'Toegankelijkheid' : locale === 'fr' ? 'Accessibilité' : 'Accessibility',
  }[key];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const bulexOrigin = await getBulexOrigin();
  const { locale: raw, path = [] } = await params;
  const locale = normalizeLocale(raw) || 'nl';
  const r = resolve(locale, path);
  if (!r) return { title: '404 | Bulex Plombier', robots: { index: false, follow: false } };

  const matchedArticle = r.key === 'blog' && r.slug ? getAdvice(locale).find((a) => a.slug === r.slug) : undefined;
  const blogSeo = matchedArticle?.blogPost ? blogSeoOverrides[matchedArticle.blogPost.id]?.[locale] : undefined;
  const rawTitle =
    r.key === 'solutions' && r.slug === 'boilers' && locale === 'nl'
      ? 'Bulex-boilers en warm water'
      : blogSeo?.title
        ? blogSeo.title
        : r.slug
          ? titleFor(locale, r.key, r.slug)
          : mainMeta(locale, r.key)[0];
  const seoTitle = formatSeoTitle(rawTitle);
  let description: string;
  if (r.key === 'areas' && r.slug) {
    const city = getCityBySlug('nl', r.slug)!;
    const cityName = localizedCityName(city.slug, city.name, locale);
    description =
      locale === 'en'
        ? `Heating, plumbing, installation and Bulex repairs in ${cityName}. Local property information and appointments subject to availability.`
        : locale === 'fr'
          ? `Chauffagiste, plombier, entretien et dépannage chaudière Bulex à ${cityName}. Informations locales et prise de rendez-vous selon disponibilité.`
          : `Verwarming, sanitair, installatie en Bulex-herstellingen in ${cityName}. Lokale woninginformatie en afspraken volgens beschikbaarheid.`;
  } else if (r.key === 'services' && r.slug) {
    const svc = getServices(locale).find((s) => s.slug === r.slug)!;
    description = serviceMetaDescriptions[locale][svc.index] ?? metaSummary(svc.short);
  } else if (r.key === 'solutions' && r.slug) {
    description = metaSummary(getSolutions(locale).find((s) => s.slug === r.slug)!.body.join(' '));
  } else if (r.key === 'blog' && r.slug) {
    description = blogSeo?.description ?? metaSummary(matchedArticle!.body);
  } else {
    description = mainMeta(locale, r.key)[1];
  }

  const alt = (l: BulexLocale) =>
    href(l, r.key, r.slug ? (r.key === 'blog' ? adviceAlternate(r.slug, l) : equivalentSlug(r.slug, l, r.key)) : undefined);
  const article = r.key === 'blog' && r.slug ? getAdvice(locale).find((a) => a.slug === r.slug) : undefined;
  const isIndexableRoute =
    isIndexablePageKey(r.key) &&
    (r.key !== 'areas' || !r.slug || isIndexableArea(r.slug)) &&
    (r.key !== 'blog' || !r.slug || isIndexableAdvice({ blogPost: article?.blogPost }));
  const isIndexable = bulexIndexable && isIndexableRoute;
  const image = article ? `/bulex/${article.image}.webp` : '/bulex/hero.webp';
  const ogLocale = locale === 'nl' ? 'nl_BE' : locale === 'fr' ? 'fr_BE' : 'en_BE';
  const ogAlternates = (['nl_BE', 'en_BE', 'fr_BE'] as const).filter((l) => l !== ogLocale);

  return {
    metadataBase: new URL(bulexOrigin),
    title: seoTitle,
    description,
    alternates: {
      canonical: href(locale, r.key, r.slug),
      ...(isIndexableRoute
        ? {
            languages: {
              'nl-BE': alt('nl'),
              'en-BE': alt('en'),
              'fr-BE': alt('fr'),
              'x-default': alt('nl'),
            },
          }
        : {}),
    },
    robots: {
      index: isIndexable,
      follow: true,
    },
    openGraph: {
      type: article ? 'article' : 'website',
      ...(article?.blogPost
        ? {
            publishedTime: article.blogPost.publishAt,
            modifiedTime: article.blogPost.id === 'noise' ? '2026-12-23T00:00:00+01:00' : article.blogPost.publishAt,
          }
        : {}),
      title: seoTitle,
      description,
      url: href(locale, r.key, r.slug),
      siteName: 'Bulex Plombier',
      locale: ogLocale,
      alternateLocale: ogAlternates,
      images: [{ url: image, ...(!article ? { width: 1500, height: 844 } : {}), alt: article?.title || copy[locale].partner }],
    },
    twitter: {
      card: 'summary_large_image',
      title: seoTitle,
      description,
      images: [image],
    },
  };
}

export default async function Page({ params }: Props) {
  const bulexOrigin = await getBulexOrigin();
  const { locale: raw, path = [] } = await params;
  const locale = normalizeLocale(raw);
  if (!isBulex || !locale) notFound();

  const r = resolve(locale, path);
  if (!r) notFound();
  const { key, slug } = r;
  const t = copy[locale];
  const title = slug ? titleFor(locale, key, slug) : mainMeta(locale, key)[0];
  const isContact = key === 'contact' || key === 'booking';
  const service = key === 'services' && slug ? getServices(locale).find((s) => s.slug === slug) : undefined;
  const solution = key === 'solutions' && slug ? getSolutions(locale).find((s) => s.slug === slug) : undefined;
  const city = key === 'areas' && slug ? getCityBySlug('nl', slug) : undefined;
  const cityName = city ? localizedCityName(city.slug, city.name, locale) : '';
  const article = key === 'blog' && slug ? getAdvice(locale).find((a) => a.slug === slug) : undefined;
  const mdReviews = key === 'home' || key === 'reviews' ? loadMarkdownReviews() : [];
  const itemReviews = service
    ? getReviewsForItem('services', service.slug)
    : solution
      ? getReviewsForItem('solutions', solution.slug)
      : [];
  const cityIntro = city
    ? locale === 'en'
      ? (geoEn as Record<string, { profile?: string }>)[city.slug === 'brussel' ? 'bruxelles-ville' : city.slug]?.profile ||
        `Heating and plumbing assistance in ${cityName}.`
      : locale === 'fr'
        ? getCityBySlug('fr', city.slug === 'brussel' ? 'bruxelles-ville' : city.slug)?.building_profile ||
          `Chauffage et plomberie Bulex à ${cityName}.`
        : city.building_profile || `Verwarming en loodgieterij in ${cityName}.`
    : '';
  const intro =
    service?.short ||
    solution?.short ||
    (city
      ? `${cityName}${city.postal_code ? ` (${city.postal_code})` : ''} — ${cityIntro}`
      : isContact
        ? t.contactText
        : key === 'areas'
          ? t.areasText
          : key === 'solutions'
            ? t.solutionsText
            : key === 'services'
              ? t.helpText
              : !slug
                ? mainMeta(locale, key)[1]
                : '');

  const language = locale === 'nl' ? 'nl-BE' : locale === 'fr' ? 'fr-BE' : 'en-BE';
  const businessId = `${bulexOrigin}/#organization`;
  const phone = getPublicPhoneE164Digits();
  const vatNumber = (process.env.BULEX_VAT_NUMBER || process.env.BULEX_COMPANY_NUMBER || '').trim();
  const companyAddress = (process.env.BULEX_COMPANY_ADDRESS || '').trim();
  const validVat = vatNumber && !/xxx|placeholder|pending/i.test(vatNumber) ? vatNumber : '';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['LocalBusiness', 'Plumber', 'HVACBusiness'],
        '@id': businessId,
        name: process.env.BULEX_COMPANY_NAME?.trim() || 'Bulex Plombier',
        url: bulexOrigin + '/',
        sameAs: [googleBusinessProfileUrl],
        logo: bulexOrigin + '/bulex/logo.png',
        image: bulexOrigin + '/bulex/hero.webp',
        address: companyAddress || { '@type': 'PostalAddress', ...BULEX_POSTAL_ADDRESS },
        geo: { '@type': 'GeoCoordinates', ...BULEX_GEO },
        hasMap: BULEX_MAPS_URL,
        areaServed: ['Belgium', 'Brussels', 'Flanders', 'Wallonia'],
        knowsLanguage: ['Dutch', 'French', 'English'],
        ...(phone ? { telephone: '+' + phone } : {}),
        ...(process.env.NEXT_PUBLIC_SUPPORT_EMAIL ? { email: process.env.NEXT_PUBLIC_SUPPORT_EMAIL } : {}),
        ...(validVat ? { vatID: validVat } : {}),
      },
      {
        '@type': 'WebSite',
        '@id': `${bulexOrigin}/#website`,
        name: 'Bulex Plombier',
        url: bulexOrigin + '/',
        inLanguage: language,
        publisher: { '@id': businessId },
      },
      ...(key !== 'home'
        ? [
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: locale === 'fr' ? 'Accueil' : 'Home',
                  item: bulexOrigin + href(locale, 'home'),
                },
                ...(slug
                  ? [
                      {
                        '@type': 'ListItem',
                        position: 2,
                        name: titleFor(locale, key),
                        item: bulexOrigin + href(locale, key),
                      },
                    ]
                  : []),
                {
                  '@type': 'ListItem',
                  position: slug ? 3 : 2,
                  name: title,
                  item: bulexOrigin + href(locale, key, slug),
                },
              ],
            },
          ]
        : []),
      ...(article?.blogPost
        ? [
            {
              '@type': 'BlogPosting',
              headline: article.title,
              description: article.body,
              datePublished: article.blogPost.publishAt,
              dateModified: article.blogPost.id === 'noise' ? '2026-12-23T00:00:00+01:00' : article.blogPost.publishAt,
              inLanguage: language,
              image: bulexOrigin + '/bulex/' + article.image + '.webp',
              author: { '@id': businessId },
              publisher: { '@id': businessId },
              mainEntityOfPage: bulexOrigin + href(locale, 'blog', slug),
            },
          ]
        : []),
      ...(service || solution
        ? [
            {
              '@type': 'Service',
              name: title,
              description: intro,
              url: bulexOrigin + href(locale, key, slug),
              provider: { '@id': businessId },
              areaServed: 'Belgium',
              inLanguage: language,
            },
          ]
        : []),
      ...(city && isIndexableArea(city.slug)
        ? [
            {
              '@type': 'Service',
              name: title,
              description: intro,
              url: bulexOrigin + href(locale, 'areas', city.slug),
              provider: { '@id': businessId },
              areaServed: { '@type': 'City', name: cityName },
              inLanguage: language,
            },
          ]
        : []),
      ...(!slug && ['services', 'solutions', 'areas', 'blog'].includes(key)
        ? [
            {
              '@type': 'CollectionPage',
              name: title,
              description: intro,
              url: bulexOrigin + href(locale, key),
              inLanguage: language,
              about: { '@id': businessId },
            },
          ]
        : []),
      ...(!slug && (key === 'about' || key === 'contact' || key === 'booking')
        ? [
            {
              '@type': key === 'about' ? 'AboutPage' : 'ContactPage',
              name: title,
              description: intro,
              url: bulexOrigin + href(locale, key),
              inLanguage: language,
              about: { '@id': businessId },
            },
          ]
        : []),
      ...(!slug && (key === 'faq' || key === 'credentials' || key === 'reviews')
        ? [
            {
              '@type': 'WebPage',
              name: title,
              description: intro,
              url: bulexOrigin + href(locale, key),
              inLanguage: language,
              isPartOf: { '@id': `${bulexOrigin}/#website` },
              about: { '@id': businessId },
            },
          ]
        : []),
    ],
  };

  return (
    <div className="bulex-site">
      <HtmlLang lang={locale} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <Header locale={locale} />
      <main id="main-content">
        {key === 'home' ? (
          <Home locale={locale} initialReviews={mdReviews} />
        ) : (
          <>
            <section className="bx-page-hero">
              <div className="bx-container">
                <div className="bx-breadcrumb">
                  <Link href={href(locale, 'home')}>{locale === 'fr' ? 'Accueil' : 'Home'}</Link>
                  <ChevronRight size={14} />
                  {slug ? (
                    <>
                      <Link href={href(locale, key)}>{titleFor(locale, key)}</Link>
                      <ChevronRight size={14} />
                    </>
                  ) : null}
                  <span>{title}</span>
                </div>
                <span className="bx-eyebrow">{t.partner}</span>
                <h1>{title}</h1>
                {intro && <p>{intro}</p>}
                {!isContact && !['privacy', 'terms', 'cookies', 'legal', 'consumer', 'accessibility', 'faq', 'blog'].includes(key) && (
                  <Actions locale={locale} />
                )}
              </div>
            </section>
            <section className="bx-content-section">
              <div className="bx-container">
                {key === 'services' && !slug && (
                  <>
                    <Services locale={locale} all />
                    <Editorial locale={locale} topic="services" />
                    <Process locale={locale} />
                  </>
                )}
                {key === 'solutions' && !slug && (
                  <>
                    <Solutions locale={locale} />
                    <Editorial locale={locale} topic="solutions" />
                    <ProductDetails locale={locale} />
                  </>
                )}
                {(service || solution) && (
                  <>
                    <div className="bx-detail-grid">
                      <div className="bx-prose">
                        {solution && (
                          <div className="bx-detail-image">
                            <Image src={`/bulex/${solution.image}.webp`} alt={`Bulex ${solution.title}`} fill sizes="(max-width:700px) 90vw, 650px" />
                          </div>
                        )}
                        <h2>
                          {locale === 'nl'
                            ? 'Een aanpak op maat van uw woning'
                            : locale === 'fr'
                              ? 'Une approche adaptée à votre logement'
                              : 'Care that suits your home'}
                        </h2>
                        {(service || solution)!.body.map((p) => (
                          <p key={p}>{p}</p>
                        ))}
                        {(service || solution) && (
                          <Editorial locale={locale} topic={(service ? 'service-' : 'solution-') + (service || solution)!.index} compact />
                        )}
                        {solution && <ProductDetails locale={locale} category={solution.index} />}
                        {service && [0, 1, 2, 3, 4].includes(service.index) && (
                          <ProductDetails locale={locale} category={service.index === 4 ? 2 : service.index === 3 ? 3 : 0} />
                        )}
                        {service && [0, 5].includes(service.index) && <FaultDetails locale={locale} />}
                        <h2>
                          {locale === 'nl'
                            ? 'Uw aanvraag voorbereiden'
                            : locale === 'fr'
                              ? 'Préparer votre demande'
                              : 'Preparing your enquiry'}
                        </h2>
                        <p>{t.faqItems[3][1]}</p>
                        <Checklist items={t.advantages.slice(0, 3)} />
                      </div>
                      <aside className="bx-sidebar">
                        <h2>{t.ctaTitle}</h2>
                        <p>{t.availability}</p>
                        <Actions locale={locale} />
                        <h2 style={{ marginTop: 30 }}>{t.nav[1]}</h2>
                        <nav>
                          {getServices(locale).map((s) => (
                            <Link key={s.slug} href={href(locale, 'services', s.slug)}>
                              {s.title}
                            </Link>
                          ))}
                        </nav>
                      </aside>
                    </div>
                    <ItemReviewsSection locale={locale} title={title} items={itemReviews} />
                  </>
                )}
                {isContact && (
                  <div className="bx-contact-grid">
                    <div>
                      <h2>{t.contactInfo}</h2>
                      <p>{t.footerText}</p>
                      {getPublicPhoneTelHref() && (
                        <a className="bx-contact-phone" href={getPublicPhoneTelHref()}>
                          <Phone size={24} />
                          {getPublicPhoneDisplay()}
                        </a>
                      )}
                      {process.env.NEXT_PUBLIC_SUPPORT_EMAIL && <EmailLink email={process.env.NEXT_PUBLIC_SUPPORT_EMAIL} />}
                      {getWhatsAppE164Digits() && (
                        <p className="bx-contact-note">
                          <a href={`https://wa.me/${getWhatsAppE164Digits()}`} target="_blank" rel="noopener noreferrer">
                            WhatsApp · +{getWhatsAppE164Digits()}
                          </a>
                        </p>
                      )}
                      <p className="bx-contact-note">{t.availability}</p>
                      <p className="bx-contact-note">
                        <a className="bx-contact-address" href={BULEX_MAPS_URL} target="_blank" rel="noopener noreferrer">
                          <MapPin size={18} />
                          <span>{getBusinessAddress(locale)}</span>
                        </a>
                      </p>
                      <p className="bx-contact-note">
                        <Link href={href(locale, 'areas')}>{t.areasButton}</Link>
                      </p>
                    </div>
                    <div>
                      <h2>{t.formTitle}</h2>
                      <EnquiryForm locale={locale} booking={key === 'booking'} />
                    </div>
                  </div>
                )}
                {key === 'areas' && !slug && (
                  <>
                    <Editorial locale={locale} topic="areas" />
                    <AreaList
                      locale={locale}
                      cities={getCities('nl')
                        .slice()
                        .sort((a, b) => Number(isIndexableArea(b.slug)) - Number(isIndexableArea(a.slug)))
                        .map((c) => {
                          const profileKey = c.slug === 'brussel' ? 'bruxelles-ville' : c.slug;
                          const featured = isIndexableArea(c.slug);
                          const summary = featured
                            ? locale === 'en'
                              ? (geoEn as Record<string, { profile?: string }>)[profileKey]?.profile
                              : locale === 'fr'
                                ? getCityBySlug('fr', profileKey)?.building_profile || undefined
                                : c.building_profile || undefined
                            : undefined;
                          return {
                            slug: c.slug,
                            name: localizedCityName(c.slug, c.name, locale),
                            postal_code: c.postal_code,
                            featured,
                            summary,
                          };
                        })}
                    />
                  </>
                )}
                {city && (
                  <>
                    <div className="bx-detail-grid">
                      <div className="bx-prose">
                        <LocalDetails city={city} locale={locale} />
                      </div>
                      <aside className="bx-sidebar">
                        <h2>{t.book}</h2>
                        <p>{t.availability}</p>
                        <Actions locale={locale} />
                      </aside>
                    </div>
                    {city.nearby_communes.length > 0 && (
                      <div style={{ marginTop: 40 }}>
                        <h2>
                          {locale === 'nl'
                            ? 'Ook in de omgeving'
                            : locale === 'fr'
                              ? 'Communes voisines'
                              : 'Nearby areas'}
                        </h2>
                        <div className="bx-city-grid">
                          {city.nearby_communes
                            .map((s) => getCityBySlug('nl', s))
                            .filter(Boolean)
                            .map((c) => (
                              <Link key={c!.slug} href={href(locale, 'areas', c!.slug)}>
                                {localizedCityName(c!.slug, c!.name, locale)}
                              </Link>
                            ))}
                        </div>
                      </div>
                    )}
                  </>
                )}
                {(key === 'about' || key === 'credentials') && (
                  <>
                    <Partner locale={locale} />
                    <Editorial locale={locale} topic={key} />
                    <div style={{ marginTop: 80 }}>
                      <Process locale={locale} />
                    </div>
                  </>
                )}
                {isContact && <Editorial locale={locale} topic={key} />}
                {key === 'reviews' && (
                  <ReviewsHub
                    locale={locale}
                    googleReviewUrl={process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL}
                  />
                )}
                {key === 'faq' && (
                  <>
                    <FAQ locale={locale} />
                    <Editorial locale={locale} topic="contact" />
                  </>
                )}

                {key === 'blog' && !slug && (
                  <>
                    <BlogIndex
                      locale={locale}
                      posts={getPublishedBlogPosts()}
                      phone={getPublicPhoneTelHref()}
                      nextDate={getScheduledBlogPosts()[0]?.publishAt}
                    />
                    <section className="bx-prose">
                      <h2>
                        {locale === 'nl'
                          ? 'Meer praktisch advies'
                          : locale === 'fr'
                            ? 'Autres conseils pratiques'
                            : 'More practical advice'}
                      </h2>
                      <ul>
                        {getAdvice(locale)
                          .filter((a) => !a.blogPost)
                          .map((a) => (
                            <li key={a.slug}>
                              <Link href={href(locale, 'blog', a.slug)}>{a.title}</Link>
                            </li>
                          ))}
                      </ul>
                    </section>
                  </>
                )}
                {article &&
                  (article.blogPost ? (
                    <BlogArticle locale={locale} post={article.blogPost} />
                  ) : (
                    <div className="bx-detail-grid">
                      <article className="bx-prose">
                        <div className="bx-detail-image">
                          <Image src={`/bulex/${article.image}.webp`} alt={article.title} fill sizes="(max-width:700px) 90vw, 700px" />
                        </div>
                        <p>{article.body}</p>
                        {['boiler-error-code', 'foutcode-ketel', 'code-erreur-chaudiere-bulex'].includes(article.slug) && (
                          <FaultDetails locale={locale} />
                        )}
                        {[
                          'choosing-hot-water',
                          'warm-water-kiezen',
                          'choisir-eau-chaude-sanitaire',
                          'heat-pump-home',
                          'warmtepomp-woning',
                          'pompe-a-chaleur-logement',
                          'heating-controls',
                          'verwarmingsregeling',
                          'regulation-chauffage-thermostat',
                          'replacing-boiler',
                          'ketel-vervangen',
                          'remplacer-chaudiere-bulex',
                        ].includes(article.slug) && (
                          <ProductDetails
                            locale={locale}
                            category={
                              ['choosing-hot-water', 'warm-water-kiezen', 'choisir-eau-chaude-sanitaire'].includes(article.slug)
                                ? 2
                                : ['heat-pump-home', 'warmtepomp-woning', 'pompe-a-chaleur-logement'].includes(article.slug)
                                  ? 1
                                  : ['heating-controls', 'verwarmingsregeling', 'regulation-chauffage-thermostat'].includes(article.slug)
                                    ? 3
                                    : 0
                            }
                          />
                        )}
                        <h2>
                          {locale === 'nl'
                            ? 'Advies voor uw eigen installatie'
                            : locale === 'fr'
                              ? 'Conseils pour votre propre installation'
                              : 'Advice for your own installation'}
                        </h2>
                        <p>{t.faqItems[3][1]}</p>
                        <Link href={href(locale, 'contact')}>{t.formTitle}</Link>
                      </article>
                      <aside className="bx-sidebar">
                        <h2>{t.advice}</h2>
                        <nav>
                          {getAdvice(locale)
                            .filter((a) => a.slug !== slug)
                            .slice(0, 6)
                            .map((a) => (
                              <Link key={a.slug} href={href(locale, 'blog', a.slug)}>
                                {a.title}
                              </Link>
                            ))}
                        </nav>
                      </aside>
                    </div>
                  ))}
                {['privacy', 'cookies', 'terms', 'legal', 'consumer', 'accessibility'].includes(key) && (
                  <Legal locale={locale} page={key} />
                )}
              </div>
            </section>
            {(service || solution) && (
              <section className="bx-content-section">
                <div className="bx-container">
                  <div className="bx-section-heading">
                    <h2>{t.faq}</h2>
                  </div>
                  <FAQ locale={locale} />
                </div>
              </section>
            )}
          </>
        )}
        <CTA locale={locale} />
      </main>
      <Footer locale={locale} />
      <CookieConsent locale={locale} />
      <WhatsAppWidget locale={locale} />
      <MobileCallBar locale={locale} />
    </div>
  );
}
