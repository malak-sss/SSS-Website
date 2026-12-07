import '../../../app.css';
import { useEffect, useRef } from 'react';
import Navbar from '../../components/Navbar.jsx';
import Footer from '../../components/Footer.jsx';
import { useLanguage } from '../../i18n/LanguageContext.jsx';

import bentleyHero from '../../../imgs/partners/bentley/bentley hero.png';
import bentleyHeroDark from '../../../imgs/partners/bentley/bentley-hero-dark.png';
import buyBentleyTitle from '../../../imgs/partners/bentley/buybentley.png';

const copy = {
  en: {
    breadcrumb: 'Partners', tagline: 'Expertise where it matters most.',
    intro: 'SSS is a trusted Bentley Systems partner in Bahrain, supplying Bentley software and licensing for infrastructure, engineering, and construction teams. We provide implementation, training, and local support across Bahrain.',
    quote: 'Get a Quote', profile: 'Learn More',
  },
  ar: {
    breadcrumb: 'الشركاء', tagline: 'خبرة حيث تهم أكثر.',
    intro: 'تُعد صلاح الدين سوفتك سوليوشنس شريكاً موثوقاً لبنتلي سيستمز في البحرين، وتوفر برمجيات بنتلي والتراخيص لفرق البنية التحتية والهندسة والإنشاءات. كما نقدم التنفيذ والتدريب والدعم المحلي في جميع أنحاء البحرين.',
    quote: 'اطلب عرض سعر', profile: 'معرفة المزيد',
  },
};

export default function BuyBentleyPage() {
  const { isArabic } = useLanguage();
  const text = copy[isArabic ? 'ar' : 'en'];
  const showcaseHostRef = useRef(null);

  useEffect(() => {
    const host = showcaseHostRef.current;
    if (!host) return undefined;

    const script = document.createElement('script');
    script.className = 'CspSyndicationScript';
    script.type = 'text/javascript';
    script.async = true;
    script.setAttribute('rel', 'nofollow');
    script.src = 'https://publisher.impartner.io/Csp/?vendorName=virtuosity-partner-program&partnerId=08d9520c-d343-3dec-3fb2-cd0006060d79';
    host.appendChild(script);

    return () => script.remove();
  }, []);
  return <div className="services-page adobe-page bentley-page buy-bentley-page">
    <Navbar isVisible />
    <main>
      <section className="services-hero-section adobe-hero-section">
        <div className="services-hero-main">
          <div className="services-breadcrumb"><a href="/">Home</a> / {text.breadcrumb} / <a href="/bentley-systems">Bentley</a> / <span>Buy Bentley</span></div>
          <div className="services-hero-grid adobe-hero-grid">
            <div className="services-hero-copy adobe-hero-copy">
              <h1 className="autodesk-logo-title" aria-label="Buy Bentley"><img src={buyBentleyTitle} alt="" /></h1>
              <p className="services-tagline">{text.tagline}</p><p className="services-intro is-visible">{text.intro}</p>
              <div className="services-hero-actions-row"><div className="services-actions is-visible"><a className="btn-primary services-solid-btn" href="/contact?category=Bentley%20Systems">{text.quote}</a><a className="btn-ghost" href="https://www.bentley.com/" target="_blank" rel="noreferrer">{text.profile}</a></div></div>
            </div>
            <div className="services-hero-art adobe-hero-art"><img src={bentleyHero} className="adobe-hero-art--dark-theme" alt="Bentley software" width="1448" height="1086" fetchPriority="high" /><img src={bentleyHeroDark} className="adobe-hero-art--light-theme" alt="Bentley software" width="1448" height="1086" fetchPriority="high" /></div>
          </div>
        </div>
      </section>
      <section className="services-section adobe-products-section buy-bentley-showcase-section">
        <div className="adobe-content-wrap buy-bentley-showcase-host" ref={showcaseHostRef}>
          <div className="showcase" />
        </div>
      </section>
    </main>
    <Footer />
  </div>;
}
