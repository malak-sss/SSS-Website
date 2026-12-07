export const SITE_ORIGIN = 'https://salahuddinss.com.bh';
export const SITE_NAMES = {
  en: 'Salahuddin Softtech Solutions',
  ar: 'صلاح الدين سوفتك سوليوشنس',
};
export const SOCIAL_IMAGES = {
  en: `${SITE_ORIGIN}/social-share-en.png`,
  ar: `${SITE_ORIGIN}/social-share-ar.png`,
};

export const SITE_ROUTES = [
  {
    id: 'home',
    group: 'company',
    paths: { en: '/', ar: '/ar' },
    titles: { en: 'Home', ar: 'الرئيسية' },
    descriptions: {
      en: 'Salahuddin Softtech Solutions (SSS) is a Bahrain technology company delivering AEC software, enterprise IT, 3D scanning, cybersecurity, and digital solutions across the Gulf.',
      ar: 'صلاح الدين سوفتك سوليوشنس (SSS) شركة تقنية في البحرين تقدم برمجيات العمارة والهندسة والإنشاء، وتقنية المعلومات، والمسح ثلاثي الأبعاد، والأمن السيبراني، والحلول الرقمية في الخليج.',
    },
  },
  {
    id: 'software-licensing',
    group: 'products',
    paths: {
      en: '/software-licensing',
      ar: '/ar/software-licensing',
    },
    titles: {
      en: 'AEC Software & Licensing',
      ar: 'برمجيات وتراخيص العمارة والهندسة والإنشاء',
    },
    descriptions: {
      en: 'Authorised AEC software licensing, implementation, training, and local support for Autodesk, Bentley, Adobe, and other design platforms in Bahrain.',
      ar: 'تراخيص معتمدة لبرمجيات العمارة والهندسة والإنشاء مع التنفيذ والتدريب والدعم المحلي لمنصات أوتوديسك وبنتلي وأدوبي وغيرها في البحرين.',
    },
  },
  {
    id: 'it-hardware',
    group: 'products',
    paths: {
      en: '/it-hardware',
      ar: '/ar/it-hardware',
    },
    titles: {
      en: 'IT & Hardware Supply',
      ar: 'توريد تقنية المعلومات والأجهزة',
    },
    descriptions: {
      en: 'Enterprise workstations, networking equipment, peripherals, configuration, maintenance, and local hardware support for organisations in Bahrain.',
      ar: 'محطات عمل مؤسسية ومعدات شبكات وملحقات، مع الإعداد والصيانة والدعم المحلي للأجهزة للمؤسسات في البحرين.',
    },
  },
  {
    id: 'laser-scanning',
    group: 'services',
    paths: {
      en: '/laser-scanning',
      ar: '/ar/laser-scanning',
    },
    titles: {
      en: '3D Laser Scanning',
      ar: 'المسح الليزري ثلاثي الأبعاد',
    },
    descriptions: {
      en: 'Millimetre-accurate 3D laser scanning, point clouds, scan-to-BIM, as-built documentation, and ground penetrating radar services in Bahrain and the Gulf.',
      ar: 'خدمات المسح الليزري ثلاثي الأبعاد بدقة مليمترية، والسحب النقطية، والمسح إلى نمذجة معلومات البناء، وتوثيق الوضع القائم، والرادار المخترق للأرض في البحرين والخليج.',
    },
  },
  {
    id: 'cybersecurity-surveillance',
    group: 'products',
    paths: {
      en: '/cybersecurity-surveillance',
      ar: '/ar/cybersecurity-surveillance',
    },
    titles: {
      en: 'Cybersecurity & Surveillance',
      ar: 'الأمن السيبراني والمراقبة',
    },
    descriptions: {
      en: 'Integrated firewalls, endpoint protection, CCTV surveillance, access control, installation, monitoring, and maintenance for organisations in Bahrain.',
      ar: 'حلول متكاملة للجدران النارية وحماية الأجهزة الطرفية والمراقبة بالكاميرات والتحكم في الدخول، مع التركيب والمراقبة والصيانة للمؤسسات في البحرين.',
    },
  },
  {
    id: 'digital-solutions-ai',
    group: 'services',
    paths: {
      en: '/digital-solutions-ai',
      ar: '/ar/digital-solutions-ai',
    },
    titles: {
      en: 'Digital Solutions & AI',
      ar: 'الحلول الرقمية والذكاء الاصطناعي',
    },
    descriptions: {
      en: 'Custom web applications, business platforms, mobile apps, AI automation, cloud deployment, and system integrations built around your organisation.',
      ar: 'تطبيقات ويب مخصصة ومنصات أعمال وتطبيقات جوال وأتمتة بالذكاء الاصطناعي ونشر سحابي وتكاملات أنظمة مصممة وفق احتياجات مؤسستكم.',
    },
  },
  {
    id: 'adobe',
    group: 'partners',
    paths: { en: '/adobe', ar: '/ar/adobe' },
    titles: { en: 'Adobe', ar: 'أدوبي' },
    descriptions: {
      en: 'Certified Adobe partner in Bahrain for Creative Cloud, Document Cloud, licensing, deployment, training, and local support.',
      ar: 'شريك أدوبي معتمد في البحرين لخدمات كريتيف كلاود ودوكيومنت كلاود والتراخيص والتنفيذ والتدريب والدعم المحلي.',
    },
  },
  {
    id: 'autodesk',
    group: 'partners',
    paths: { en: '/autodesk', ar: '/ar/autodesk' },
    titles: { en: 'Autodesk', ar: 'أوتوديسك' },
    descriptions: {
      en: 'Autodesk software, licensing, deployment, training, and local support in Bahrain.',
      ar: 'برامج أوتوديسك والتراخيص والتنفيذ والتدريب والدعم المحلي في البحرين.',
    },
  },
  {
    id: 'bentley',
    group: 'partners',
    paths: { en: '/bentley-systems', ar: '/ar/bentley-systems' },
    titles: { en: 'Bentley Systems', ar: 'بنتلي سيستمز' },
    descriptions: {
      en: 'Bentley infrastructure software, licensing, deployment, training, and local support in Bahrain.',
      ar: 'برامج بنتلي للبنية التحتية والتراخيص والتنفيذ والتدريب والدعم المحلي في البحرين.',
    },
  },
  {
    id: 'buy-bentley',
    group: 'partners',
    paths: { en: '/buy-bentley', ar: '/ar/buy-bentley' },
    titles: { en: 'Buy Bentley', ar: 'اشترِ بنتلي' },
    descriptions: {
      en: 'Buy Bentley infrastructure software in Bahrain with licensing guidance, implementation, training, and local support from Salahuddin Softtech Solutions.',
      ar: 'اشترِ برمجيات بنتلي للبنية التحتية في البحرين مع إرشادات التراخيص والتنفيذ والتدريب والدعم المحلي من صلاح الدين سوفتك سوليوشنس.',
    },
  },
  {
    id: 'oracle',
    group: 'partners',
    paths: { en: '/primavera', ar: '/ar/primavera' },
    titles: { en: 'Oracle Primavera', ar: 'أوراكل بريمافيرا' },
    descriptions: {
      en: 'Oracle Primavera project planning, scheduling, portfolio management, and local support in Bahrain.',
      ar: 'حلول أوراكل بريمافيرا لتخطيط المشاريع والجدولة وإدارة المحافظ والدعم المحلي في البحرين.',
    },
  },
  {
    id: 'sketchup',
    group: 'partners',
    paths: { en: '/sketchup', ar: '/ar/sketchup' },
    titles: { en: 'SketchUp', ar: 'سكتش أب' },
    descriptions: {
      en: 'SketchUp 3D modelling software, licensing, training, and local support in Bahrain.',
      ar: 'برامج سكتش أب للنمذجة ثلاثية الأبعاد والتراخيص والتدريب والدعم المحلي في البحرين.',
    },
  },
  {
    id: 'lumion',
    group: 'partners',
    paths: { en: '/lumion', ar: '/ar/lumion' },
    titles: { en: 'Lumion', ar: 'لوميُن' },
    descriptions: {
      en: 'Lumion architectural visualisation software, licensing, training, and local support in Bahrain.',
      ar: 'برامج لوميُن للتصور المعماري والتراخيص والتدريب والدعم المحلي في البحرين.',
    },
  },
  {
    id: 'about',
    group: 'company',
    paths: { en: '/about', ar: '/ar/about' },
    titles: { en: 'About Us', ar: 'من نحن' },
    descriptions: {
      en: 'Learn about Salahuddin Softtech Solutions, our Bahrain-based team, technology partnerships, regional experience, and long-term support across the Gulf.',
      ar: 'تعرفوا على صلاح الدين سوفتك سوليوشنس وفريقنا في البحرين وشراكاتنا التقنية وخبرتنا الإقليمية ودعمنا طويل الأمد في الخليج.',
    },
  },
  {
    id: 'contact',
    group: 'company',
    paths: { en: '/contact', ar: '/ar/contact' },
    titles: { en: 'Contact Us', ar: 'تواصل معنا' },
    descriptions: {
      en: 'Contact Salahuddin Softtech Solutions in Manama about software licensing, IT hardware, 3D scanning, cybersecurity, or custom digital solutions.',
      ar: 'تواصلوا مع صلاح الدين سوفتك سوليوشنس في المنامة بشأن تراخيص البرمجيات أو أجهزة تقنية المعلومات أو المسح ثلاثي الأبعاد أو الأمن السيبراني أو الحلول الرقمية المخصصة.',
    },
  },
  {
    id: 'privacy-policy',
    group: 'legal',
    paths: { en: '/privacy-policy', ar: '/ar/privacy-policy' },
    titles: { en: 'Privacy Policy', ar: 'سياسة الخصوصية' },
    descriptions: {
      en: 'Read how Salahuddin Softtech Solutions collects, uses, protects, and retains information submitted through this website and its contact form.',
      ar: 'اطلعوا على كيفية جمع صلاح الدين سوفتك سوليوشنس للمعلومات المقدمة عبر الموقع ونموذج التواصل واستخدامها وحمايتها والاحتفاظ بها.',
    },
  },
  {
    id: 'terms-of-use',
    group: 'legal',
    paths: { en: '/terms-of-use', ar: '/ar/terms-of-use' },
    titles: { en: 'Terms of Use', ar: 'شروط الاستخدام' },
    descriptions: {
      en: 'Read the terms governing access to and use of the Salahuddin Softtech Solutions website, its content, external links, and submitted enquiries.',
      ar: 'اطلعوا على الشروط التي تنظم الوصول إلى موقع صلاح الدين سوفتك سوليوشنس واستخدامه ومحتواه وروابطه الخارجية والاستفسارات المقدمة عبره.',
    },
  },
];

