import Head from 'next/head';
import { profile } from '../../content/profile';
import {
  defaultLocale,
  localePath,
  locales,
  type Locale,
} from '../../i18n/config';
import useT, { useLocale } from '../../i18n/useT';

const ogLocales: Record<Locale, string> = {
  'pt-BR': 'pt_BR',
  en: 'en_US',
  es: 'es_ES',
  ja: 'ja_JP',
};

function absoluteUrl(locale: Locale, path: string): string {
  const localized = localePath(locale, path);
  // Next serves /en, not /en/.
  return `${profile.siteUrl}${localized === '/' ? '/' : localized.replace(/\/$/, '')}`;
}

interface SeoProps {
  title: string;
  /** Path without the locale prefix. */
  path: string;
  /** Alternative layouts: reachable by URL only, kept out of search results. */
  noindex?: boolean;
}

/** Title, search-engine tags and link preview (LinkedIn, WhatsApp, X...). */
export default function Seo({ title, path, noindex = false }: SeoProps) {
  const t = useT();
  const locale = useLocale();
  const url = absoluteUrl(locale, path);
  const image = `${profile.siteUrl}/og/${locale}.jpg`;
  const description = t.meta.glassDescription;

  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.fullName,
    alternateName: `${profile.firstName} ${profile.lastName}`,
    url: `${profile.siteUrl}/`,
    jobTitle: t.hero.kicker,
    sameAs: [profile.linkedin, profile.github],
  };

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Felipe Monteiro" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:locale" content={ogLocales[locale]} />
      <meta property="og:image" content={image} />
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={title} />
      <meta name="twitter:card" content="summary_large_image" />
      {noindex && <meta name="robots" content="noindex" />}
      {!noindex && <link rel="canonical" href={url} />}
      {!noindex &&
        locales.map((item) => (
          <link
            key={item}
            rel="alternate"
            hrefLang={item}
            href={absoluteUrl(item, path)}
          />
        ))}
      {!noindex && (
        <link
          key="x-default"
          rel="alternate"
          hrefLang="x-default"
          href={absoluteUrl(defaultLocale, path)}
        />
      )}
      {!noindex && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
      )}
    </Head>
  );
}
