import Image from 'next/image';
import Link from '@/components/bulex/BulexLink';
import { Phone, Clock, ArrowRight } from 'lucide-react';
import { blogDate, blogReadTime, blogCategoryLabels, getPublishedBlogPosts, type BlogPost } from '@/config/bulex/blog';
import { getServices } from '@/config/bulex/content';
import { href, localizedCityName, type BulexLocale } from '@/config/bulex/routes';
import { getPublicPhoneTelHref, getPublicPhoneDisplay } from '@/config/public-phone';
import { getCityBySlug } from '@/data/city-data';

export default function BlogArticle({ locale, post }: { locale: BulexLocale; post: BlogPost }) {
  const nl = locale === 'nl';
  const fr = locale === 'fr';
  const service = getServices(locale)[post.service];
  const city = getCityBySlug('nl', post.area)!;
  const cityName = localizedCityName(city.slug, city.name, locale);
  const labels = blogCategoryLabels[locale] as Record<string, string>;
  const related = getPublishedBlogPosts()
    .filter((p) => p.id !== post.id)
    .slice(0, 3);

  return (
    <div className="bx-reading-layout">
      <article className="bx-reading-article">
        <div className="bx-reading-meta">
          <span className="bx-blog-tag">{labels[post.category]}</span>
          <time dateTime={post.publishAt}>{blogDate(post.publishAt, locale)}</time>
          <span>
            <Clock size={15} />
            {blogReadTime(post, locale)} min
          </span>
        </div>
        <p className="bx-reading-answer">{post.answer[locale]}</p>
        <div className="bx-reading-image">
          <Image src={'/bulex/' + post.image + '.webp'} alt={post.imageAlt[locale]} fill sizes="(max-width:800px) 90vw, 760px" priority />
        </div>
        <div className="bx-reading-summary">
          <h2>
            {nl
              ? 'Kort voorbereiden'
              : fr
                ? 'Avant de contacter un technicien'
                : 'Before you contact a technician'}
          </h2>
          <ul>
            {post.takeaways[locale].map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
        {post.sections.map((s, i) => (
          <section className="bx-reading-section" key={s.heading.en} id={'guide-section-' + i}>
            <h2>{s.heading[locale]}</h2>
            <p>{s.body[locale]}</p>
          </section>
        ))}
        <section className="bx-reading-section">
          <h2>
            {nl
              ? 'Van advies naar hulp voor uw woning'
              : fr
                ? 'Du conseil à l’intervention chez vous'
                : 'From guidance to help for your home'}
          </h2>
          <p>
            {nl
              ? 'Bespreek uw installatie via onze dienst '
              : fr
                ? 'Discutez de votre installation via notre service '
                : 'Discuss your installation through our '}
            <Link href={href(locale, 'services', service.slug)}>{service.title.toLowerCase()}</Link>
            {nl
              ? '. Bekijk ook onze lokale woninginformatie voor '
              : fr
                ? '. Consultez aussi nos informations locales pour '
                : '. See our local property information for '}
            <Link href={href(locale, 'areas', city.slug)}>{cityName}</Link>
            {nl ? ' en de beschikbare ' : fr ? ' et découvrez nos ' : ' and explore '}
            <Link href={href(locale, 'solutions')}>
              {nl ? 'Bulex-oplossingen' : fr ? 'solutions Bulex' : 'Bulex equipment options'}
            </Link>
            .
          </p>
        </section>
        <section className="bx-reading-sources">
          <h2>
            {nl
              ? 'Fabrikantdocumentatie'
              : fr
                ? 'Documentation fabricant'
                : 'Manufacturer references'}
          </h2>
          <p>
            {nl
              ? 'Gebruik voor uw toestel altijd de volledige referentie en de bijbehorende handleiding.'
              : fr
                ? 'Utilisez toujours la référence complète de votre appareil et sa notice officielle.'
                : 'Always use the complete appliance reference and the matching manual.'}
          </p>
          <ul>
            {post.sources.map((source, i) => (
              <li key={source}>
                <a href={source} target="_blank" rel="noopener noreferrer">
                  {i === 0
                    ? nl
                      ? 'Bulex: referentie bij dit onderwerp'
                      : fr
                        ? 'Bulex : référence officielle sur ce sujet'
                        : 'Bulex: topic reference'
                    : nl
                      ? 'Bulex: toesteldocumentatie'
                      : fr
                        ? 'Bulex : documentation appareil'
                        : 'Bulex: appliance documentation'}{' '}
                  ↗
                </a>
              </li>
            ))}
          </ul>
        </section>
        <div className="bx-reading-related">
          <h2>{nl ? 'Verder lezen' : fr ? 'À lire également' : 'Keep reading'}</h2>
          {related.map((p) => (
            <Link key={p.id} href={href(locale, 'blog', p.slug[locale])}>
              {p.title[locale]}
              <ArrowRight size={17} />
            </Link>
          ))}
        </div>
      </article>
      <aside className="bx-reading-sidebar">
        <nav aria-label={nl ? 'In dit artikel' : fr ? 'Dans ce guide' : 'In this guide'}>
          <h2>{nl ? 'In deze gids' : fr ? 'Dans ce guide' : 'In this guide'}</h2>
          {post.sections.map((s, i) => (
            <a key={s.heading.en} href={'#guide-section-' + i}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              {s.heading[locale]}
            </a>
          ))}
        </nav>
        <div className="bx-reading-call">
          <h2>{nl ? 'Hulp nodig?' : fr ? 'Besoin d’aide ?' : 'Need help?'}</h2>
          <p>
            {nl
              ? 'Vermeld model, foutcode en postcode wanneer u belt.'
              : fr
                ? 'Indiquez votre modèle, code erreur et code postal lors de l’appel.'
                : 'Have your model, fault code and postcode ready when calling.'}
          </p>
          {getPublicPhoneTelHref() && (
            <a className="bx-button" href={getPublicPhoneTelHref()}>
              <Phone size={19} />
              {getPublicPhoneDisplay()}
            </a>
          )}
        </div>
      </aside>
    </div>
  );
}
