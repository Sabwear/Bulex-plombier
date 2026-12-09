import Link from '@/components/bulex/BulexLink';
import { ChevronRight } from 'lucide-react';
import type { Commune, CommuneFaq } from '@/data/types';
import { getCityBySlug } from '@/data/city-data';
import translations from '@/config/bulex/geo-en.json';
import { products, faultCodes, faultSource } from '@/config/bulex/products';
import { getServices } from '@/config/bulex/content';
import { href, localizedCityName, type BulexLocale } from '@/config/bulex/routes';

type EnCommuneData = {
  profile: string;
  landmarks?: string[];
  overview?: string;
  heatingNotes?: string;
  plumbingNotes?: string;
  issues: string[];
  faq?: CommuneFaq[];
};

export function LocalDetails({ city, locale }: { city: Commune; locale: BulexLocale }) {
  const key = city.slug === 'brussel' ? 'bruxelles-ville' : city.slug;
  const en = (translations as Record<string, EnCommuneData>)[key];
  const frCity = locale === 'fr' ? getCityBySlug('fr', key) : undefined;
  const cityName = localizedCityName(city.slug, city.name, locale);

  const profile =
    locale === 'nl'
      ? city.building_profile
      : locale === 'fr'
        ? frCity?.building_profile?.replace(/Vaillant[- ]?/gi, '')
        : en?.profile;

  const overview =
    locale === 'nl'
      ? city.overview
      : locale === 'fr'
        ? frCity?.overview
        : en?.overview;

  const heatingNotes =
    locale === 'nl'
      ? city.heatingNotes
      : locale === 'fr'
        ? frCity?.heatingNotes
        : en?.heatingNotes;

  const plumbingNotes =
    locale === 'nl'
      ? city.plumbingNotes
      : locale === 'fr'
        ? frCity?.plumbingNotes
        : en?.plumbingNotes;

  const landmarks =
    locale === 'en' && en?.landmarks?.length
      ? en.landmarks
      : locale === 'fr' && frCity?.nearby_landmarks?.length
        ? frCity.nearby_landmarks
        : city.nearby_landmarks;

  const issues =
    locale === 'nl'
      ? city.common_issues.map((x) => x.replace(/Vaillant[- ]?/gi, ''))
      : locale === 'fr'
        ? (frCity?.common_issues || []).map((x) => x.replace(/Vaillant[- ]?/gi, ''))
        : en?.issues || [];

  const localFaq: CommuneFaq[] =
    locale === 'en' && en?.faq?.length
      ? en.faq
      : locale === 'fr' && frCity?.faq?.length
        ? frCity.faq
        : city.faq;

  return (
    <div className="bx-local-details">
      {(overview || profile) && (
        <>
          <h2>
            {locale === 'nl'
              ? `Woningtype & lokale situatie in ${cityName}`
              : locale === 'fr'
                ? `Logements et contexte local à ${cityName}`
                : `Housing & local context in ${cityName}`}
          </h2>
          {profile && <p>{profile}.</p>}
          {overview && <p>{overview}</p>}
        </>
      )}
      {landmarks.length > 0 && (
        <>
          <h3>
            {locale === 'nl'
              ? `Buurten en herkenningspunten (${city.postal_code || cityName})`
              : locale === 'fr'
                ? `Quartiers et points de repère (${city.postal_code || cityName})`
                : `Neighbourhoods and landmarks (${city.postal_code || cityName})`}
          </h3>
          <p>{landmarks.join(' · ')}</p>
        </>
      )}
      {heatingNotes && (
        <>
          <h3>
            {locale === 'nl'
              ? `Bulex-verwarming en ketelonderhoud in ${cityName}`
              : locale === 'fr'
                ? `Chauffage Bulex et entretien à ${cityName}`
                : `Bulex heating & boiler servicing in ${cityName}`}
          </h3>
          <p>{heatingNotes}</p>
        </>
      )}
      {plumbingNotes && (
        <>
          <h3>
            {locale === 'nl'
              ? `Sanitair, leidingen en waterdruk in ${cityName}`
              : locale === 'fr'
                ? `Plomberie, canalisations et pression à ${cityName}`
                : `Plumbing, pipework & water pressure in ${cityName}`}
          </h3>
          <p>{plumbingNotes}</p>
        </>
      )}
      {issues.length > 0 && (
        <>
          <h3>
            {locale === 'nl'
              ? `Aandachtspunten bij een diagnose in ${cityName}`
              : locale === 'fr'
                ? `Points d’attention lors du diagnostic à ${cityName}`
                : `Common local checks in ${cityName}`}
          </h3>
          <ul>
            {issues.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </>
      )}
      {localFaq.length > 0 && (
        <>
          <h3>
            {locale === 'nl'
              ? `Veelgestelde vragen voor ${cityName}`
              : locale === 'fr'
                ? `Questions fréquentes à ${cityName}`
                : `Frequently asked questions in ${cityName}`}
          </h3>
          <div className="bx-faq">
            {localFaq.map((item) => (
              <details key={item.q}>
                <summary>
                  {item.q}
                  <ChevronRight size={18} />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </>
      )}
      <p>
        {locale === 'nl'
          ? `Woont u in ${cityName}${city.postal_code ? ` (${city.postal_code})` : ''}? Vermeld bij uw aanvraag het exacte Bulex-toestelmodel, een eventuele foutcode (zoals F28, F22 of F75), uw verdieping en eventuele afspraken met de eigenaar of syndicus zodat we de geschikte technieker en beschikbaarheid kunnen bevestigen.`
          : locale === 'fr'
            ? `Vous habitez à ${cityName}${city.postal_code ? ` (${city.postal_code})` : ''} ? Indiquez le modèle exact de votre chaudière Bulex, un éventuel code erreur (F28, F22, F75…), l’étage et les modalités d’accès ou de syndic afin de confirmer la disponibilité et le devis adapté.`
            : `Based in ${cityName}${city.postal_code ? ` (${city.postal_code})` : ''}? Include your exact Bulex appliance model, any fault code (such as F28, F22 or F75), floor access and owner or syndic contact details so we can confirm technician availability and scope.`}
      </p>
      <div className="bx-local-links">
        {getServices(locale)
          .filter((s) => [0, 1, 2, 3, 6, 7].includes(s.index))
          .map((s) => (
            <Link key={s.slug} href={href(locale, 'services', s.slug)}>
              {s.title} →
            </Link>
          ))}
      </div>
    </div>
  );
}

export function ProductDetails({ locale, category }: { locale: BulexLocale; category?: number }) {
  return (
    <section className="bx-product-details">
      <h2>
        {locale === 'nl'
          ? 'Bulex-reeksen en modellen'
          : locale === 'fr'
            ? 'Gammes et modèles Bulex'
            : 'Bulex ranges and models'}
      </h2>
      <p>
        {locale === 'nl'
          ? 'Een selectie uit de fabrikantdocumentatie. Beschikbaarheid, uitvoering en geschiktheid bevestigen we voor uw installatie.'
          : locale === 'fr'
            ? 'Sélection issue de la documentation fabricant. Nous confirmons la disponibilité, la variante exacte et la compatibilité avec votre installation.'
            : 'A selection from manufacturer documentation. We confirm availability, exact variant and suitability for your installation.'}
      </p>
      <div className="bx-product-list">
        {products
          .filter((p) => category === undefined || p.category === category)
          .map((p) => (
            <article key={p.name}>
              <h3>{p.name}</h3>
              <p>{p[locale]}</p>
              {p.models.length > 0 && (
                <>
                  <h4>
                    {locale === 'nl'
                      ? 'Modelreferenties'
                      : locale === 'fr'
                        ? 'Références modèles'
                        : 'Model references'}
                  </h4>
                  <ul>
                    {p.models.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </>
              )}
              <a href={p.source} target="_blank" rel="noopener noreferrer">
                {locale === 'nl'
                  ? 'Fabrikantdocumentatie'
                  : locale === 'fr'
                    ? 'Documentation fabricant'
                    : 'Manufacturer documentation'}{' '}
                ↗
              </a>
              {p.reference && (
                <a href={p.reference} target="_blank" rel="noopener noreferrer">
                  {locale === 'nl'
                    ? 'Artikelreferenties (PDF)'
                    : locale === 'fr'
                      ? 'Références articles (PDF)'
                      : 'Article references (PDF)'}{' '}
                  ↗
                </a>
              )}
            </article>
          ))}
      </div>
    </section>
  );
}

export function FaultDetails({ locale }: { locale: BulexLocale }) {
  return (
    <section className="bx-product-details">
      <h2>
        {locale === 'nl'
          ? 'Bulex-foutcodes begrijpen'
          : locale === 'fr'
            ? 'Comprendre les codes erreur Bulex'
            : 'Understanding Bulex fault codes'}
      </h2>
      <p>
        {locale === 'nl'
          ? 'Dit overzicht is een diagnosehulp, geen herstelinstructie. De betekenis hangt af van model en generatie: controleer altijd de bijbehorende handleiding. Noteer de volledige code en maak een foto van het typeplaatje zonder het toestel te openen.'
          : locale === 'fr'
            ? 'Cet aperçu aide à préparer le diagnostic et ne remplace pas la notice de votre modèle. Notez le code complet (ex. F28, F22, F75) et photographiez la plaque signalétique sans ouvrir l’appareil.'
            : 'This overview is a diagnostic aid, not a repair procedure. Meanings depend on model and generation: always check the matching manual. Record the complete code and photograph the rating plate without opening the appliance.'}
      </p>
      <dl className="bx-fault-list">
        {faultCodes.map((f) => (
          <div key={f.code}>
            <dt>{f.code}</dt>
            <dd>{f[locale]}</dd>
          </div>
        ))}
      </dl>
      <p>
        {locale === 'nl'
          ? 'Laat interne controles en werken aan gas, verbranding en elektriciteit aan een bevoegde technieker over.'
          : locale === 'fr'
            ? 'Confiez tout contrôle interne et toute intervention gaz, combustion ou électricité à un technicien agréé.'
            : 'Leave internal checks and gas, combustion and electrical work to a qualified technician.'}
      </p>
      <a href={faultSource} target="_blank" rel="noopener noreferrer">
        {locale === 'nl'
          ? 'Officieel Bulex-codeoverzicht (FR)'
          : locale === 'fr'
            ? 'Référence officielle des codes erreur Bulex'
            : 'Official Bulex code reference (FR)'}{' '}
        ↗
      </a>
    </section>
  );
}
