import '../../../app.css';
import Navbar from '../../components/Navbar.jsx';
import Footer from '../../components/Footer.jsx';
import { useLanguage } from '../../i18n/LanguageContext.jsx';

import adobeHero from '../../../imgs/partners/adobe/adobe-hero.png';
import adobeHeroDark from '../../../imgs/partners/adobe/adobe-hero-dark.png';
import adobeTitleDark from '../../../imgs/partners/adobe/title-dark.webp';
import photoshop from '../../../imgs/partners/adobe/adobe-products/photoshop.png';
import lightroom from '../../../imgs/partners/adobe/adobe-products/lightroom.png';
import illustrator from '../../../imgs/partners/adobe/adobe-products/illustrator.png';
import indesign from '../../../imgs/partners/adobe/adobe-products/indesign.png';
import premierePro from '../../../imgs/partners/adobe/adobe-products/premierepro.png';
import adobeXd from '../../../imgs/partners/adobe/adobe-products/adobexd.png';
import afterEffects from '../../../imgs/partners/adobe/adobe-products/aftereffects.png';
import dimension from '../../../imgs/partners/adobe/adobe-products/dimension.png';
import acrobat from '../../../imgs/partners/adobe/adobe-products/acrobat.png';
import reader from '../../../imgs/partners/adobe/adobe-products/reader.png';

const products = [
  ['Acrobat', acrobat, 'Create, edit, sign, and manage PDFs across every device.', 'أنشئ ملفات PDF وحررها ووقّعها وأدرها على كل جهاز.', 'https://www.adobe.com/acrobat/plans.html'],
  ['Acrobat Reader DC', reader, 'View, comment on, sign, and share PDF files with ease.', 'اعرض ملفات PDF وعلّق عليها ووقّعها وشاركها بسهولة.', 'https://www.adobe.com/acrobat/pdf-reader.html'],
  ['Adobe XD', adobeXd, 'Design, prototype, and share intuitive user experiences.', 'صمّم نماذج أولية وشارك تجارب مستخدم سهلة وواضحة.', 'https://helpx.adobe.com/xd/desktop.html'],
  ['After Effects', afterEffects, 'Create motion graphics and visual effects for any screen.', 'أنشئ رسومات متحركة ومؤثرات بصرية لأي شاشة.', 'https://www.adobe.com/products/aftereffects.html'],
  ['Dimension', dimension, 'Build photorealistic product scenes, mockups, and packaging.', 'أنشئ مشاهد ومنتجات ونماذج تغليف ثلاثية الأبعاد واقعية.', 'https://www.adobe.com/products/dimension.html'],
  ['Illustrator', illustrator, 'Create precise vector artwork, icons, and illustrations.', 'أنشئ رسومات متجهة دقيقة وأيقونات ورسومات توضيحية.', 'https://www.adobe.com/products/illustrator.html'],
  ['InDesign', indesign, 'Design polished layouts for print, digital, and publishing.', 'صمّم تخطيطات احترافية للطباعة والنشر الرقمي.', 'https://www.adobe.com/mena_en/products/indesign.html'],
  ['Lightroom', lightroom, 'Edit, organize, store, and share photos wherever you work.', 'حرّر الصور ونظّمها وخزّنها وشاركها أينما تعمل.', 'https://www.adobe.com/products/photoshop-lightroom.html'],
  ['Photoshop', photoshop, 'Edit images, composites, and artwork with professional tools.', 'حرّر الصور وادمجها وأنشئ أعمالاً فنية باستخدام أدوات احترافية.', 'https://www.adobe.com/products/photoshop.html'],
  ['Premiere Pro', premierePro, 'Edit professional films, social content, and video stories.', 'حرّر أفلاماً احترافية ومحتوى اجتماعياً وقصص فيديو.', 'https://www.adobe.com/products/premiere.html'],
];

