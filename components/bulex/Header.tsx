'use client';
import Link from '@/components/bulex/BulexLink';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState, useRef } from 'react';
import { ShieldCheck, Phone, ChevronDown, ChevronRight } from 'lucide-react';
import { copy, getServices, getSolutions } from '@/config/bulex/content';
import { href, alternatePath, type BulexLocale, type PageKey } from '@/config/bulex/routes';
import { localeCookie } from '@/config/bulex/language';
import { getPublicPhoneDisplay, getPublicPhoneTelHref } from '@/config/public-phone';

export function Logo({ locale }: { locale: BulexLocale }) {
  const nl = locale === 'nl';
  return (
    <Link href={href(locale, 'home')} className="bx-logo" aria-label={nl ? 'Bulex Loodgieter' : 'Bulex Plombier'}>
      <Image
        src={nl ? '/bulex/loodgieter-logo.webp' : '/bulex/plombier-logo.webp'}
        width={660}
        height={220}
        alt={nl ? 'Bulex Loodgieter' : 'Bulex Plombier'}
        priority
      />
    </Link>
  );
}

export default function Header({ locale }: { locale: BulexLocale }) {
  const t = copy[locale];
  const path = usePathname() || (locale === 'nl' ? '/' : `/${locale}`);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [path]);

  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        if (document.getElementById('mobile-navigation')?.contains(document.activeElement)) {
          menuButton.current?.focus();
        }
      }
    };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, []);

  const keys: PageKey[] = ['home', 'services', 'solutions', 'areas', 'blog', 'contact'];
  const blogLabel = locale === 'nl' ? 'Blog & advies' : locale === 'fr' ? 'Conseils & guides' : 'Blog & advice';

  return (
    <>
      <a href="#main-content" className="bx-skip">
        {t.skip}
      </a>
      <header className="bx-header">
        <div className="bx-top">
          <div className="bx-container bx-top-inner">
            <span className="bx-partner-label">
              <ShieldCheck size={16} />
              {t.partner}
            </span>
            <nav
              className="bx-utility-nav"
              aria-label={locale === 'en' ? 'Useful links' : locale === 'fr' ? 'Liens utiles' : 'Handige links'}
            >
              <Link href={href(locale, 'about')}>{t.about}</Link>
              <Link href={href(locale, 'blog')}>{t.advice}</Link>
              <Link href={href(locale, 'faq')}>{t.faq}</Link>
            </nav>
            {getPublicPhoneTelHref() && (
              <a className="bx-phone" href={getPublicPhoneTelHref()}>
                <Phone size={15} />
                {getPublicPhoneDisplay()}
              </a>
            )}
            <div className="bx-languages" aria-label={locale === 'nl' ? 'Taal' : locale === 'fr' ? 'Langue' : 'Language'}>
              {(['nl', 'fr', 'en'] as const).map((l) => (
                <Link
                  key={l}
                  href={alternatePath(path, l)}
                  hrefLang={l === 'nl' ? 'nl-BE' : l === 'fr' ? 'fr-BE' : 'en-BE'}
                  onClick={() => {
                    document.cookie = `${localeCookie}=${l}; Path=/; Max-Age=15552000; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}`;
                  }}
                  aria-current={l === locale ? 'page' : undefined}
                >
                  {l.toUpperCase()}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="bx-container bx-main-header">
          <div className="bx-brand-lockup">
            <Logo locale={locale} />
            <Image
              className="bx-flanders-badge"
              src="/bulex/flanders.webp"
              width={56}
              height={56}
              alt={locale === 'nl' ? 'Vlaamse Leeuw' : locale === 'fr' ? 'Lion des Flandres' : 'Lion of Flanders'}
              priority
            />
          </div>
          <nav
            className="bx-desktop-nav"
            aria-label={locale === 'nl' ? 'Hoofdnavigatie' : locale === 'fr' ? 'Navigation principale' : 'Main navigation'}
          >
            {keys.map((key, i) => (
              <div key={key} className="bx-nav-item">
                <Link
                  className={
                    path === href(locale, key) || (key !== 'home' && path.startsWith(href(locale, key))) ? 'active' : ''
                  }
                  href={href(locale, key)}
                >
                  {key === 'blog' ? blogLabel : t.nav[i]}
                  {(key === 'services' || key === 'solutions') && <ChevronDown size={13} />}
                </Link>
                {(key === 'services' || key === 'solutions') && (
                  <div className="bx-dropdown">
                    {(key === 'services' ? getServices(locale) : getSolutions(locale)).map((s) => (
                      <Link key={s.slug} href={href(locale, key, s.slug)}>
                        {s.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          {getPublicPhoneTelHref() && (
            <a
              href={getPublicPhoneTelHref()}
              className="bx-button bx-header-cta"
              aria-label={
                locale === 'nl' ? 'Bel de loodgieter' : locale === 'fr' ? 'Appeler le plombier' : 'Call the plumber'
              }
            >
              <Phone size={20} />
              <span>{getPublicPhoneDisplay()}</span>
            </a>
          )}
          <button
            ref={menuButton}
            className={`bx-menu-button ${open ? 'is-open' : ''}`}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? t.close : t.menu}
            onClick={() => setOpen(!open)}
          >
            <span className="bx-menu-glyph" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
        <div className={`bx-mobile-menu-shell ${open ? 'is-open' : ''}`} inert={!open} aria-hidden={!open}>
          <div className="bx-mobile-menu-clip">
            <nav id="mobile-navigation" className="bx-mobile-nav" aria-label={t.menu}>
              {keys.map((key, i) => (
                <Link
                  key={key}
                  onClick={() => setOpen(false)}
                  aria-current={path === href(locale, key) ? 'page' : undefined}
                  href={href(locale, key)}
                >
                  <span>{key === 'blog' ? blogLabel : t.nav[i]}</span>
                  <ChevronRight size={18} aria-hidden="true" />
                </Link>
              ))}
              {getPublicPhoneTelHref() && (
                <a className="bx-button" href={getPublicPhoneTelHref()}>
                  <Phone size={18} />
                  {getPublicPhoneDisplay()}
                </a>
              )}
              <Link href={href(locale, 'booking')}>{t.book}</Link>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
