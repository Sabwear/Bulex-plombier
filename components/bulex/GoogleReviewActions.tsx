import Image from 'next/image';
import { ExternalLink, Star } from 'lucide-react';
import { googleBusinessProfileUrl, googleBusinessReviewUrl } from '@/config/bulex/google-business';

const labels = {
  nl: {
    title: 'Google-reviews',
    profile: 'Bekijk op Google Maps',
    write: 'Schrijf een Google-review',
    count: (count: string) => `Op basis van ${count} op deze site`,
    displayed: (count: string) => `${count} op deze site`,
    review: 'beoordeling',
    reviews: 'beoordelingen',
  },
  fr: {
    title: 'Avis Google',
    profile: 'Voir sur Google Maps',
    write: 'Laisser un avis sur Google',
    count: (count: string) => `D’après ${count} sur ce site`,
    displayed: (count: string) => `${count} sur ce site`,
    review: 'avis',
    reviews: 'avis',
  },
  en: {
    title: 'Google reviews',
    profile: 'View on Google Maps',
    write: 'Leave a Google review',
    count: (count: string) => `Based on ${count} shown on this site`,
    displayed: (count: string) => `${count} shown on this site`,
    review: 'review',
    reviews: 'reviews',
  },
};

export default function GoogleReviewActions({
  locale,
  ratings,
  reviewUrl,
  displayedCount = ratings.length,
}: {
  locale: keyof typeof labels;
  ratings: number[];
  reviewUrl?: string;
  displayedCount?: number;
}) {
  const t = labels[locale];
  const count = ratings.length;
  const average = count
    ? new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(
        ratings.reduce((sum, rating) => sum + rating, 0) / count,
      )
    : undefined;
  const writeHref = reviewUrl?.startsWith('https://') ? reviewUrl : googleBusinessReviewUrl;
  const formatCount = (value: number) =>
    `${new Intl.NumberFormat(locale).format(value)} ${value === 1 ? t.review : t.reviews}`;

  return (
    <div className="bx-google-review-bar">
      <div className="bx-google-review-summary">
        <Image src="/bulex/google-g.png" alt="" width={24} height={24} unoptimized />
        <div>
          {average ? (
            <p className="bx-google-review-rating">
              <Star size={16} aria-hidden="true" />
              <strong>{average}/5</strong>
              <span>{t.count(formatCount(count))}</span>
            </p>
          ) : (
            <p><strong>{displayedCount ? t.displayed(formatCount(displayedCount)) : t.title}</strong></p>
          )}
          <a className="bx-google-profile-link" href={googleBusinessProfileUrl} target="_blank" rel="noopener noreferrer">
            {t.profile}
          </a>
        </div>
      </div>
      <a className="bx-button bx-button-outline bx-google-review-action" href={writeHref} target="_blank" rel="noopener noreferrer">
        {t.write}
        <ExternalLink size={15} aria-hidden="true" />
      </a>
    </div>
  );
}
