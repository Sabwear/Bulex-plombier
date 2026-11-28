'use client';
import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import Link from 'next/link';
import { Star, ExternalLink, ChevronRight } from 'lucide-react';
import { reviews } from '@/config/bulex/content';
import {
  formatReviewDate,
  getReviewSummary,
  getReviewTargetHref,
  getReviewTargetLabel,
  type CustomerReview,
} from '@/config/bulex/reviews';
import { href, type BulexLocale } from '@/config/bulex/routes';

type TestimonialEntry = Partial<CustomerReview> & {
  name: string;
  rating: number;
  text: Record<BulexLocale, string>;
  sourceUrl?: string;
  verified?: boolean;
};

export default function Testimonials({
  locale,
  googleReviewUrl,
  items,
}: {
  locale: BulexLocale;
  googleReviewUrl?: string;
  items?: TestimonialEntry[];
}) {
  const nl = locale === 'nl';
  const entries = (items ?? reviews).filter(
    r => Boolean(r.text?.[locale] || r.body) && (!r.sourceUrl || /^https:\/\//.test(r.sourceUrl))
  );
  const validGoogleUrl = googleReviewUrl && /^https:\/\//.test(googleReviewUrl) ? googleReviewUrl : undefined;
  const summary = getReviewSummary(entries);
  const track = useRef<HTMLDivElement>(null),
    stops = useRef<number[]>([0]),
    suppressClick = useRef(false),
    drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const [page, setPage] = useState(0),
    [pages, setPages] = useState(1),
    [hover, setHover] = useState(false),
    [focus, setFocus] = useState(false),
    [dragging, setDragging] = useState(false),
    [reduced, setReduced] = useState(true),
    [visible, setVisible] = useState(true);

  const go = useCallback(
    (index: number) => {
      const el = track.current;
      if (!el) return;
      const target = (index + stops.current.length) % stops.current.length;
      el.scrollTo({ left: stops.current[target], behavior: reduced ? 'instant' : 'smooth' });
    },
    [reduced]
  );

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => {
      const cards = Array.from(el.children) as HTMLElement[],
        columns = Number(getComputedStyle(el).getPropertyValue('--review-columns')) || 1,
        max = el.scrollWidth - el.clientWidth;
      if (!cards.length) return;
      const positions = cards
        .filter((_, i) => i % columns === 0)
        .map(c => Math.min(max, c.offsetLeft - cards[0].offsetLeft));
      stops.current = [...new Set(positions)];
      setPages(stops.current.length);
      setPage(p => Math.min(p, stops.current.length - 1));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    measure();
    return () => observer.disconnect();
  }, [entries.length]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => setReduced(media.matches),
      visibility = () => setVisible(!document.hidden);
    change();
    visibility();
    media.addEventListener('change', change);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      media.removeEventListener('change', change);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);

  useEffect(() => {
    if (reduced || hover || focus || dragging || !visible || pages < 2) return;
    const timer = setInterval(() => go(page + 1), 6000);
    return () => clearInterval(timer);
  }, [reduced, hover, focus, dragging, visible, pages, page, go]);

  function down(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    suppressClick.current = false;
    drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft, moved: false };
  }
  function move(e: PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d) return;
    const delta = e.clientX - d.x;
    if (Math.abs(delta) > 5) {
      if (!d.moved) e.currentTarget.setPointerCapture(e.pointerId);
      d.moved = true;
      suppressClick.current = true;
      setDragging(true);
    }
    if (d.moved) e.currentTarget.scrollLeft = d.left - delta;
  }
  function end() {
    if (!drag.current) return;
    const moved = drag.current.moved;
    setDragging(false);
    if (moved) {
      const el = track.current!;
      const nearest = stops.current.reduce(
        (best, left, i) => (Math.abs(left - el.scrollLeft) < Math.abs(stops.current[best] - el.scrollLeft) ? i : best),
        0
      );
      go(nearest);
    } else {
      drag.current = null;
    }
  }

  if (!entries.length) {
    return (
      <section className="bx-reviews" id="customer-reviews">
        <div className="bx-container">
          <h2>{nl ? 'Klantervaringen' : 'Customer feedback'}</h2>
          <p>
            {nl
              ? 'Er zijn nog geen klantbeoordelingen op deze website gepubliceerd.'
              : 'No customer reviews have been published on this website yet.'}
          </p>
          {validGoogleUrl && (
            <a className="bx-google-review" href={validGoogleUrl} target="_blank" rel="noopener noreferrer">
              {nl ? 'Deel uw ervaring op Google' : 'Share your experience on Google'}
              <ExternalLink size={14} />
            </a>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="bx-reviews" id="customer-reviews" aria-labelledby="bx-review-title">
      <div className="bx-container bx-testimonial-layout">
        <div className="bx-review-intro">
          <div className="bx-review-aggregate">
            <strong>{summary.average.toFixed(1)} / 5</strong>
            <span>
              {nl ? `${summary.count} beoordelingen` : `${summary.count} reviews`}
            </span>
          </div>
          <h2 id="bx-review-title">{nl ? 'Onze klanten aan het woord' : 'Our customers recommend us'}</h2>
          <p>
            {nl
              ? 'Verwarming, installatie en herstelling met aandacht voor uw woning.'
              : 'Heating, installation and repairs with care for your home.'}
          </p>
          <div className="bx-review-intro-links">
            <Link className="bx-google-review" href={href(locale, 'reviews')}>
              {nl ? `Alle ${summary.count} ervaringen` : `All ${summary.count} reviews`}
              <ChevronRight size={14} />
            </Link>
            {validGoogleUrl && (
              <a className="bx-google-review" href={validGoogleUrl} target="_blank" rel="noopener noreferrer">
                {nl ? 'Schrijf een Google-review' : 'Leave a Google review'}
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>
        <div
          className="bx-testimonial-carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label={nl ? 'Klantbeoordelingen' : 'Customer reviews'}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          onFocusCapture={() => setFocus(true)}
          onBlurCapture={e => {
            if (!e.currentTarget.contains(e.relatedTarget)) setFocus(false);
          }}
        >
          <div
            ref={track}
            className={`bx-testimonial-track ${dragging ? 'is-dragging' : ''}`}
            tabIndex={0}
            aria-label={
              nl
                ? 'Veeg, sleep of gebruik de pijltjestoetsen om beoordelingen te bekijken'
                : 'Swipe, drag or use arrow keys to browse reviews'
            }
            onKeyDown={e => {
              if (e.target !== e.currentTarget) return;
              if (e.key === 'ArrowRight') {
                e.preventDefault();
                go(page + 1);
              }
              if (e.key === 'ArrowLeft') {
                e.preventDefault();
                go(page - 1);
              }
            }}
            onPointerDown={down}
            onPointerMove={move}
            onPointerUp={end}
            onPointerCancel={() => {
              drag.current = null;
              setDragging(false);
            }}
            onLostPointerCapture={() => {
              drag.current = null;
              setDragging(false);
            }}
            onClickCapture={e => {
              if (suppressClick.current) {
                e.preventDefault();
                e.stopPropagation();
                suppressClick.current = false;
              }
            }}
            onScroll={e => {
              const left = e.currentTarget.scrollLeft;
              setPage(
                stops.current.reduce(
                  (best, p, i) => (Math.abs(p - left) < Math.abs(stops.current[best] - left) ? i : best),
                  0
                )
              );
            }}
          >
            {entries.map((r, i) => {
              const safeRating = Math.min(5, Math.max(0, Math.round(r.rating)));
              return (
                <article
                  key={r.id || r.name + i}
                  className="bx-testimonial-card"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} / ${entries.length}`}
                >
                  <div className="bx-review-card-head">
                    <div className="bx-review-stars" aria-label={`${safeRating}/5`}>
                      {Array.from({ length: 5 }, (_, j) => (
                        <Star key={j} size={15} className={j < safeRating ? 'is-filled' : 'is-empty'} />
                      ))}
                    </div>
                    {r.date && <time dateTime={r.date}>{formatReviewDate(r.date, locale)}</time>}
                  </div>
                  {r.subject && (
                    <strong className="bx-review-subject" lang={r.lang}>
                      {r.subject}
                    </strong>
                  )}
                  <blockquote lang={r.lang}>“{r.text[locale]}”</blockquote>
                  <div className="bx-review-author">
                    {r.sourceUrl ? (
                      <a href={r.sourceUrl} target="_blank" rel="noopener noreferrer">
                        {r.name}
                      </a>
                    ) : (
                      <strong>{r.name}</strong>
                    )}
                    {r.itemSlug && r.targetKind ? (
                      <Link
                        href={getReviewTargetHref({ itemSlug: r.itemSlug, targetKind: r.targetKind }, locale)}
                        className="bx-review-service-pill"
                      >
                        {getReviewTargetLabel({ itemSlug: r.itemSlug }, locale)}
                      </Link>
                    ) : (
                      r.verified && <span>{nl ? 'Geverifieerde klant' : 'Verified customer'}</span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
          <div className="bx-review-dots" aria-label={nl ? 'Beoordelingspagina’s' : 'Review pages'}>
            {Array.from({ length: pages }, (_, i) => (
              <button
                type="button"
                key={i}
                aria-label={nl ? `Toon beoordelingspagina ${i + 1}` : `Show review page ${i + 1}`}
                aria-current={page === i ? 'true' : undefined}
                onClick={() => go(i)}
              >
                <span />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