const copy = {
  en: {
    breadcrumb: 'Partners', tagline: 'Create tomorrow. Together.',
    intro: 'Adobe is a global leader in creativity, multimedia, and digital marketing software. As a Certified Adobe Partner in Bahrain, Salahuddin Softtech Solutions provides Adobe software and licensing solutions tailored to each customer’s needs.',
    quote: 'Get a Quote', profile: 'Learn More', products: 'Products', productIntro: 'Adobe believes everyone has a story to tell. Adobe Creative Cloud helps creators at every stage turn ideas into finished work wherever they are. Adobe also pioneered the paper-to-digital transition with PDF, enabling people to scan, edit, share, and sign documents from anywhere. Businesses in Bahrain rely on Adobe to meet digital-transformation goals. As a leading and trusted Adobe partner in the Kingdom of Bahrain, Salahuddin Softtech Solutions helps organisations use their data and deliver personalised experiences that support growth and customer loyalty.', learnMore: 'View details',
  },
  ar: {
    breadcrumb: 'الشركاء', tagline: 'ابتكر الغد. معاً.',
    intro: 'تُعد أدوبي رائدة عالمياً في برمجيات الإبداع والوسائط المتعددة والتسويق الرقمي. وبصفتها شريك أدوبي معتمداً في البحرين، توفر صلاح الدين سوفتك سوليوشنس حلول برمجيات أدوبي وتراخيصها المصممة لتلبية احتياجات كل عميل.',
    quote: 'اطلب عرض سعر', profile: 'معرفة المزيد', products: 'المنتجات', productIntro: 'تؤمن أدوبي بأن لكل شخص قصة تستحق أن تُروى. وتساعد Adobe Creative Cloud المبدعين في كل مرحلة على تحويل الأفكار إلى أعمال مكتملة أينما كانوا. كما كانت أدوبي رائدة في التحول من الورق إلى الرقمي من خلال PDF، مما يتيح للناس مسح المستندات وتحريرها ومشاركتها وتوقيعها من أي مكان. تعتمد الشركات في البحرين على أدوبي لتحقيق أهداف التحول الرقمي. وباعتبارها شريكاً رائداً وموثوقاً لأدوبي في مملكة البحرين، تساعد صلاح الدين سوفتك سوليوشنس المؤسسات على استخدام بياناتها وتقديم تجارب مخصصة تدعم النمو وولاء العملاء.', learnMore: 'عرض التفاصيل',
  },
};

export default function AdobePage() {
  const { isArabic } = useLanguage();
  const text = copy[isArabic ? 'ar' : 'en'];
  return <div className="services-page adobe-page">
    <Navbar isVisible />
    <main>
      <section className="services-hero-section adobe-hero-section">
        <div className="services-hero-main">
          <div className="services-breadcrumb"><a href="/">Home</a> / {text.breadcrumb} / <span>Adobe</span></div>
          <div className="services-hero-grid adobe-hero-grid">
            <div className="services-hero-copy adobe-hero-copy">
              <h1 className="adobe-logo-title" aria-label="Adobe"><img src={adobeTitleDark} alt="" width="2500" height="1406" /></h1>
              <p className="services-tagline">{text.tagline}</p><p className="services-intro is-visible">{text.intro}</p>
              <div className="services-hero-actions-row"><div className="services-actions is-visible"><a className="btn-primary services-solid-btn" href="/contact?category=Adobe">{text.quote}</a><a className="btn-ghost" href="https://www.adobe.com/" target="_blank" rel="noreferrer">{text.profile}</a></div></div>
            </div>
            <div className="services-hero-art adobe-hero-art"><img src={adobeHero} className="adobe-hero-art--dark-theme" alt="Adobe software" width="1448" height="1086" fetchPriority="high" /><img src={adobeHeroDark} className="adobe-hero-art--light-theme" alt="Adobe software" width="1448" height="1086" fetchPriority="high" /></div>
          </div>
        </div>
      </section>
      <section className="services-section adobe-products-section"><div className="adobe-content-wrap"><h2 className="site-heading-small">{text.products}</h2><div className="adobe-overview-copy"><p>{text.productIntro}</p></div><div className="adobe-product-grid">{products.map(([name, icon, description, arabicDescription, productUrl]) => <article className="adobe-product-card" key={name}><img src={icon} alt="" width="150" height="150" loading="lazy" /><h3>{name}</h3><p>{isArabic ? arabicDescription : description}</p><a className="btn-ghost adobe-product-card-action" href={productUrl} target="_blank" rel="noreferrer">{text.learnMore}</a></article>)}</div></div></section>
    </main>
    <Footer />
  </div>;
}
