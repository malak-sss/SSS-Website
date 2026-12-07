import '../../../app.css';
import Navbar from '../../components/Navbar.jsx';
import Footer from '../../components/Footer.jsx';
import { useLanguage } from '../../i18n/LanguageContext.jsx';

import oracleHero from '../../../imgs/partners/oracle/oracle-hero.png';
import oracleHeroLight from '../../../imgs/partners/oracle/oracle-hero-light.png';
import oracleTitle from '../../../imgs/partners/oracle/oracle-title.png';

const copy = {
  en: {
    breadcrumb: 'Partners',
    intro: 'SSS supplies Oracle Primavera solutions for project planning, scheduling, and portfolio control. Our team provides licensing guidance, implementation, training, and local support for project teams across Bahrain.',
    quote: 'Get a Quote', profile: 'Learn More', about: 'About',
    aboutCopy: [
      'Oracle Primavera P6 is enterprise project management software for teams that need dependable project planning, scheduling, resource management, and portfolio control. It gives project-driven organisations a central environment for managing complex programmes, connected schedules, and delivery priorities. Built for construction, engineering, infrastructure, and capital projects, Primavera P6 supports work breakdown structures, critical path method (CPM) scheduling, baselines, resource levelling, and progress tracking. Project managers can coordinate multiple projects, review milestones and dependencies, and make informed decisions before delays affect delivery.',
      'SSS provides Oracle Primavera P6 licensing, implementation, configuration, training, and local support in Bahrain. We help teams establish practical planning and scheduling workflows that improve visibility across project scope, resources, costs, and timelines.',
    ],
  },
  ar: {
    breadcrumb: 'الشركاء',
    intro: 'توفر صلاح الدين سوفتك سوليوشنس حلول أوراكل بريمافيرا لتخطيط المشاريع والجدولة وإدارة المحافظ. ويقدم فريقنا إرشادات التراخيص والتنفيذ والتدريب والدعم المحلي لفرق المشاريع في جميع أنحاء البحرين.',
    quote: 'اطلب عرض سعر', profile: 'معرفة المزيد', about: 'نبذة',
    aboutCopy: [
      'أوراكل بريميفيرا P6 هو برنامج لإدارة المشاريع المؤسسية للفرق التي تحتاج إلى تخطيط موثوق للمشاريع والجدولة وإدارة الموارد والتحكم في المحافظ. ويوفر بيئة مركزية لإدارة البرامج المعقدة والجداول المترابطة وأولويات التنفيذ. صُمم بريميفيرا P6 لمشاريع الإنشاءات والهندسة والبنية التحتية والمشاريع الرأسمالية، ويدعم هياكل تقسيم العمل والجدولة بالمسار الحرج وخطط الأساس وتسوية الموارد وتتبع التقدم. ويمكن لمديري المشاريع تنسيق عدة مشاريع ومراجعة المعالم والاعتمادات واتخاذ قرارات مدروسة قبل أن تؤثر التأخيرات في التنفيذ.',
      'توفر صلاح الدين سوفتك سوليوشنس تراخيص أوراكل بريميفيرا P6 والتنفيذ والتهيئة والتدريب والدعم المحلي في البحرين. ونساعد الفرق على إنشاء مسارات عملية للتخطيط والجدولة تعزز الرؤية عبر نطاق المشروع والموارد والتكاليف والجداول الزمنية.',
    ],
  },
};

export default function OraclePage() {
  const { isArabic } = useLanguage();
  const text = copy[isArabic ? 'ar' : 'en'];
  return <div className="services-page adobe-page oracle-page">
    <Navbar isVisible />
    <main>
      <section className="services-hero-section adobe-hero-section">
        <div className="services-hero-main">
          <div className="services-breadcrumb"><a href="/">Home</a> / {text.breadcrumb} / <span>Oracle Primavera</span></div>
          <div className="services-hero-grid adobe-hero-grid">
            <div className="services-hero-copy adobe-hero-copy">
              <h1 className="autodesk-logo-title" aria-label="Oracle Primavera"><img src={oracleTitle} alt="" /></h1>
              <p className="services-intro is-visible">{text.intro}</p>
              <div className="services-hero-actions-row"><div className="services-actions is-visible"><a className="btn-primary services-solid-btn" href="/contact?category=Oracle%20Primavera">{text.quote}</a><a className="btn-ghost" href="https://www.oracle.com/middleeast/construction-engineering/primavera-p6/" target="_blank" rel="noreferrer">{text.profile}</a></div></div>
            </div>
            <div className="services-hero-art adobe-hero-art"><img src={oracleHero} className="adobe-hero-art--dark-theme" alt="Oracle Primavera software" width="1448" height="1086" fetchPriority="high" /><img src={oracleHeroLight} className="adobe-hero-art--light-theme" alt="Oracle Primavera software" width="1448" height="1086" fetchPriority="high" /></div>
          </div>
        </div>
      </section>
      <section className="services-section adobe-products-section">
        <div className="adobe-content-wrap">
          <h2 className="site-heading-small">{text.about}</h2>
          <div className="adobe-overview-copy oracle-about-copy">
            {text.aboutCopy.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <div className="oracle-video-wrap">
            <iframe
              title="Oracle Primavera P6 overview"
              src="https://www.youtube.com/embed/9sqTDjt_Zho?start=86"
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
