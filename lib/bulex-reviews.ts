import fs from 'node:fs';
import path from 'node:path';

type ReviewLocale = 'nl' | 'en' | 'fr';

export type ReviewEntry = {
  name: string;
  text: Record<ReviewLocale, string>;
  rating: number;
  sourceUrl: string;
  verified: boolean;
  city?: string;
  date?: string;
};

/**
 * Parses customer reviews from Markdown (`content/reviews.md`).
 * Strips HTML comments so template examples are never published as fake reviews.
 */
export function parseReviewsMarkdown(markdown: string): ReviewEntry[] {
  const cleaned = markdown.replace(/<!--[\s\S]*?-->/g, '');
  const sections = cleaned.split(/^##\s+/m).slice(1);
  const parsed: ReviewEntry[] = [];

  for (const section of sections) {
    const lines = section.split(/\r?\n/);
    const name = (lines.shift() || '').trim();
    if (!name) continue;

    let rating: number | undefined;
    let sourceUrl = '';
    let verified = false;
    let city: string | undefined;
    let date: string | undefined;
    const localized: Partial<Record<ReviewLocale, string>> = {};
    const bodyLines: string[] = [];

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) continue;
      const metaMatch = line.match(/^(rating|source|sourceUrl|verified|city|date|nl|en|fr|text)\s*:\s*(.+)$/i);
      if (metaMatch) {
        const key = metaMatch[1].toLowerCase();
        const val = metaMatch[2].trim();
        if (key === 'rating') {
          const n = Number(val);
          if (Number.isInteger(n) && n >= 1 && n <= 5) rating = n;
        } else if (key === 'source' || key === 'sourceurl') {
          sourceUrl = val;
        } else if (key === 'verified') {
          verified = /^(true|yes|1)$/i.test(val);
        } else if (key === 'city') {
          city = val;
        } else if (key === 'date') {
          date = val;
        } else if (key === 'nl' || key === 'en' || key === 'fr') {
          localized[key] = val;
        } else if (key === 'text') {
          bodyLines.push(val);
        }
      } else {
        bodyLines.push(line);
      }
    }

    const fallbackText = bodyLines.join(' ').trim() || localized.nl || localized.fr || localized.en || '';
    if (rating === undefined || !fallbackText || !/^https:\/\//.test(sourceUrl)) continue;

    parsed.push({
      name,
      rating,
      sourceUrl,
      verified,
      ...(city ? { city } : {}),
      ...(date ? { date } : {}),
      text: {
        nl: localized.nl || fallbackText,
        en: localized.en || fallbackText,
        fr: localized.fr || fallbackText,
      },
    });
  }

  return parsed;
}

export function loadMarkdownReviews(filePath = path.join(process.cwd(), 'content', 'reviews.md')): ReviewEntry[] {
  try {
    if (!fs.existsSync(filePath)) return [];
    return parseReviewsMarkdown(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return [];
  }
}
