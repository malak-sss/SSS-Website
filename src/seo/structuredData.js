import {
  getAbsoluteUrl,
  SITE_NAMES,
  SITE_ORIGIN,
} from '../routing/siteRoutes.js';

const ORGANIZATION_ID = `${SITE_ORIGIN}/#organization`;
const WEBSITE_ID = `${SITE_ORIGIN}/#website`;

const ORGANIZATION_DESCRIPTIONS = {
  en: 'Salahuddin Softtech Solutions (SSS) is a Bahrain-based technology company providing engineering software, enterprise IT, cybersecurity, reality capture, and digital solutions across Bahrain and the Gulf.',
  ar: 'صلاح الدين سوفتك سوليوشنس (SSS) شركة تقنية مقرها البحرين، تقدم البرمجيات الهندسية وتقنية المعلومات للمؤسسات والأمن السيبراني والتقاط الواقع والحلول الرقمية في البحرين والخليج.',
};

function getOrganization(language) {
  return {
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: SITE_NAMES.en,
    alternateName: [
      'SSS',
      'Salahuddin Softtech',
      'Salahuddin',
      SITE_NAMES.ar,
    ],
    url: `${SITE_ORIGIN}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_ORIGIN}/favicon.png`,
      contentUrl: `${SITE_ORIGIN}/favicon.png`,
      width: 400,
      height: 400,
    },
    description: ORGANIZATION_DESCRIPTIONS[language],
    telephone: '+973 1727 3030',
    email: 'info@salahuddinss.com.bh',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Flat 208, Salahuddin Centre',
      addressLocality: 'Manama',
      addressCountry: 'BH',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: '+973 1727 3030',
      email: 'info@salahuddinss.com.bh',
      areaServed: ['BH', 'GCC'],
      availableLanguage: ['English', 'Arabic'],
    },
    sameAs: [
      'https://www.linkedin.com/company/salahuddinsofttech',
      'https://www.instagram.com/sss.bahrain/',
    ],
  };
}

function getWebsite() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_ORIGIN}/`,
    name: SITE_NAMES.en,
    alternateName: ['SSS', 'Salahuddin Softtech', 'Salahuddin'],
    publisher: {
      '@id': ORGANIZATION_ID,
    },
    inLanguage: ['en-BH', 'ar-BH'],
  };
}

function getBreadcrumbList(route, language) {
  const homePath = language === 'ar' ? '/ar' : '/';
  const homeName = language === 'ar' ? 'الرئيسية' : 'Home';

  return {
    '@type': 'BreadcrumbList',
    '@id': `${getAbsoluteUrl(route.paths[language])}#breadcrumb`,
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: homeName,
        item: getAbsoluteUrl(homePath),
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: route.titles[language],
      },
    ],
  };
}

export function getStructuredData(route, language) {
  if (!route) return null;

  if (route.id !== 'home') {
    return {
      '@context': 'https://schema.org',
      '@graph': [getBreadcrumbList(route, language)],
    };
  }

  const graph = [getWebsite(), getOrganization(language)];

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
