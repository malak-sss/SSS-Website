import {
  getAbsoluteUrl,
  SITE_NAMES,
  SOCIAL_IMAGES,
} from '../routing/siteRoutes.js';
import { getStructuredData } from './structuredData.js';

const MANAGED_ATTRIBUTE = 'data-sss-route-meta';
const NOT_FOUND_TITLES = {
  en: 'Page Not Found',
  ar: 'الصفحة غير موجودة',
};
const NOT_FOUND_DESCRIPTIONS = {
  en: 'The requested page could not be found on the Salahuddin Softtech Solutions website.',
  ar: 'تعذر العثور على الصفحة المطلوبة في موقع صلاح الدين سوفتك سوليوشنس.',
};

function appendMeta(attribute, name, content) {
  const element = document.createElement('meta');
  element.setAttribute(attribute, name);
  element.setAttribute('content', content);
  element.setAttribute(MANAGED_ATTRIBUTE, '');
  document.head.appendChild(element);
}

function appendLink(rel, href, hreflang) {
  const element = document.createElement('link');
  element.setAttribute('rel', rel);
  element.setAttribute('href', href);
  if (hreflang) element.setAttribute('hreflang', hreflang);
  element.setAttribute(MANAGED_ATTRIBUTE, '');
  document.head.appendChild(element);
}

function appendStructuredData(data) {
  if (!data) return;

  const element = document.createElement('script');
  element.type = 'application/ld+json';
  element.textContent = JSON.stringify(data).replaceAll('<', '\\u003c');
  element.setAttribute(MANAGED_ATTRIBUTE, '');
  document.head.appendChild(element);
}

export function syncDocumentMetadata(routeMatch, language) {
  document.head
    .querySelectorAll(`[${MANAGED_ATTRIBUTE}]`)
    .forEach((element) => element.remove());

  const route = routeMatch?.route;
  const title = route?.titles[language] ?? NOT_FOUND_TITLES[language];
  const description = route?.descriptions[language] ?? NOT_FOUND_DESCRIPTIONS[language];
  const fullTitle = `${title} | ${SITE_NAMES[language]}`;

  document.title = fullTitle;
  appendMeta('name', 'description', description);

  if (!route) {
    appendMeta('name', 'robots', 'noindex, follow');
    return;
  }

  const canonicalUrl = getAbsoluteUrl(route.paths[language]);
  const englishUrl = getAbsoluteUrl(route.paths.en);
  const arabicUrl = getAbsoluteUrl(route.paths.ar);
  const locale = language === 'ar' ? 'ar_BH' : 'en_BH';
  const alternateLocale = language === 'ar' ? 'en_BH' : 'ar_BH';

  appendMeta('name', 'robots', 'index, follow, max-image-preview:large');
  appendLink('canonical', canonicalUrl);
  appendLink('alternate', englishUrl, 'en-BH');
  appendLink('alternate', arabicUrl, 'ar-BH');
  appendLink('alternate', englishUrl, 'x-default');

  appendMeta('property', 'og:type', 'website');
  appendMeta('property', 'og:site_name', SITE_NAMES[language]);
  appendMeta('property', 'og:title', fullTitle);
  appendMeta('property', 'og:description', description);
  appendMeta('property', 'og:url', canonicalUrl);
  appendMeta('property', 'og:locale', locale);
  appendMeta('property', 'og:locale:alternate', alternateLocale);
  appendMeta('property', 'og:image', SOCIAL_IMAGES[language]);
  appendMeta('property', 'og:image:alt', SITE_NAMES[language]);

  appendMeta('name', 'twitter:card', 'summary');
  appendMeta('name', 'twitter:title', fullTitle);
  appendMeta('name', 'twitter:description', description);
  appendMeta('name', 'twitter:image', SOCIAL_IMAGES[language]);
  appendMeta('name', 'twitter:image:alt', SITE_NAMES[language]);
  appendStructuredData(getStructuredData(route, language));
}
