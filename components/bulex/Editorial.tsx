import Link from '@/components/bulex/BulexLink';
import content from '@/config/bulex/editorial.json';
import { href, type BulexLocale } from '@/config/bulex/routes';

export default function Editorial({
  locale,
  topic,
  compact = false,
}: {
  locale: BulexLocale;
  topic: string;
  compact?: boolean;
}) {
  const blocks = (content as Record<string, Record<BulexLocale, { title: string; text: string }[]>>)[topic]?.[locale];
  if (!blocks) return null;
  return (
    <div className={compact ? 'bx-editorial bx-prose' : 'bx-editorial'}>
      <div className={compact ? '' : 'bx-editorial-grid'}>
        {blocks.map((block, i) => (
          <section key={block.title} className="bx-editorial-block">
            <span className="bx-editorial-number">{String(i + 1).padStart(2, '0')}</span>
            <h2>{block.title}</h2>
            <p>{block.text}</p>
          </section>
        ))}
      </div>
      <nav
        className="bx-editorial-links"
        aria-label={
          locale === 'en'
            ? 'Explore related information'
            : locale === 'fr'
              ? 'Informations complémentaires'
              : 'Gerelateerde informatie'
        }
      >
        <Link href={href(locale, 'services')}>
          {locale === 'en'
            ? 'Compare heating and plumbing services'
            : locale === 'fr'
              ? 'Comparer nos services de chauffage et plomberie'
              : 'Vergelijk verwarming en sanitair'}
        </Link>
        <Link href={href(locale, 'solutions')}>
          {locale === 'en'
            ? 'Explore Bulex equipment'
            : locale === 'fr'
              ? 'Découvrir les appareils Bulex'
              : 'Ontdek Bulex-toestellen'}
        </Link>
        <Link href={href(locale, 'booking')}>
          {locale === 'en'
            ? 'Discuss your installation'
            : locale === 'fr'
              ? 'Discuter de votre installation'
              : 'Bespreek uw installatie'}
        </Link>
      </nav>
    </div>
  );
}