const ROUTES_BY_PATH = new Map(
  SITE_ROUTES.flatMap((route) =>
    Object.entries(route.paths).map(([language, path]) => [path, { route, language }]),
  ),
);

export function getSiteRoute(pathname) {
  return ROUTES_BY_PATH.get(pathname) ?? null;
}

export function getAbsoluteUrl(pathname) {
  return new URL(pathname, SITE_ORIGIN).href;
}

export function getRouteLanguage(pathname) {
  const match = getSiteRoute(pathname);
  if (match) return match.language;
  return pathname === '/ar' || pathname.startsWith('/ar/') ? 'ar' : 'en';
}

export function getLocalizedPath(pathname, language) {
  const match = getSiteRoute(pathname);
  if (match) return match.route.paths[language];

  if (language === 'ar') {
    if (pathname === '/ar' || pathname.startsWith('/ar/')) return pathname;
    return pathname === '/' ? '/ar' : `/ar${pathname}`;
  }

  if (pathname === '/ar') return '/';
  return pathname.startsWith('/ar/') ? pathname.slice(3) || '/' : pathname;
}

export function getLocalizedLocation(location, language) {
  return `${getLocalizedPath(location.pathname, language)}${location.search}${location.hash}`;
}

export function localizeInternalHref(href, language) {
  if (!href || !href.startsWith('/') || href.startsWith('//')) return href;

  const url = new URL(href, 'https://salahuddinss.com.bh');
  const match = getSiteRoute(url.pathname);
  if (!match) return href;

  return `${match.route.paths[language]}${url.search}${url.hash}`;
}
