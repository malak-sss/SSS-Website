import '../../../app.css';
import Navbar from '../../components/Navbar.jsx';
import Footer from '../../components/Footer.jsx';
import { useLanguage } from '../../i18n/LanguageContext.jsx';

import bentleyHero from '../../../imgs/partners/bentley/bentley hero.png';
import bentleyHeroDark from '../../../imgs/partners/bentley/bentley-hero-dark.png';
import bentleyTitleDark from '../../../imgs/partners/bentley/title-dark.png';
import autopipe from '../../../imgs/partners/bentley/bentley-products/autopipe.png';
import contextcapture from '../../../imgs/partners/bentley/bentley-products/contextcapture.png';
import descartes from '../../../imgs/partners/bentley/bentley-products/descartes.png';
import lumenrt from '../../../imgs/partners/bentley/bentley-products/lumenrt.png';
import microstation from '../../../imgs/partners/bentley/bentley-products/microstation.png';
import opencities from '../../../imgs/partners/bentley/bentley-products/opencities.png';
import openplant from '../../../imgs/partners/bentley/bentley-products/openplant.png';
import openroads from '../../../imgs/partners/bentley/bentley-products/openroads.png';
import projectwise from '../../../imgs/partners/bentley/bentley-products/projectwise.png';
import staad from '../../../imgs/partners/bentley/bentley-products/staad.png';

const products = [
  ['AutoPIPE', autopipe, 'Analyse pipe stress and design safer piping systems.', 'حلّل إجهادات الأنابيب وصمّم أنظمة أنابيب أكثر أماناً.', 'https://www.bentley.com/products/autopipe/'],
  ['Bentley Descartes', descartes, 'Process point clouds and reality data for infrastructure workflows.', 'عالج السحب النقطية وبيانات الواقع لسير عمل البنية التحتية.', 'https://www.bentley.com/products/bentley-descartes/'],
  ['Bentley Lumen RT', lumenrt, 'Create immersive visualisations for infrastructure design projects.', 'أنشئ تصورات غامرة لمشاريع تصميم البنية التحتية.', 'https://www.bentley.com/products/bentley-lumenrt/'],
  ['iTwin Capture Modeler', contextcapture, 'Create detailed reality models from photographs and point clouds.', 'أنشئ نماذج واقع تفصيلية من الصور والسحب النقطية.', 'https://www.bentley.com/en/products/itwin-capture-modeler/'],
  ['Microstation', microstation, 'Model, draft, and document infrastructure projects accurately.', 'نمذج وارسم ووثّق مشاريع البنية التحتية بدقة.', 'https://www.bentley.com/products/microstation/'],
  ['OpenCities Map', opencities, 'Plan, design, and manage connected city infrastructure.', 'خطط وصمّم وأدر البنية التحتية للمدن المتصلة.', 'https://www.bentley.com/products/opencities-map/'],
  ['OpenPlant Modeler', openplant, 'Design and manage intelligent 3D plant engineering models.', 'صمّم وأدر نماذج هندسية ذكية ثلاثية الأبعاد للمصانع.', 'https://www.bentley.com/products/openplant-modeler/'],
  ['OpenRoads ConceptStation', openroads, 'Design, deliver, and manage road and civil infrastructure.', 'صمّم وسلّم وأدر الطرق والبنية التحتية المدنية.', 'https://www.bentley.com/products/openroads-conceptstation/'],
  ['ProjectWise', projectwise, 'Connect teams, data, and workflows across project delivery.', 'اربط الفرق والبيانات وسير العمل خلال تسليم المشاريع.', 'https://www.bentley.com/products/projectwise/'],
  ['STAAD.Pro', staad, 'Analyse and design structural systems with confidence.', 'حلّل وصمّم الأنظمة الإنشائية بثقة.', 'https://www.bentley.com/products/staad-pro/'],
];

const copy = {
  en: {
    breadcrumb: 'Partners', tagline: 'Expertise where it matters most.',
    intro: 'SSS is a trusted Bentley Systems partner in Bahrain, supplying Bentley software and licensing for infrastructure, engineering, and construction teams. We provide implementation, training, and local support across Bahrain.',
    quote: 'Get a Quote', profile: 'Buy Bentley', products: 'Products', productIntro: 'Each product focuses on specific capabilities required for engineers, architects, contractors, inspectors, governments, institutions, utilities, owner-operators, and a broad spectrum of infrastructure roles.', learnMore: 'View details',
  },
  ar: {
    breadcrumb: 'الشركاء', tagline: 'خبرة حيث تهم أكثر.',
    intro: 'تُعد صلاح الدين سوفتك سوليوشنس شريكاً موثوقاً لبنتلي سيستمز في البحرين، وتوفر برمجيات بنتلي والتراخيص لفرق البنية التحتية والهندسة والإنشاءات. كما نقدم التنفيذ والتدريب والدعم المحلي في جميع أنحاء البحرين.',
    quote: 'اطلب عرض سعر', profile: 'اشترِ بنتلي', products: 'المنتجات', productIntro: 'يركّز كل منتج على قدرات متخصصة يحتاجها المهندسون والمعماريون والمقاولون والمفتشون والجهات الحكومية والمؤسسات وشركات المرافق والملاك والمشغّلون، إضافةً إلى مجموعة واسعة من أدوار البنية التحتية.', learnMore: 'عرض التفاصيل',
  },
};

export default function BentleyPage() {
  const { isArabic } = useLanguage();
  const text = copy[isArabic ? 'ar' : 'en'];
  return <div className="services-page adobe-page bentley-page">
    <Navbar isVisible />
    <main>
      <section className="services-hero-section adobe-hero-section">
        <div className="services-hero-main">
          <div className="services-breadcrumb"><a href="/">Home</a> / {text.breadcrumb} / <span>Bentley</span></div>
          <div className="services-hero-grid adobe-hero-grid">
            <div className="services-hero-copy adobe-hero-copy">
              <h1 className="autodesk-logo-title" aria-label="Bentley"><img src={bentleyTitleDark} alt="" /></h1>
              <p className="services-tagline">{text.tagline}</p><p className="services-intro is-visible">{text.intro}</p>
              <div className="services-hero-actions-row"><div className="services-actions is-visible"><a className="btn-primary services-solid-btn" href="/contact?category=Bentley%20Systems">{text.quote}</a><a className="btn-ghost" href="/buy-bentley">{text.profile}</a></div></div>
            </div>
            <div className="services-hero-art adobe-hero-art"><img src={bentleyHero} className="adobe-hero-art--dark-theme" alt="Bentley software" width="1448" height="1086" fetchPriority="high" /><img src={bentleyHeroDark} className="adobe-hero-art--light-theme" alt="Bentley software" width="1448" height="1086" fetchPriority="high" /></div>
          </div>
        </div>
      </section>
      <section className="services-section adobe-products-section"><div className="adobe-content-wrap"><h2 className="site-heading-small">{text.products}</h2><div className="adobe-overview-copy"><p>{text.productIntro}</p></div><div className="adobe-product-grid">{products.map(([name, icon, description, arabicDescription, productUrl]) => <article className="adobe-product-card" key={name}><img src={icon} className={name === 'iTwin Capture Modeler' ? 'bentley-contextcapture-icon' : undefined} alt="" width="150" height="150" loading="lazy" /><h3>{name}</h3><p>{isArabic ? arabicDescription : description}</p><a className="btn-ghost adobe-product-card-action" href={productUrl} target="_blank" rel="noreferrer">{text.learnMore}</a></article>)}</div></div></section>
    </main>
    <Footer />
  </div>;
}
