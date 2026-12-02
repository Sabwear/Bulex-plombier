import EmailLink from '@/components/bulex/EmailLink';
import { SOCIAL_LINKS } from '@/config/social-links';
import { BULEX_MAPS_URL, getBusinessAddress } from '@/config/bulex/address';
import Link from '@/components/bulex/BulexLink';
import Image from 'next/image';
import {
  CalendarDays,
  Phone,
  ChevronRight,
  Check,
  ShieldCheck,
  ClipboardCheck,
  MessagesSquare,
  Wrench,
  CalendarCheck,
  Flame,
  Heater,
  Droplets,
  Siren,
  MapPin,
  Bird,
  Instagram,
  Facebook,
  Linkedin,
} from 'lucide-react';
import { copy, getServices, getSolutions } from '@/config/bulex/content';
import { href, type BulexLocale } from '@/config/bulex/routes';
import { getPublicPhoneDisplay, getPublicPhoneTelHref, getWhatsAppE164Digits } from '@/config/public-phone';

export function Actions({ locale, light = false }: { locale: BulexLocale; light?: boolean }) {
  const t = copy[locale];
  return (
    <div className="bx-actions">
      {getPublicPhoneTelHref() && (
        <a href={getPublicPhoneTelHref()} className={`bx-button bx-call-primary ${light ? 'bx-button-white' : ''}`}>
          <Phone size={20} />
          {getPublicPhoneDisplay()}
        </a>
      )}
      <Link href={href(locale, 'booking')} className={`bx-button bx-button-outline ${light ? 'bx-button-inverse' : ''}`}>
        <CalendarDays size={19} />
        {t.book}
      </Link>
    </div>
  );
}

export function CTA({ locale }: { locale: BulexLocale }) {
  const t = copy[locale];
  return (
    <section className="bx-cta" aria-labelledby="bx-contact-banner-title">
      <div className="bx-container bx-cta-inner">
        <Bird className="bx-cta-bird" aria-hidden="true" size={78} strokeWidth={1.3} />
        <div className="bx-cta-copy">
          <h2 id="bx-contact-banner-title">{t.ctaTitle}</h2>
          <p>{t.ctaText}</p>
        </div>
        <Actions locale={locale} light />
      </div>
    </section>
  );
}

export function Services({ locale, all = false }: { locale: BulexLocale; all?: boolean }) {
  const icons = [Wrench, CalendarCheck, Flame, Heater, Droplets, Siren, Droplets, Wrench];
  return (
    <div className={`bx-service-grid ${all ? 'bx-service-grid-all' : ''}`}>
      {getServices(locale)
        .slice(0, all ? 8 : 6)
        .map((s) => {
          const Icon = icons[s.index];
          return (
            <Link href={href(locale, 'services', s.slug)} key={s.slug} className="bx-service-card">
              <Icon size={42} strokeWidth={1.6} />
              <h3>{s.title}</h3>
              {all && <p>{s.short}</p>}
              <ChevronRight className="bx-card-arrow" size={18} />
            </Link>
          );
        })}
    </div>
  );
}

