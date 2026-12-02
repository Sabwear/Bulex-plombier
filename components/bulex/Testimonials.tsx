'use client';
import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { Star } from 'lucide-react';
import { reviews } from '@/config/bulex/content';
import { getSourcedReviewRatings } from '@/config/bulex/google-business';
import type { BulexLocale } from '@/config/bulex/routes';
import type { ReviewEntry } from '@/lib/bulex-reviews';
import GoogleReviewActions from './GoogleReviewActions';

export default function Testimonials({
  locale,
  googleReviewUrl,
  initialReviews = [],
}: {
  locale: BulexLocale;
  googleReviewUrl?: string;
  initialReviews?: ReviewEntry[];
}) {
  const nl = locale === 'nl';
  const fr = locale === 'fr';
  const entries = [...initialReviews, ...reviews].filter((r) => /^https:\/\//.test(r.sourceUrl));
  const ratings = getSourcedReviewRatings(entries);
  const track = useRef<HTMLDivElement>(null);
  const stops = useRef<number[]>([0]);
  const suppressClick = useRef(false);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [visible, setVisible] = useState(true);

  const go = useCallback(
    (index: number) => {
      const el = track.current;
      if (!el) return;
      const target = (index + stops.current.length) % stops.current.length;
      el.scrollTo({ left: stops.current[target], behavior: reduced ? 'instant' : 'smooth' });
    },
    [reduced],
  );

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => {
      const cards = Array.from(el.children) as HTMLElement[];
      const columns = Number(getComputedStyle(el).getPropertyValue('--review-columns')) || 1;
      const max = el.scrollWidth - el.clientWidth;
      const positions = cards
        .filter((_, i) => i % columns === 0)
        .map((c) => Math.min(max, c.offsetLeft - cards[0].offsetLeft));
      stops.current = [...new Set(positions)];
      setPages(stops.current.length);
      setPage((p) => Math.min(p, stops.current.length - 1));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    measure();
    return () => observer.disconnect();
  }, [entries.length]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => setReduced(media.matches);
    const visibility = () => setVisible(!document.hidden);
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
        0,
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
          <h2>{nl ? 'Klantervaringen' : fr ? 'Avis clients' : 'Customer feedback'}</h2>
          <p>
            {nl
              ? 'Er zijn nog geen klantbeoordelingen op deze website gepubliceerd.'
              : fr
                ? 'Aucun avis client n’a encore été publié sur ce site.'
                : 'No customer reviews have been published on this website yet.'}
          </p>
          <GoogleReviewActions locale={locale} ratings={ratings} reviewUrl={googleReviewUrl} />
        </div>
      </section>
    );
  }

  return (
    <section className="bx-reviews" id="customer-reviews" aria-labelledby="bx-review-title">
      <div className="bx-container bx-testimonial-layout">
        <div className="bx-review-intro">
          <h2 id="bx-review-title">
            {nl ? 'Onze klanten aan het woord' : fr ? 'Ce que disent nos clients' : 'Our customers recommend us'}
          </h2>
          <p>
            {nl
              ? 'Verwarming, installatie en herstelling met aandacht voor uw woning.'
              : fr
                ? 'Chauffage, entretien et dépannage réalisés avec soin pour votre logement.'
                : 'Heating, installation and repairs with care for your home.'}
          </p>
        </div>
        <div
          className="bx-testimonial-carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label={nl ? 'Klantbeoordelingen' : fr ? 'Avis clients' : 'Customer reviews'}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          onFocusCapture={() => setFocus(true)}
          onBlurCapture={(e) => {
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
                : fr
                  ? 'Glissez ou utilisez les flèches pour parcourir les avis'
                  : 'Swipe, drag or use arrow keys to browse reviews'
            }
            onKeyDown={(e) => {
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
            onClickCapture={(e) => {
              if (suppressClick.current) {
                e.preventDefault();
                e.stopPropagation();
                suppressClick.current = false;
              }
            }}
            onScroll={(e) => {
              const left = e.currentTarget.scrollLeft;
              setPage(
                stops.current.reduce(
                  (best, p, i) => (Math.abs(p - left) < Math.abs(stops.current[best] - left) ? i : best),
                  0,
                ),
              );
            }}
          >
            {entries.map((r, i) => (
              <article key={r.name + i} className="bx-testimonial-card" aria-roledescription="slide" aria-label={`${i + 1} / ${entries.length}`}>
                <div className="bx-review-stars" aria-label={`${r.rating}/5`}>
                  {Array.from({ length: Math.min(5, Math.max(0, r.rating)) }, (_, j) => (
                    <Star key={j} size={16} />
                  ))}
                </div>
                <blockquote>“{r.text[locale] || r.text.nl || r.text.en}”</blockquote>
                <div className="bx-review-author">
                  {r.sourceUrl ? (
                    <a href={r.sourceUrl} target="_blank" rel="noopener noreferrer">
                      {r.name}
                    </a>
                  ) : (
                    <strong>{r.name}</strong>
                  )}
                  {r.verified && (
                    <span>{nl ? 'Geverifieerde klant' : fr ? 'Client vérifié' : 'Verified customer'}</span>
                  )}
                </div>
              </article>
            ))}
          </div>
          <div className="bx-review-dots" aria-label={nl ? 'Beoordelingspagina’s' : fr ? 'Pages d’avis' : 'Review pages'}>
            {Array.from({ length: pages }, (_, i) => (
              <button
                type="button"
                key={i}
                aria-label={
                  nl
                    ? `Toon beoordelingspagina ${i + 1}`
                    : fr
                      ? `Afficher la page d’avis ${i + 1}`
                      : `Show review page ${i + 1}`
                }
                aria-current={page === i ? 'true' : undefined}
                onClick={() => go(i)}
              >
                <span />
              </button>
            ))}
          </div>
        </div>
        <GoogleReviewActions locale={locale} ratings={ratings} reviewUrl={googleReviewUrl} />
      </div>
    </section>
  );
}
