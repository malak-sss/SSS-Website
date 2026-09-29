import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { LanguageProvider, translateValue } from './i18n/LanguageContext.jsx';
import {
  getAbsoluteUrl,
  getRouteLanguage,
  getSiteRoute,
  localizeInternalHref,
  SITE_NAMES,
  SITE_ORIGIN,
  SITE_ROUTES,
  SOCIAL_IMAGES,
} from './routing/siteRoutes.js';
import { getStructuredData } from './seo/structuredData.js';

const TRANSLATABLE_ATTRIBUTES = ['aria-label', 'placeholder', 'title', 'alt'];
const VOID_ELEMENTS = new Set([
  'area',
  'base',
  'br',
  'col',
  'embed',
  'hr',
  'img',
  'input',
  'link',
  'meta',
  'param',
  'source',
  'track',
  'wbr',
]);
const NOT_FOUND = {
  titles: {
    en: 'Page Not Found',
    ar: 'الصفحة غير موجودة',
  },
  descriptions: {
    en: 'The requested page could not be found on the Salahuddin Softtech Solutions website.',
    ar: 'تعذر العثور على الصفحة المطلوبة في موقع صلاح الدين سوفتك سوليوشنس.',
  },
};

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function decodeHtml(value) {
  return String(value)
    .replaceAll('&nbsp;', '\u00a0')
    .replaceAll('&quot;', '"')
    .replaceAll('&#x27;', "'")
    .replaceAll('&#39;', "'")
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&amp;', '&');
}

function transformAttribute(tag, attribute, transform) {
  const expression = new RegExp(`(\\s${attribute}=)(["'])(.*?)\\2`, 'i');
  return tag.replace(expression, (match, prefix, quote, value) => {
    const transformed = transform(decodeHtml(value));
    return `${prefix}${quote}${escapeHtml(transformed)}${quote}`;
  });
}

function translateStaticMarkup(markup, language) {
  const tokens = markup.split(/(<[^>]+>)/g);
  const noTranslateStack = [];
  let noTranslateDepth = 0;

  return tokens
    .map((token) => {
      if (!token.startsWith('<')) {
        if (language !== 'ar' || noTranslateDepth > 0 || !token.trim()) return token;
        return escapeHtml(translateValue(decodeHtml(token), language));
      }

      if (token.startsWith('<!--') || token.startsWith('<!')) return token;

      const closingMatch = token.match(/^<\s*\/\s*([a-z0-9-]+)/i);
      if (closingMatch) {
        const inheritedNoTranslate = noTranslateStack.pop();
        if (inheritedNoTranslate) noTranslateDepth -= 1;
        return token;
      }

      const openingMatch = token.match(/^<\s*([a-z0-9-]+)/i);
      if (!openingMatch) return token;

      const tagName = openingMatch[1].toLowerCase();
      const ownsNoTranslate = /\sdata-no-translate(?:\s|=|>)/i.test(token);
      const isVoid = VOID_ELEMENTS.has(tagName) || /\/\s*>$/.test(token);

      let transformed = token;
      if (/^<\s*a\b/i.test(transformed)) {
        transformed = transformAttribute(transformed, 'href', (href) =>
          localizeInternalHref(href, language),
        );
      }

      if (language === 'ar' && noTranslateDepth === 0 && !ownsNoTranslate) {
        TRANSLATABLE_ATTRIBUTES.forEach((attribute) => {
          transformed = transformAttribute(transformed, attribute, (value) =>
            translateValue(value, language),
          );
        });
      }

      if (!isVoid) {
        noTranslateStack.push(ownsNoTranslate);
        if (ownsNoTranslate) noTranslateDepth += 1;
      }

      return transformed;
    })
    .join('');
}

export const prerenderRoutes = SITE_ROUTES.flatMap((route) =>
  Object.values(route.paths),
);
export const sitemapRoutes = SITE_ROUTES;
export const siteOrigin = SITE_ORIGIN;

export function render(pathname) {
  const language = getRouteLanguage(pathname);
  const markup = renderToString(
    <LanguageProvider pathname={pathname}>
      <App pathname={pathname} />
    </LanguageProvider>,
  );

  return {
    html: translateStaticMarkup(markup, language),
    language,
  };
}

export function renderHead(pathname) {
  const route = getSiteRoute(pathname)?.route;
  const language = getRouteLanguage(pathname);
  const title = route?.titles[language] ?? NOT_FOUND.titles[language];
  const description =
    route?.descriptions[language] ?? NOT_FOUND.descriptions[language];
  const fullTitle = `${title} | ${SITE_NAMES[language]}`;
  const tags = [
    `<title>${escapeHtml(fullTitle)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" data-sss-route-meta>`,
  ];

  if (!route) {
    tags.push('<meta name="robots" content="noindex, follow" data-sss-route-meta>');
    return tags.join('\n    ');
  }

  const canonicalUrl = getAbsoluteUrl(route.paths[language]);
  const englishUrl = getAbsoluteUrl(route.paths.en);
  const arabicUrl = getAbsoluteUrl(route.paths.ar);
  const locale = language === 'ar' ? 'ar_BH' : 'en_BH';
  const alternateLocale = language === 'ar' ? 'en_BH' : 'ar_BH';

  tags.push(
    '<meta name="robots" content="index, follow, max-image-preview:large" data-sss-route-meta>',
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" data-sss-route-meta>`,
    `<link rel="alternate" hreflang="en-BH" href="${escapeHtml(englishUrl)}" data-sss-route-meta>`,
    `<link rel="alternate" hreflang="ar-BH" href="${escapeHtml(arabicUrl)}" data-sss-route-meta>`,
    `<link rel="alternate" hreflang="x-default" href="${escapeHtml(englishUrl)}" data-sss-route-meta>`,
    '<meta property="og:type" content="website" data-sss-route-meta>',
    `<meta property="og:site_name" content="${escapeHtml(SITE_NAMES[language])}" data-sss-route-meta>`,
    `<meta property="og:title" content="${escapeHtml(fullTitle)}" data-sss-route-meta>`,
    `<meta property="og:description" content="${escapeHtml(description)}" data-sss-route-meta>`,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" data-sss-route-meta>`,
    `<meta property="og:locale" content="${locale}" data-sss-route-meta>`,
    `<meta property="og:locale:alternate" content="${alternateLocale}" data-sss-route-meta>`,
    `<meta property="og:image" content="${escapeHtml(SOCIAL_IMAGES[language])}" data-sss-route-meta>`,
    `<meta property="og:image:alt" content="${escapeHtml(SITE_NAMES[language])}" data-sss-route-meta>`,
    '<meta name="twitter:card" content="summary" data-sss-route-meta>',
    `<meta name="twitter:title" content="${escapeHtml(fullTitle)}" data-sss-route-meta>`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" data-sss-route-meta>`,
    `<meta name="twitter:image" content="${escapeHtml(SOCIAL_IMAGES[language])}" data-sss-route-meta>`,
    `<meta name="twitter:image:alt" content="${escapeHtml(SITE_NAMES[language])}" data-sss-route-meta>`,
  );

  const structuredData = getStructuredData(route, language);
  if (structuredData) {
    const json = JSON.stringify(structuredData).replaceAll('<', '\\u003c');
    tags.push(
      `<script type="application/ld+json" data-sss-route-meta>${json}</script>`,
    );
  }

  return tags.join('\n    ');
}