export function Solutions({ locale }: { locale: BulexLocale }) {
  const t = copy[locale];
  return (
    <div className="bx-solution-grid">
      {getSolutions(locale).map((s) => (
        <Link href={href(locale, 'solutions', s.slug)} key={s.slug} className="bx-solution-card">
          <div className="bx-solution-photo">
            <Image
              src={`/bulex/${s.index === 0 ? 'brand-boiler' : s.index === 2 ? 'brand-water-heater' : s.image}.webp`}
              alt={`Bulex ${s.title}`}
              fill
              sizes="(max-width: 700px) 40vw, 180px"
            />
          </div>
          <div>
            <h3>{s.title}</h3>
            <p>{s.short}</p>
            <span>
              {t.discover} <ChevronRight size={16} />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function Partner({ locale }: { locale: BulexLocale }) {
  const t = copy[locale];
  return (
    <div className="bx-partner-grid">
      <div className="bx-partner-photo">
        <Image
          src="/bulex/brand-technician.webp"
          alt={
            locale === 'nl'
              ? 'Een verwarmingsmonteur inspecteert een ketel'
              : locale === 'fr'
                ? 'Un chauffagiste inspecte une chaudière Bulex'
                : 'A heating technician inspecting a boiler'
          }
          fill
          sizes="(max-width: 700px) 90vw, 390px"
        />
      </div>
      <div className="bx-partner-copy">
        <h2>{t.partnerTitle}</h2>
        <p>{t.partnerText}</p>
        <div className="bx-credentials">
          {[ShieldCheck, ClipboardCheck, MessagesSquare].map((Icon, i) => (
            <span key={i}>
              <Icon size={31} />
              <strong>{t.credentials[i]}</strong>
            </span>
          ))}
        </div>
      </div>
      <div className="bx-partner-product">
        <Image
          src="/bulex/brand-boiler.webp"
          alt={
            locale === 'en'
              ? 'Illustration of a Bulex boiler'
              : locale === 'fr'
                ? 'Illustration d’une chaudière Bulex'
                : 'Illustratie van een Bulex-ketel'
          }
          fill
          sizes="(max-width: 700px) 50vw, 260px"
        />
      </div>
    </div>
  );
}

export function FAQ({ locale }: { locale: BulexLocale }) {
  const t = copy[locale];
  return (
    <div className="bx-faq">
      {t.faqItems.map(([q, a]) => (
        <details key={q}>
          <summary>
            {q}
            <ChevronRight size={18} />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}

export function Process({ locale }: { locale: BulexLocale }) {
  const t = copy[locale];
  return (
    <>
      <div className="bx-section-heading">
        <h2>{t.process}</h2>
      </div>
      <div className="bx-process-grid">
        {t.steps.map(([title, text], i) => (
          <article key={title}>
            <span className="bx-step-number">0{i + 1}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </>
  );
}

export function Footer({ locale }: { locale: BulexLocale }) {
  const t = copy[locale];
  const email = process.env.NEXT_PUBLIC_SUPPORT_EMAIL;
  const vat = (process.env.BULEX_VAT_NUMBER || process.env.BULEX_COMPANY_NUMBER || '').trim();
  const vatLabel = locale === 'nl' ? 'BTW' : locale === 'fr' ? 'TVA' : 'VAT';
  const vatPlaceholder = locale === 'nl' ? 'BE 0XXX.XXX.XXX (in te vullen)' : locale === 'fr' ? 'BE 0XXX.XXX.XXX (à compléter)' : 'BE 0XXX.XXX.XXX (to be added)';

  return (
    <footer className="bx-footer">
      <div className="bx-container">
        <div className="bx-footer-grid">
          <div className="bx-footer-brand">
            <Link className="bx-logo" href={href(locale, 'home')}>
              <Image
                src={locale === 'nl' ? '/bulex/loodgieter-logo.webp' : '/bulex/plombier-logo.webp'}
                width={660}
                height={220}
                alt={locale === 'nl' ? 'Bulex Loodgieter' : 'Bulex Plombier'}
              />
            </Link>
            <p>{t.footerText}</p>
            <p style={{ fontSize: '0.85rem', opacity: 0.85, marginTop: 8 }}>
              {vatLabel}: {vat || vatPlaceholder}
            </p>
          </div>
          <div>
            <h3>{t.nav[1]}</h3>
            {getServices(locale).map((s) => (
              <Link key={s.slug} href={href(locale, 'services', s.slug)}>
                {s.title}
              </Link>
            ))}
          </div>
          <div>
            <h3>{t.nav[2]}</h3>
            {getSolutions(locale).map((s) => (
              <Link key={s.slug} href={href(locale, 'solutions', s.slug)}>
                {s.title}
              </Link>
            ))}
            <Link href={href(locale, 'blog')}>
              {locale === 'nl' ? 'Blog & advies' : locale === 'fr' ? 'Conseils & guides' : 'Blog & advice'}
            </Link>
          </div>
          <div>
            <h3>{t.about}</h3>
            <Link href={href(locale, 'about')}>{t.about}</Link>
            <Link href={href(locale, 'credentials')}>{t.partner}</Link>
            <Link href={href(locale, 'areas')}>{t.areasTitle}</Link>
            <Link href={href(locale, 'faq')}>{t.faq}</Link>
            <Link href={href(locale, 'reviews')}>
              {locale === 'en' ? 'Customer reviews' : locale === 'fr' ? 'Avis clients' : 'Klantervaringen'}
            </Link>
          </div>
          <div>
            <h3>Contact</h3>
            <Link href={href(locale, 'contact')}>
              {locale === 'nl' ? 'Contact en aanvraag' : locale === 'fr' ? 'Contact & devis' : 'Contact & enquiries'}
            </Link>
            {getPublicPhoneTelHref() && (
              <a href={getPublicPhoneTelHref()}>
                <Phone size={15} />
                {getPublicPhoneDisplay()}
              </a>
            )}
            {email && <EmailLink email={email} />}
            {getWhatsAppE164Digits() && (
              <a href={`https://wa.me/${getWhatsAppE164Digits()}`} target="_blank" rel="noopener noreferrer">
                <Image src="/icons/plumbing-elements/whatsapp.svg" alt="" width={15} height={15} />
                WhatsApp
              </a>
            )}
            <a href={BULEX_MAPS_URL} target="_blank" rel="noopener noreferrer">
              <MapPin size={15} />
              {getBusinessAddress(locale)}
            </a>
            <div className="bx-socials">
              {[
                { key: 'instagram', Icon: Instagram },
                { key: 'facebook', Icon: Facebook },
                { key: 'linkedin', Icon: Linkedin },
              ].map(({ key, Icon }) => {
                const url = SOCIAL_LINKS[key as 'instagram' | 'facebook' | 'linkedin'];
                return url && /^https:\/\//.test(url) ? (
                  <a key={key} href={url} aria-label={key[0] + key.slice(1).toLowerCase()} target="_blank" rel="noopener noreferrer">
                    <Icon size={19} />
                  </a>
                ) : null;
              })}
            </div>
          </div>
        </div>
        <div className="bx-footer-bottom">
          <span>
            © {new Date().getFullYear()} Bulex Plombier. {t.rights} · created by{' '}
            <a href="https://ranber.com" target="_blank" rel="noopener noreferrer" className="bx-footer-credit">
              Ranber Agency
            </a>
          </span>
          <div>
            <Link href={href(locale, 'privacy')}>{t.privacy}</Link>
            <Link href={href(locale, 'terms')}>{t.terms}</Link>
            <Link href={href(locale, 'cookies')}>{t.cookies}</Link>
            <Link href={href(locale, 'legal')}>{t.legal}</Link>
            <Link href={href(locale, 'consumer')}>
              {locale === 'en' ? 'Consumer information' : locale === 'fr' ? 'Informations consommateur' : 'Consumenteninformatie'}
            </Link>
            <Link href={href(locale, 'accessibility')}>
              {locale === 'en' ? 'Accessibility' : locale === 'fr' ? 'Accessibilité' : 'Toegankelijkheid'}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="bx-checklist">
      {items.map((item) => (
        <li key={item}>
          <Check size={18} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
