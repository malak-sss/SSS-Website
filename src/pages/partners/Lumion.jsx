import '../../../app.css';
import Navbar from '../../components/Navbar.jsx';
import Footer from '../../components/Footer.jsx';
import { useLanguage } from '../../i18n/LanguageContext.jsx';

import lumionHeroDark from '../../../imgs/partners/lumion/lumion-hero-dark.png';
import lumionHeroLight from '../../../imgs/partners/lumion/lumion-hero-light.png';
import lumionTitle from '../../../imgs/partners/lumion/lumion-title.png';
import lumionProCloud from '../../../imgs/partners/lumion/lumion-pro-cloud.png';

const products = [
  ['Lumion Cloud', 'Share interactive panoramas and project visuals with clients and collaborators online.', 'شارك الصور البانورامية التفاعلية ومرئيات المشروع مع العملاء والمتعاونين عبر الإنترنت.', 'https://lumion.com/product/lumion-cloud'],
  ['Lumion Pro', 'Create detailed architectural renders, animations, and visual presentations for every stage of design.', 'أنشئ تصورات معمارية مفصلة ورسومات متحركة وعروضاً مرئية لكل مرحلة من مراحل التصميم.', 'https://lumion.com/product/lumion-pro'],
];

const copy = {
  en: {
    breadcrumb: 'Partners',
    tagline: 'An extension of your imagination',
    intro: 'SSS supplies Lumion visualisation software and licensing for architecture, interior design, engineering, and construction teams in Bahrain, with practical guidance, training, and local support.',
    quote: 'Get a Quote', profile: 'Learn More', about: 'About', products: 'Products', productIntro: 'Choose Lumion Pro for complete desktop visualisation workflows, or Lumion Cloud to share interactive project views online.', learnMore: 'View details',
    aboutCopy: [
      'Lumion is architectural visualisation software for turning design models into immersive images, videos, and panoramic views. It helps project teams communicate atmosphere, materials, landscape, lighting, and spatial intent clearly throughout the design process. SSS provides Lumion licensing, deployment guidance, training, and local support in Bahrain. We help architects, designers, and visualisation teams select the right plan and establish an efficient workflow for design reviews, client presentations, and project delivery.',
      'With a direct workflow for importing live models and refining scenes, Lumion gives teams a practical way to test design choices and present proposals before construction begins. It supports clearer stakeholder conversations, stronger client approvals, and polished visual material for bids, marketing, and project documentation.',
    ],
  },
  ar: {
    breadcrumb: 'الشركاء',
    tagline: 'امتداد لخيالك',
    intro: 'توفر صلاح الدين سوفتك سوليوشنس برامج وتراخيص لوميُن للتصور المعماري لفرق العمارة والتصميم الداخلي والهندسة والإنشاءات في البحرين، مع الإرشاد العملي والتدريب والدعم المحلي.',
    quote: 'اطلب عرض سعر', profile: 'معرفة المزيد', about: 'نبذة', products: 'المنتجات', productIntro: 'اختر لوميُن برو لمسارات عمل التصوّر المكتبية الكاملة، أو لوميُن كلاود لمشاركة عروض المشروع التفاعلية عبر الإنترنت.', learnMore: 'عرض التفاصيل',
    aboutCopy: [
      'لوميُن هو برنامج للتصور المعماري يحوّل نماذج التصميم إلى صور غامرة وفيديوهات ومناظر بانورامية. ويساعد فرق المشاريع على توضيح الأجواء والمواد والمناظر الطبيعية والإضاءة والرؤية المكانية خلال مراحل التصميم. توفر صلاح الدين سوفتك سوليوشنس تراخيص لوميُن وإرشادات النشر والتدريب والدعم المحلي في البحرين. ونساعد المعماريين والمصممين وفرق التصور على اختيار الخطة المناسبة وبناء مسار عمل فعّال لمراجعات التصميم وعروض العملاء وتسليم المشاريع.',
      'ومن خلال سير عمل مباشر لاستيراد النماذج الحية وتحسين المشاهد، يقدّم لوميُن للفرق طريقة عملية لاختبار قرارات التصميم وعرض المقترحات قبل بدء الإنشاء. كما يدعم حوارات أوضح مع أصحاب المصلحة، واعتمادات أقوى من العملاء، ومواد مرئية متقنة للعطاءات والتسويق وتوثيق المشاريع.',
    ],
  },
};

export default function LumionPage() {
  const { isArabic } = useLanguage();
  const text = copy[isArabic ? 'ar' : 'en'];
  return <div className="services-page adobe-page lumion-page">
    <Navbar isVisible />
    <main>
      <section className="services-hero-section adobe-hero-section">
        <div className="services-hero-main">
          <div className="services-breadcrumb"><a href="/">Home</a> / {text.breadcrumb} / <span>Lumion</span></div>
          <div className="services-hero-grid adobe-hero-grid">
            <div className="services-hero-copy adobe-hero-copy">
              <h1 className="autodesk-logo-title" aria-label="Lumion"><img src={lumionTitle} alt="" /></h1>
              <p className="services-tagline">{text.tagline}</p>
              <p className="services-intro is-visible">{text.intro}</p>
              <div className="services-hero-actions-row"><div className="services-actions is-visible"><a className="btn-primary services-solid-btn" href="/contact?category=Lumion">{text.quote}</a><a className="btn-ghost" href="https://lumion.com/" target="_blank" rel="noreferrer">{text.profile}</a></div></div>
            </div>
            <div className="services-hero-art adobe-hero-art"><img src={lumionHeroDark} className="adobe-hero-art--dark-theme" alt="Lumion software" width="1448" height="1086" fetchPriority="high" /><img src={lumionHeroLight} className="adobe-hero-art--light-theme" alt="Lumion software" width="1448" height="1086" fetchPriority="high" /></div>
          </div>
        </div>
      </section>
      <section className="services-section adobe-products-section lumion-products-section">
        <div className="adobe-content-wrap">
          <h2 className="site-heading-small">{text.products}</h2>
          <div className="adobe-overview-copy">
            <p>{text.productIntro}</p>
          </div>
          <div className="adobe-product-grid">
            {products.map(([name, description, arabicDescription, productUrl]) => <article className="adobe-product-card" key={name}>
              <img src={lumionProCloud} alt="" width="150" height="150" loading="lazy" />
              <h3>{name}</h3>
              <p>{isArabic ? arabicDescription : description}</p>
              <a className="btn-ghost adobe-product-card-action" href={productUrl} target="_blank" rel="noreferrer">{text.learnMore}</a>
            </article>)}
          </div>
        </div>
      </section>
      <section className="services-section adobe-products-section">
        <div className="adobe-content-wrap">
          <h2 className="site-heading-small">{text.about}</h2>
          <div className="adobe-overview-copy lumion-about-copy">
            {text.aboutCopy.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <div className="lumion-video-wrap">
            <iframe
              title="Lumion overview"
              src="https://www.youtube.com/embed/6A6HJCfM3ak"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>;
}
