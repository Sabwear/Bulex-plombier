import { isIndexableAdvice, isIndexableArea, isIndexablePageKey } from '@/config/bulex/indexability';
import { getBulexOrigin } from '@/config/bulex/request-origin';
import { bulexIndexable } from '@/config/bulex/brand';
import { getAdvice } from '@/config/bulex/advice';
import { getServices, getSolutions } from '@/config/bulex/content';
import {
  alternatePath,
  BULEX_LOCALES,
  href,
  pageSegments,
  type PageKey,
} from '@/config/bulex/routes';
import { getAllSlugsNl } from '@/data/city-data';
import type { MetadataRoute } from 'next';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const bulexOrigin = await getBulexOrigin();
  if (!bulexIndexable) return [];

  return BULEX_LOCALES.flatMap((locale) => {
    const paths = (Object.keys(pageSegments) as PageKey[])
      .filter(isIndexablePageKey)
      .map((key) => href(locale, key));
    paths.push(
      ...getServices(locale).map((service) => href(locale, 'services', service.slug)),
      ...getSolutions(locale).map((solution) => href(locale, 'solutions', solution.slug)),
      ...getAllSlugsNl()
        .filter(isIndexableArea)
        .map((slug) => href(locale, 'areas', slug)),
      ...getAdvice(locale)
        .filter(isIndexableAdvice)
        .map((article) => href(locale, 'blog', article.slug)),
    );

    const refreshedPostIds = new Set(['f29', 'replacement', 'radiators', 'controls']);
    const refreshedHubKeys = new Set<PageKey>(['home', 'services', 'solutions', 'areas', 'blog', 'about', 'contact', 'booking']);
    const articles = getAdvice(locale);
    return [...new Set(paths)].map((path) => {
      const article = articles.find((a) => href(locale, 'blog', a.slug) === path);
      const isRefreshed = (article?.blogPost && refreshedPostIds.has(article.blogPost.id))
        || [...refreshedHubKeys].some((k) => href(locale, k) === path);
      return {
        url: bulexOrigin + path,
        alternates: {
          languages: {
            'nl-BE': bulexOrigin + alternatePath(path, 'nl'),
            'en-BE': bulexOrigin + alternatePath(path, 'en'),
            'fr-BE': bulexOrigin + alternatePath(path, 'fr'),
            'x-default': bulexOrigin + alternatePath(path, 'nl'),
          },
        },
        lastModified: isRefreshed ? '2026-12-19' : (article?.blogPost?.publishAt || '2026-12-18'),
      };
    });
  });
}
