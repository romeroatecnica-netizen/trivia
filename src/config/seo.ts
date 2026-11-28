import type {LangCode} from '../types/quiz';

export const CANONICAL_ORIGIN = 'https://blitzquizcue.bastelar.com';

export interface LanguageMeta {
  code: LangCode;
  label: string;
  nativeLabel: string;
  dir: 'ltr' | 'rtl';
  ogLocale: string;
}

export const SUPPORTED_LANGUAGES: LanguageMeta[] = [
  {code: 'en', label: 'English', nativeLabel: 'English', dir: 'ltr', ogLocale: 'en_US'},
  {code: 'es', label: 'Spanish', nativeLabel: 'Español', dir: 'ltr', ogLocale: 'es_ES'},
  {code: 'fr', label: 'French', nativeLabel: 'Français', dir: 'ltr', ogLocale: 'fr_FR'},
  {code: 'de', label: 'German', nativeLabel: 'Deutsch', dir: 'ltr', ogLocale: 'de_DE'},
  {code: 'pt', label: 'Portuguese', nativeLabel: 'Português', dir: 'ltr', ogLocale: 'pt_PT'},
  {code: 'ar', label: 'Arabic', nativeLabel: 'العربية', dir: 'rtl', ogLocale: 'ar_AR'},
  {code: 'hi', label: 'Hindi', nativeLabel: 'हिन्दी', dir: 'ltr', ogLocale: 'hi_IN'},
  {code: 'ru', label: 'Russian', nativeLabel: 'Русский', dir: 'ltr', ogLocale: 'ru_RU'},
  {code: 'zh', label: 'Chinese', nativeLabel: '中文', dir: 'ltr', ogLocale: 'zh_CN'},
  {code: 'ja', label: 'Japanese', nativeLabel: '日本語', dir: 'ltr', ogLocale: 'ja_JP'},
];

export const LANG_CODES: LangCode[] = SUPPORTED_LANGUAGES.map((item) => item.code);

export function isSupportedLang(value: string | null | undefined): value is LangCode {
  return Boolean(value && LANG_CODES.includes(value as LangCode));
}

export function getCanonicalUrl(lang: LangCode): string {
  return lang === 'en' ? `${CANONICAL_ORIGIN}/` : `${CANONICAL_ORIGIN}/?lang=${lang}`;
}

export function getLanguageMeta(lang: LangCode): LanguageMeta {
  return SUPPORTED_LANGUAGES.find((item) => item.code === lang) ?? SUPPORTED_LANGUAGES[0];
}

export interface DynamicSeoPayload {
  lang: LangCode;
  title: string;
  description: string;
  howToName: string;
  howToDescription: string;
  howToSteps: {name: string; text: string}[];
  faqs: {q: string; a: string}[];
}

function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, hreflang?: string): void {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) {
      el.setAttribute('hreflang', hreflang);
    }
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function applySeoToDocument(payload: DynamicSeoPayload): void {
  const meta = getLanguageMeta(payload.lang);
  const canonicalUrl = getCanonicalUrl(payload.lang);

  document.documentElement.lang = payload.lang;
  document.documentElement.dir = meta.dir;
  document.title = payload.title;

  upsertMeta('name', 'description', payload.description);
  upsertMeta('property', 'og:title', payload.title);
  upsertMeta('property', 'og:description', payload.description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:locale', meta.ogLocale);
  upsertMeta('name', 'twitter:title', payload.title);
  upsertMeta('name', 'twitter:description', payload.description);

  upsertLink('canonical', canonicalUrl);
  for (const item of SUPPORTED_LANGUAGES) {
    upsertLink('alternate', getCanonicalUrl(item.code), item.code);
  }
  upsertLink('alternate', `${CANONICAL_ORIGIN}/`, 'x-default');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: 'BlitzQuizCue',
        url: canonicalUrl,
        applicationCategory: 'GameApplication',
        genre: 'Trivia Quiz',
        operatingSystem: 'All',
        inLanguage: payload.lang,
        description: payload.description,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'HowTo',
        name: payload.howToName,
        description: payload.howToDescription,
        step: payload.howToSteps.map((step, idx) => ({
          '@type': 'HowToStep',
          position: idx + 1,
          name: step.name,
          text: step.text,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: payload.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
      },
    ],
  };

  let scriptEl = document.getElementById('blitzquizcue-jsonld') as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = 'blitzquizcue-jsonld';
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify(jsonLd);
}
