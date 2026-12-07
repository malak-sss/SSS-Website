import '../../../app.css';
import Navbar from '../../components/Navbar.jsx';
import Footer from '../../components/Footer.jsx';
import { useLanguage } from '../../i18n/LanguageContext.jsx';

import autodeskHero from '../../../imgs/partners/autodesk/autodesk-hero.png';
import autodeskHeroLight from '../../../imgs/partners/autodesk/autodesk-hero-light.png';
import autodeskTitleDark from '../../../imgs/partners/autodesk/title-dark.png';
import threeDsMax from '../../../imgs/partners/autodesk/autodesk-products/3dsmax.png';
import aecCollection from '../../../imgs/partners/autodesk/autodesk-products/aec-collection.png';
import alias from '../../../imgs/partners/autodesk/autodesk-products/alias.svg';
import autocadRevit from '../../../imgs/partners/autodesk/autodesk-products/autocad-revit.png';
import autocad from '../../../imgs/partners/autodesk/autodesk-products/autocad.png';
import autocadLt from '../../../imgs/partners/autodesk/autodesk-products/autocadLT.png';
import bim360 from '../../../imgs/partners/autodesk/autodesk-products/bim360.png';
import civil3d from '../../../imgs/partners/autodesk/autodesk-products/civil3d.svg';
import fusion360 from '../../../imgs/partners/autodesk/autodesk-products/fusion360.png';
import infraworks from '../../../imgs/partners/autodesk/autodesk-products/infraworks.png';
import inventor from '../../../imgs/partners/autodesk/autodesk-products/inventor.png';
import revit from '../../../imgs/partners/autodesk/autodesk-products/revit.png';

const products = [
  ['3ds Max', threeDsMax, 'Create professional 3D models, animations, and visual effects.', 'أنشئ نماذج ورسومات متحركة ومؤثرات بصرية احترافية ثلاثية الأبعاد.', 'https://www.autodesk.com/products/3ds-max/overview'],
  ['Alias', alias, 'Design and surface high-quality automotive and product concepts.', 'صمّم نماذج السيارات والمنتجات وطوّر أسطحها بجودة عالية.', 'https://www.autodesk.com/products/alias-products/overview'],
  ['AutoCAD', autocad, 'Draft and document designs with industry-standard CAD tools.', 'ارسم ووثّق التصاميم بأدوات CAD القياسية في الصناعة.', 'https://www.autodesk.com/products/autocad/overview'],
  ['AutoCAD LT', autocadLt, 'A lighter version of AutoCAD for 2D drawings and essential documentation.', 'أنشئ رسومات ثنائية الأبعاد ووثائق باستخدام أدوات CAD الأساسية.', 'https://www.autodesk.com/products/autocad-lt/overview'],
  ['BIM 360', bim360, 'Connect project teams and manage construction data in the cloud.', 'اربط فرق المشروع وأدر بيانات الإنشاءات في السحابة.', 'https://www.autodesk.com/bim-360/'],
  ['Civil 3D', civil3d, 'Plan, design, and manage civil infrastructure projects.', 'خطط وصمّم وأدر مشاريع البنية التحتية المدنية.', 'https://www.autodesk.com/products/civil-3d/overview'],
  ['Fusion 360', fusion360, 'Design, engineer, and manufacture products in one platform.', 'صمّم وهندس وصنّع المنتجات في منصة واحدة.', 'https://www.autodesk.com/products/fusion-360/overview'],
  ['InfraWorks', infraworks, 'Model, visualise, and plan civil infrastructure in context.', 'نمذج البنية التحتية المدنية وصوّرها وخطط لها ضمن سياقها.', 'https://www.autodesk.com/products/infraworks/overview'],
  ['Inventor', inventor, 'Build accurate 3D mechanical designs and engineering documentation.', 'أنشئ تصاميم ميكانيكية ثلاثية الأبعاد دقيقة ووثائق هندسية.', 'https://www.autodesk.com/products/inventor/overview'],
  ['Revit', revit, 'Design and coordinate building projects with BIM.', 'صمّم ونسّق مشاريع البناء باستخدام BIM.', 'https://www.autodesk.com/products/revit/overview'],
  ['Revit LT', autocadRevit, 'Create precise BIM models and documentation for building projects.', 'أنشئ نماذج BIM دقيقة ووثائق لمشاريع البناء.', 'https://www.autodesk.com/products/revit-lt/overview'],
  ['AEC Collection', aecCollection, 'Integrated BIM tools including AutoCAD, Revit, Civil 3D and more.', 'أدوات BIM متكاملة للمعماريين والمهندسين والمقاولين.', 'https://www.autodesk.com/collections/architecture-engineering-construction/architects'],
];

