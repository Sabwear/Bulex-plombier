'use client';
import { useMemo, useState } from 'react';
import Link from '@/components/bulex/BulexLink';
import { Star } from 'lucide-react';
import GoogleReviewActions from './GoogleReviewActions';
import { getSourcedReviewRatings } from '@/config/bulex/google-business';
import {
  customerReviews,
  formatReviewDate,
  getReviewSummary,
  getReviewTargetHref,
  getReviewTargetLabel,
  reviewCategoryLabels,
  type CustomerReview,
  type ReviewCategory,
} from '@/config/bulex/reviews';
import { href, type BulexLocale } from '@/config/bulex/routes';

function StarRow({ rating, size = 16 }: { rating: number; size?: number }) {
  const safe = Math.min(5, Math.max(0, Math.round(rating)));
  return (
    <div className="bx-review-stars" aria-label={`${safe}/5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} size={size} className={i < safe ? 'is-filled' : 'is-empty'} />
      ))}
    </div>
  );
}

export default function ReviewsHub({
  locale,
  googleReviewUrl,
  items = customerReviews,
}: {
  locale: BulexLocale;
  googleReviewUrl?: string;
  items?: CustomerReview[];
}) {
  const nl = locale === 'nl';
  const fr = locale === 'fr';
  const [category, setCategory] = useState<'all' | ReviewCategory>('all');
  const summary = useMemo(() => getReviewSummary(items), [items]);
  const categories: ReviewCategory[] = ['Heating Services', 'Plumbing & Hot Water', 'Equipment Solutions'];
  const filtered = useMemo(
    () => (category === 'all' ? items : items.filter(r => r.category === category)),
    [items, category]
  );

  const sourcedRatings = getSourcedReviewRatings(items);

  if (!items.length) {
    return (
      <div className="bx-reviews-hub">
        <p>
          {nl
            ? 'Er zijn nog geen klantbeoordelingen op deze website gepubliceerd.'
            : fr
              ? 'Aucun avis client n’a encore été publié sur ce site.'
              : 'No customer reviews have been published on this website yet.'}
        </p>
        <GoogleReviewActions locale={locale} ratings={sourcedRatings} reviewUrl={googleReviewUrl} />
      </div>
    );
  }

  return (
    <div className="bx-reviews-hub">
      <div className="bx-reviews-summary-card">
        <div className="bx-reviews-score-block">
          <strong className="bx-reviews-score-number">{summary.average.toFixed(1)}</strong>
          <div>
            <StarRow rating={Math.round(summary.average)} size={20} />
            <p>
              {nl
                ? `Gebaseerd op ${summary.count} klantbeoordelingen`
                : fr
                  ? `Basé sur ${summary.count} avis clients`
                  : `Based on ${summary.count} customer reviews`}
            </p>
          </div>
        </div>
        <div className="bx-reviews-bars" aria-label={nl ? 'Verdeling per score' : fr ? 'Répartition des notes' : 'Rating breakdown'}>
          {([5, 4, 3, 2, 1] as const).map(star => {
            const count = summary.counts[star];
            const pct = summary.count ? Math.round((count / summary.count) * 100) : 0;
            return (
              <div key={star} className="bx-reviews-bar-row">
                <span>{star} ★</span>
                <div className="bx-reviews-bar-track">
                  <div className="bx-reviews-bar-fill" style={{ width: `${pct}%` }} />
                </div>
                <span>{count}</span>
              </div>
            );
          })}
        </div>
      </div>
      <GoogleReviewActions
        locale={locale}
        ratings={sourcedRatings}
        reviewUrl={googleReviewUrl}
        displayedCount={summary.count}
      />

      <div className="bx-blog-toolbar">
        <div className="bx-blog-filters" role="group" aria-label={nl ? 'Filter op categorie' : fr ? 'Filtrer par catégorie' : 'Filter by category'}>
          <button type="button" aria-pressed={category === 'all'} onClick={() => setCategory('all')}>
            {nl ? `Alle beoordelingen (${items.length})` : fr ? `Tous les avis (${items.length})` : `All reviews (${items.length})`}
          </button>
          {categories.map(cat => {
            const count = items.filter(r => r.category === cat).length;
            return (
              <button key={cat} type="button" aria-pressed={category === cat} onClick={() => setCategory(cat)}>
                {reviewCategoryLabels[locale][cat]} ({count})
              </button>
            );
          })}
        </div>
      </div>

      <div className="bx-reviews-grid-full">
        {filtered.map(r => (
          <article key={r.id} className="bx-review-card-full">
            <div className="bx-review-card-head">
              <StarRow rating={r.rating} size={16} />
              {r.date && <time dateTime={r.date}>{formatReviewDate(r.date, locale)}</time>}
            </div>
            {r.subject && <h2 className="bx-review-card-title" lang={r.lang}>{r.subject}</h2>}
            <blockquote lang={r.lang}>“{r.text?.[locale] ?? r.body}”</blockquote>
            <div className="bx-review-author">
              <strong>{r.name}</strong>
              {r.itemSlug && (
                <Link href={getReviewTargetHref(r, locale)} className="bx-review-service-pill">
                  {getReviewTargetLabel(r, locale)}
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function ItemReviewsSection({
  locale,
  title,
  items,
}: {
  locale: BulexLocale;
  title: string;
  items: CustomerReview[];
}) {
  if (!items.length) return null;
  const nl = locale === 'nl';
  const fr = locale === 'fr';
  const summary = getReviewSummary(items);
  return (
    <section className="bx-item-reviews" aria-labelledby="bx-item-reviews-heading">
      <div className="bx-item-reviews-head">
        <div>
          <h2 id="bx-item-reviews-heading">
            {nl
              ? `Klantervaringen over ${title.toLowerCase()}`
              : fr
                ? `Avis clients sur ${title.toLowerCase()}`
                : `Customer feedback on ${title.toLowerCase()}`}
          </h2>
          <p>
            {nl
              ? `Gemiddeld ${summary.average.toFixed(1)}/5 op basis van ${summary.count} ${summary.count === 1 ? 'beoordeling' : 'beoordelingen'}.`
              : fr
                ? `Note moyenne de ${summary.average.toFixed(1)}/5 sur ${summary.count} avis.`
                : `Rated ${summary.average.toFixed(1)}/5 across ${summary.count} ${summary.count === 1 ? 'review' : 'reviews'}.`}
          </p>
        </div>
        <Link href={href(locale, 'reviews')} className="bx-item-reviews-all">
          {nl ? 'Alle beoordelingen bekijken →' : fr ? 'Voir tous les avis →' : 'View all reviews →'}
        </Link>
      </div>
      <div className="bx-item-reviews-list">
        {items.map(r => (
          <article key={r.id} className="bx-review-card-full">
            <div className="bx-review-card-head">
              <StarRow rating={r.rating} size={15} />
              {r.date && <time dateTime={r.date}>{formatReviewDate(r.date, locale)}</time>}
            </div>
            {r.subject && <h3 className="bx-review-card-title" lang={r.lang}>{r.subject}</h3>}
            <blockquote lang={r.lang}>“{r.text?.[locale] ?? r.body}”</blockquote>
            <div className="bx-review-author">
              <strong>{r.name}</strong>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
