'use client';
import { useState } from 'react';
import Link from '@/components/bulex/BulexLink';
import { MapPin } from 'lucide-react';
import { href, type BulexLocale } from '@/config/bulex/routes';

type AreaItem = {
  slug: string;
  name: string;
  postal_code: string | null;
  featured?: boolean;
  summary?: string;
};

export default function AreaList({
  locale,
  cities,
}: {
  locale: BulexLocale;
  cities: AreaItem[];
}) {
  const [q, setQ] = useState('');
  const filtered = cities.filter((c) => `${c.name} ${c.postal_code || ''}`.toLowerCase().includes(q.toLowerCase()));
  const featured = filtered.filter((c) => c.featured);
  const others = filtered.filter((c) => !c.featured);

  return (
    <>
      <label className="bx-field" htmlFor="city-search">
        {locale === 'nl'
          ? 'Zoek uw gemeente of postcode'
          : locale === 'fr'
            ? 'Recherchez votre commune ou code postal'
            : 'Find your town or postcode'}
        <input id="city-search" className="bx-area-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} />
      </label>
      {featured.length > 0 && (
        <section style={{ marginTop: 28 }}>
          <h2>
            {locale === 'nl'
              ? '19 Brusselse gemeenten (gedetailleerde lokale gidsen)'
              : locale === 'fr'
                ? 'Les 19 communes de Bruxelles (guides locaux détaillés)'
                : '19 Brussels communes (detailed local guides)'}
          </h2>
          <div className="bx-city-grid" style={{ marginTop: 16 }}>
            {featured.map((c) => (
              <Link key={c.slug} href={href(locale, 'areas', c.slug)}>
                <MapPin size={17} />
                <span>
                  <strong>
                    {c.name}
                    {c.postal_code ? ` (${c.postal_code})` : ''}
                  </strong>
                  {c.summary ? (
                    <span style={{ display: 'block', fontSize: 12, fontWeight: 400, opacity: 0.78, marginTop: 2 }}>
                      {c.summary}
                    </span>
                  ) : null}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
      {others.length > 0 && (
        <section style={{ marginTop: 36 }}>
          <h2>
            {locale === 'nl'
              ? 'Overige Belgische steden en gemeenten'
              : locale === 'fr'
                ? 'Autres villes et communes en Belgique'
                : 'Other Belgian towns and municipalities'}
          </h2>
          <div className="bx-city-grid" style={{ marginTop: 16 }}>
            {others.map((c) => (
              <Link key={c.slug} href={href(locale, 'areas', c.slug)}>
                <MapPin size={17} />
                {c.name}
              </Link>
            ))}
          </div>
        </section>
      )}
      {filtered.length === 0 && (
        <p role="status">
          {locale === 'nl'
            ? 'Geen gemeente gevonden. Neem contact op om uw adres te bespreken.'
            : locale === 'fr'
              ? 'Aucune commune trouvée. Contactez-nous pour vérifier votre adresse.'
              : 'No town found. Contact us to discuss your address.'}
        </p>
      )}
    </>
  );
}