const copy = {
  en: {
    breadcrumb: 'Partners', tagline: 'Imagine. Design. Create.',
    intro: 'SSS is an authorised Autodesk reseller in Bahrain, supplying and supporting the full Autodesk portfolio—from individual AutoCAD LT licences to AEC Collection rollouts—with licensing, implementation, training, and local support.',
    quote: 'Get a Quote', profile: 'Learn More', products: 'Products', productIntro: 'Autodesk makes software for people who make things. Across the manufacturing, architecture, building, construction, media, and entertainment industries, Autodesk gives you the power to make anything. For design and construction teams in Bahrain, AutoCAD provides a dependable foundation for everyday drafting and documentation, while the wider Autodesk portfolio connects BIM, infrastructure, visualisation, and project delivery workflows.', learnMore: 'View details',
  },
  ar: {
    breadcrumb: 'الشركاء', tagline: 'تخيّل. صمّم. ابتكر.',
    intro: 'بصفتها مورداً معتمداً لبرامج أوتوديسك في البحرين، توفر صلاح الدين سوفتك سوليوشنس حلول أوتوديسك وتراخيصها لقطاعات الهندسة والعمارة والإنشاءات. ونقدم الاستشارات والتنفيذ والتدريب والدعم المحلي، من ترخيص AutoCAD LT واحد إلى حلول AEC المتكاملة للمؤسسات.',
    quote: 'اطلب عرض سعر', profile: 'معرفة المزيد', products: 'المنتجات', productIntro: 'توفر أوتوديسك برامج للأشخاص الذين يصنعون الأشياء. وعبر قطاعات التصنيع والهندسة المعمارية والبناء والتشييد والإعلام والترفيه، تمنحك أوتوديسك القدرة على صناعة أي شيء.', productDetail: 'لفرق التصميم والإنشاءات في البحرين، يوفر AutoCAD أساساً موثوقاً للرسم والتوثيق اليومي، بينما تربط منظومة أوتوديسك الأوسع بين نمذجة معلومات البناء والبنية التحتية والتصور وسير عمل تسليم المشاريع.', learnMore: 'عرض التفاصيل',
  },
};

export default function AutodeskPage() {
  const { isArabic } = useLanguage();
  const text = copy[isArabic ? 'ar' : 'en'];
  return <div className="services-page adobe-page autodesk-page">
    <Navbar isVisible />
    <main>
      <section className="services-hero-section adobe-hero-section">
        <div className="services-hero-main">
          <div className="services-breadcrumb"><a href="/">Home</a> / {text.breadcrumb} / <span>Autodesk</span></div>
          <div className="services-hero-grid adobe-hero-grid">
            <div className="services-hero-copy adobe-hero-copy">
              <h1 className="autodesk-logo-title" aria-label="Autodesk"><img src={autodeskTitleDark} alt="" /></h1>
              <p className="services-tagline">{text.tagline}</p><p className="services-intro is-visible">{text.intro}</p>
              <div className="services-hero-actions-row"><div className="services-actions is-visible"><a className="btn-primary services-solid-btn" href="/contact?category=Autodesk">{text.quote}</a><a className="btn-ghost" href="https://www.autodesk.com/" target="_blank" rel="noreferrer">{text.profile}</a></div></div>
            </div>
            <div className="services-hero-art adobe-hero-art"><img src={autodeskHero} className="adobe-hero-art--dark-theme" alt="Autodesk software" width="1448" height="1086" fetchPriority="high" /><img src={autodeskHeroLight} className="adobe-hero-art--light-theme" alt="Autodesk software" width="1448" height="1086" fetchPriority="high" /></div>
          </div>
        </div>
      </section>
      <section className="services-section adobe-products-section"><div className="adobe-content-wrap"><h2 className="site-heading-small">{text.products}</h2><div className="adobe-overview-copy"><p>{text.productIntro}</p><p>{text.productDetail}</p></div><div className="adobe-product-grid">{products.map(([name, icon, description, arabicDescription, productUrl]) => <article className="adobe-product-card" key={name}><img src={icon} alt="" width="150" height="150" loading="lazy" /><h3>{name}</h3><p>{isArabic ? arabicDescription : description}</p><a className="btn-ghost adobe-product-card-action" href={productUrl} target="_blank" rel="noreferrer">{text.learnMore}</a></article>)}</div></div></section>
    </main>
    <Footer />
  </div>;
}
