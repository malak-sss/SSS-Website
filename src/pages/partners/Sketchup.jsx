import '../../../app.css';
import Navbar from '../../components/Navbar.jsx';
import Footer from '../../components/Footer.jsx';
import { useLanguage } from '../../i18n/LanguageContext.jsx';

import sketchupHeroDark from '../../../imgs/partners/sketchup/sketchup-hero.png';
import sketchupHeroLight from '../../../imgs/partners/sketchup/sketchup-hero-light.png';
import sketchupTitleDark from '../../../imgs/partners/sketchup/sketchup-title-dark.png';
import sketchupTitleLight from '../../../imgs/partners/sketchup/sketchup-title-light.png';

const copy = {
  en: {
    breadcrumb: 'Partners',
    intro: 'SSS supplies SketchUp software and licensing for architecture, interior design, engineering, and construction teams in Bahrain, with practical guidance, training, and local support.',
    quote: 'Get a Quote', profile: 'Learn More', about: 'About',
    aboutCopy: [
      'SketchUp is an intuitive 3D modelling platform for exploring design ideas, developing concepts, and communicating projects with clarity. Its accessible tools help teams move from early sketches to detailed models, documentation, and visual presentations. From early massing studies to client-ready presentations, SketchUp gives architects, interior designers, and construction professionals a flexible way to test options, refine layouts, and share design intent. Models can support clearer reviews across consultants, stakeholders, and project teams throughout the design process.',
      'SSS provides SketchUp licensing, deployment guidance, training, and local support in Bahrain. We help project teams select the right SketchUp plan and build a reliable workflow for design coordination, client communication, and project delivery.',
    ],
  },
  ar: {
    breadcrumb: 'الشركاء',
    intro: 'توفر صلاح الدين سوفتك سوليوشنس برامج وتراخيص سكتش أب لفرق العمارة والتصميم الداخلي والهندسة والإنشاءات في البحرين، مع الإرشاد العملي والتدريب والدعم المحلي.',
    quote: 'اطلب عرض سعر', profile: 'معرفة المزيد', about: 'نبذة',
    aboutCopy: [
      'سكتش أب هو منصة سهلة للنمذجة ثلاثية الأبعاد تساعد الفرق على استكشاف أفكار التصميم وتطوير المفاهيم وتقديم المشاريع بوضوح. وتساعد أدواته الميسّرة على الانتقال من الرسومات الأولية إلى النماذج التفصيلية والوثائق والعروض المرئية. من دراسات الكتل الأولية إلى العروض الجاهزة للعملاء، يمنح سكتش أب المعماريين ومصممي الديكور الداخلي ومحترفي الإنشاءات طريقة مرنة لاختبار الخيارات وتحسين المخططات ومشاركة رؤية التصميم. وتساعد النماذج على مراجعات أوضح بين الاستشاريين وأصحاب المصلحة وفرق المشروع خلال مراحل التصميم.',
      'توفر صلاح الدين سوفتك سوليوشنس تراخيص سكتش أب وإرشادات النشر والتدريب والدعم المحلي في البحرين. ونساعد فرق المشاريع على اختيار خطة سكتش أب المناسبة وإنشاء مسار عمل موثوق لتنسيق التصميم والتواصل مع العملاء وتسليم المشاريع.',
    ],
  },
};

export default function SketchupPage() {
  const { isArabic } = useLanguage();
  const text = copy[isArabic ? 'ar' : 'en'];
  return <div className="services-page adobe-page sketchup-page">
    <Navbar isVisible />
    <main>
      <section className="services-hero-section adobe-hero-section">
        <div className="services-hero-main">
          <div className="services-breadcrumb"><a href="/">Home</a> / {text.breadcrumb} / <span>SketchUp</span></div>
          <div className="services-hero-grid adobe-hero-grid">
            <div className="services-hero-copy adobe-hero-copy">
              <h1 className="autodesk-logo-title" aria-label="SketchUp"><img src={sketchupTitleDark} className="site-brand-logo--dark-theme" alt="" /><img src={sketchupTitleLight} className="site-brand-logo--light-theme" alt="" /></h1>
              <p className="services-intro is-visible">{text.intro}</p>
              <div className="services-hero-actions-row"><div className="services-actions is-visible"><a className="btn-primary services-solid-btn" href="/contact?category=SketchUp">{text.quote}</a><a className="btn-ghost" href="https://sketchup.trimble.com/en/plans-and-pricing" target="_blank" rel="noreferrer">{text.profile}</a></div></div>
            </div>
            <div className="services-hero-art adobe-hero-art"><img src={sketchupHeroDark} className="adobe-hero-art--dark-theme" alt="SketchUp software" width="1774" height="887" fetchPriority="high" /><img src={sketchupHeroLight} className="adobe-hero-art--light-theme" alt="SketchUp software" width="1774" height="887" fetchPriority="high" /></div>
          </div>
        </div>
      </section>
      <section className="services-section adobe-products-section">
        <div className="adobe-content-wrap">
          <h2 className="site-heading-small">{text.about}</h2>
          <div className="adobe-overview-copy sketchup-about-copy">
            {text.aboutCopy.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <div className="sketchup-video-wrap">
            <img src="https://play.vidyard.com/meqrPFHcRmefVr74WDbunf.jpg" alt="SketchUp overview" loading="lazy" />
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>;
}
