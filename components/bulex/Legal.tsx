import CookieSettingsButton from '@/components/bulex/CookieSettingsButton';
import EmailLink from '@/components/bulex/EmailLink';
import Link from '@/components/bulex/BulexLink';
import { BULEX_MAPS_URL, getBusinessAddress } from '@/config/bulex/address';
import content from '@/config/bulex/legal-content.json';
import { href, type BulexLocale, type PageKey } from '@/config/bulex/routes';

const sources: Record<string, [string, string][]> = {
  privacy: [
    ['Belgian Data Protection Authority', 'https://www.dataprotectionauthority.be/'],
    ['European Commission — data protection', 'https://commission.europa.eu/law/law-topic/data-protection/information-individuals_en'],
  ],
  cookies: [
    ['APD/GBA — cookies', 'https://www.autoriteprotectiondonnees.be/cookies-et-autres-traceurs'],
    ['Google EU user consent policy', 'https://www.google.com/about/company/user-consent-policy/'],
  ],
  consumer: [
    ['ConsumerConnect — consumer rights', 'https://consumerconnect.be/'],
    ['Belgian Consumer Mediation Service', 'https://consumerombudsman.be/'],
  ],
};

export default function Legal({ locale, page }: { locale: BulexLocale; page: PageKey }) {
  const nl = locale === 'nl';
  const fr = locale === 'fr';
  const company = process.env.BULEX_COMPANY_NAME;
  const number = (process.env.BULEX_VAT_NUMBER || process.env.BULEX_COMPANY_NUMBER || '').trim();
  const address = getBusinessAddress(locale);
  const email = process.env.NEXT_PUBLIC_SUPPORT_EMAIL;
  const sections = (content as Record<string, Record<BulexLocale, { title: string; text: string }[]>>)[page]?.[locale] || [];

  return (
    <article className="bx-prose bx-legal">
      <p className="bx-legal-date">
        {nl ? 'Laatst bijgewerkt' : fr ? 'Dernière mise à jour' : 'Last updated'}: 27 November 2026
      </p>
      {page === 'legal' ? (
        <>
          <h2>{nl ? 'Exploitant en contact' : fr ? 'Exploitant et contact' : 'Operator and contact'}</h2>
          <p>
            {nl
              ? 'Bulex Plombier is de handelsnaam van deze website voor verwarming en sanitair. De juridische exploitant en zakelijke contactgegevens worden hieronder vermeld wanneer zij door de onderneming zijn geconfigureerd.'
              : fr
                ? 'Bulex Plombier est le nom commercial de ce site dédié au chauffage et à la plomberie. Les mentions d’identification légale et le numéro de TVA figurent ci-dessous.'
                : 'Bulex Plombier is the website trading name for heating and plumbing services. The legal operator and business contact details appear below when configured by the business.'}
          </p>
          <dl>
            {company && (
              <>
                <dt>{nl ? 'Juridische naam' : fr ? 'Raison sociale' : 'Legal name'}</dt>
                <dd>{company}</dd>
              </>
            )}
            <dt>{nl ? 'KBO-/btw-nummer' : fr ? 'Numéro d’entreprise / TVA' : 'Enterprise/VAT number'}</dt>
            <dd>
              {number ||
                (nl
                  ? 'BE 0XXX.XXX.XXX (wordt binnenkort aangevuld via BULEX_VAT_NUMBER)'
                  : fr
                    ? 'BE 0XXX.XXX.XXX (à compléter via BULEX_VAT_NUMBER)'
                    : 'BE 0XXX.XXX.XXX (to be added via BULEX_VAT_NUMBER)')}
            </dd>
            {address && (
              <>
                <dt>{nl ? 'Vestigingsadres' : fr ? 'Adresse du siège' : 'Business address'}</dt>
                <dd>
                  <a href={BULEX_MAPS_URL} target="_blank" rel="noopener noreferrer">
                    {address}
                  </a>
                </dd>
              </>
            )}
            {email && (
              <>
                <dt>{nl ? 'Zakelijke e-mail' : fr ? 'E-mail professionnel' : 'Business email'}</dt>
                <dd>
                  <EmailLink email={email} />
                </dd>
              </>
            )}
          </dl>
          {!(company && number && address && email) && (
            <p className="bx-legal-incomplete">
              {nl
                ? 'De bedrijfsidentificatie is nog niet volledig gepubliceerd. Vraag vóór een opdracht de juridische naam, het adres en ondernemingsnummer aan het team.'
                : fr
                  ? 'L’identification complète de l’entreprise est en cours de publication. Demandez la raison sociale, l’adresse et le numéro d’entreprise à notre équipe avant toute commande.'
                  : 'The business identification has not yet been fully published. Ask the team for the legal name, address and enterprise number before commissioning work.'}
            </p>
          )}
          <h2>{nl ? 'Fabrikant en dienstverlening' : fr ? 'Fabricant et prestataire' : 'Manufacturer and service provider'}</h2>
          <p>
            {nl
              ? 'Bulex is het toestellenmerk van de fabrikant. Deze website behandelt aanvragen voor partnerdiensten en is geen fabrikantportaal. Garantievoorwaarden worden per toestel gecontroleerd; fabrikantgarantie en eventuele garantie op de uitgevoerde werken zijn verschillende zaken.'
              : fr
                ? 'Bulex est la marque d’appareils du fabricant. Ce site traite les demandes de services partenaire et n’est pas le portail officiel du fabricant. Les conditions de garantie fabricant et la garantie sur les travaux sont distinctes.'
                : 'Bulex is the manufacturer’s appliance brand. This website handles partner-service enquiries and is not the manufacturer’s portal. Warranty terms must be checked per appliance; manufacturer warranties and any warranty on work are separate matters.'}
          </p>
        </>
      ) : (
        sections.map((s) => (
          <section key={s.title}>
            <h2>{s.title}</h2>
            <p>{s.text}</p>
          </section>
        ))
      )}
      {page === 'cookies' && (
        <section>
          <h2>{nl ? 'Uw cookievoorkeuren' : fr ? 'Vos préférences de cookies' : 'Your cookie preferences'}</h2>
          <CookieSettingsButton locale={locale} />
        </section>
      )}
      {sources[page] && (
        <>
          <h2>{nl ? 'Officiële informatie' : fr ? 'Informations officielles' : 'Official information'}</h2>
          <ul>
            {sources[page].map(([label, url]) => (
              <li key={url}>
                <a href={url} target="_blank" rel="noopener noreferrer">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
      <h2>{nl ? 'Vragen of een verzoek' : fr ? 'Questions ou demande' : 'Questions or a request'}</h2>
      <p>
        <Link href={href(locale, 'contact')}>
          {nl ? 'Contacteer ons team' : fr ? 'Contacter notre équipe' : 'Contact our team'}
        </Link>
      </p>
      <nav className="bx-editorial-links">
        {(['privacy', 'cookies', 'consumer', 'legal', 'accessibility'] as const)
          .filter((k) => k !== page)
          .map((k) => (
            <Link key={k} href={href(locale, k)}>
              {
                {
                  privacy: nl ? 'Privacybeleid' : fr ? 'Confidentialité' : 'Privacy policy',
                  cookies: nl ? 'Cookiebeleid' : fr ? 'Politique cookies' : 'Cookie policy',
                  consumer: nl ? 'Consumenteninformatie' : fr ? 'Informations consommateur' : 'Consumer information',
                  legal: nl ? 'Juridische informatie' : fr ? 'Mentions légales' : 'Legal information',
                  accessibility: nl ? 'Toegankelijkheid' : fr ? 'Accessibilité' : 'Accessibility',
                }[k]
              }
            </Link>
          ))}
      </nav>
    </article>
  );
}
