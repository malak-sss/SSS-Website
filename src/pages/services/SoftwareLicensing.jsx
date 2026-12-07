import '../../../app.css';
import { useState } from 'react';
import { useLanguage } from '../../i18n/LanguageContext.jsx';
import {
  Award,
  Brain,
  Cog,
  Gauge,
  Headset,
  MessageCircleQuestionMark,
  MonitorCog,
  PhoneCall,
  ShieldCheck,
  ShoppingCart,
  Target,
  Users,
} from 'lucide-react';
import { Typewriter } from '../../components/ui/typewriter-text.jsx';
import Navbar from '../../components/Navbar.jsx';
import Footer from '../../components/Footer.jsx';

import slHeroImage from '../../../imgs/services/software-licensing/hero-img2.png';
import whySoftwareImage from '../../../imgs/services/software-licensing/why-software.png';
import licensingBeginningImage from '../../../imgs/services/software-licensing/licensing-beginning.png';
import subscriptionGuideImage from '../../../imgs/services/software-licensing/subscription-guide.png';
import autodeskLogoDark from '../../../imgs/services/software-licensing/logos/autodesk-icon-dark.png';
import autodeskLogoLight from '../../../imgs/services/software-licensing/logos/autodesk-icon-light.png';
import bentleyLogo from '../../../imgs/services/software-licensing/logos/bentley-icon.png';
import adobeLogo from '../../../imgs/services/software-licensing/logos/adobe-icon.png';
import sketchupLogo from '../../../imgs/services/software-licensing/logos/sketchup-icon.png';
import lumionLogo from '../../../imgs/services/software-licensing/logos/lumion-icon.png';
import primaveraLogo from '../../../imgs/services/software-licensing/logos/oracle-icon.png';
import architectureImage from '../../../imgs/services/industry-icons/architecture.png';
import constructionImage from '../../../imgs/services/industry-icons/construction2.png';
import governmentImage from '../../../imgs/services/industry-icons/government-public.png';
import infrastructureImage from '../../../imgs/services/industry-icons/infrastructure.png';
import manufacturingImage from '../../../imgs/services/industry-icons/manufacturing.png';
import realEstateImage from '../../../imgs/services/industry-icons/real-estate.png';


function ServiceIcon({ icon: Icon, label, className = '' }) {
  return (
    <span className={`services-icon ${className}`.trim()} aria-hidden="true">
      {Icon ? <Icon size={24} strokeWidth={2.2} /> : label}
    </span>
  );
}

export default function SoftwareLicensingPage() {
  const { isArabic } = useLanguage();
  const [isServiceTaglineComplete, setIsServiceTaglineComplete] = useState(false);

  const software = [
    { name: 'Autodesk', logo: autodeskLogoDark, lightLogo: autodeskLogoLight, desc: 'AutoCAD, Revit, Civil 3D, Navisworks, InfraWorks and more.', href: isArabic ? '/ar/autodesk' : '/autodesk' },
    { name: 'Adobe', logo: adobeLogo, desc: 'Creative Cloud for design, visualization, documentation and marketing.', href: isArabic ? '/ar/adobe' : '/adobe' },
    { name: 'Bentley', logo: bentleyLogo, desc: 'MicroStation, OpenBuildings, ProjectWise and infrastructure tools.', href: isArabic ? '/ar/bentley-systems' : '/bentley-systems' },
    { name: 'SketchUp', logo: sketchupLogo, desc: '3D modeling made simple, fast and practical for project teams.', href: isArabic ? '/ar/sketchup' : '/sketchup' },
    { name: 'Lumion', logo: lumionLogo, desc: 'Real-time rendering and visualization workflows made easy.', href: isArabic ? '/ar/lumion' : '/lumion' },
    { name: 'Oracle Primavera', logo: primaveraLogo, desc: 'Project planning, scheduling and portfolio control.', href: isArabic ? '/ar/primavera' : '/primavera' },
  ];

  const trustItems = [
    { icon: Award, title: 'Authorized reseller', text: 'of global AEC brands' },
    { icon: Users, title: 'Expert training', text: 'and certification' },
    { icon: PhoneCall, title: 'Local support', text: 'you can rely on' },
    { icon: MonitorCog, title: 'Implementation', text: 'and customization' },
    { icon: ShieldCheck, title: 'Flexible licensing', text: 'options' },
  ];

  const softwareBenefits = [
    { icon: Target, title: 'Reduce Design Errors', text: 'Detect clashes early and minimize rework.' },
    { icon: Gauge, title: 'Deliver Projects Faster', text: 'Automate tasks and streamline workflows.' },
    { icon: Users, title: 'Improve Collaboration', text: 'Connect teams and data across every stage.' },
    { icon: ShieldCheck, title: 'Future-proof Your Business', text: 'Adopt digital workflows that scale with you.' },
  ];

  const process = [
    ['01', MessageCircleQuestionMark, 'Understand Your Needs', 'We assess your goals and challenges.'],
    ['02', MonitorCog, 'Recommend The Right Tools', 'We advise the best software for you.'],
    ['03', ShoppingCart, 'License & Procurement', 'We handle licensing and procurement.'],
    ['04', Cog, 'Implement & Customize', 'We set up and tailor to your workflow.'],
    ['05', Brain, 'Train Your Team', 'Hands-on training for lasting impact.'],
    ['06', Headset, 'Support & Optimize', 'Ongoing support to keep you ahead.'],
  ];

  const licensingGuides = [
    {
      title: 'Licensing is Just the Beginning',
      image: licensingBeginningImage,
      text: 'Every software purchase through SSS comes with access to authorised training delivered by certified instructors. Whether you need onboarding for a new team, advanced workflow training, or a bespoke implementation programme, we build it around your project environment, not a generic syllabus.',
      points: [
        'On-site classroom training across Bahrain and the GCC',
        'Remote and hybrid sessions',
        'Custom workflow-specific modules',
        'Autodesk Authorised Training Centre programmes',
      ],
    },
    {
      title: "Choosing the Right License",
      image: subscriptionGuideImage,
      text: 'Software licensing has changed significantly over the past few years. SSS helps organisations navigate subscription models, token-based access, multi-seat agreements, and education pricing, ensuring you pay only for what you need and nothing you do not.',
      points: [
        'Vendor-neutral licensing advice',
        'Optimised for your budget',
        'Flexible contracts that scale',
        'Local support throughout the licence lifecycle',
      ],
    },
  ];

  const industries = [
    { title: 'Architecture & Design Firms', image: architectureImage },
    { title: 'Real Estate & Developers', image: realEstateImage },
    { title: 'Infrastructure & Utilities', image: infrastructureImage },
    { title: 'Manufacturing & Industrial', image: manufacturingImage },
    { title: 'Construction & Contractors', image: constructionImage },
    { title: 'Government & Public Sector', image: governmentImage },
  ];

  return (
    <div className="services-page services-page-software">
      <Navbar isVisible />

      <main>
        <section className="services-hero-section">
          <div className="services-hero-main">
            <div className="services-breadcrumb">
              <a href="/">Home</a> / Products / <span>Software & Licensing</span>
            </div>
            <div className="services-hero-grid">
              <div className="services-hero-copy">
                <h1 className="services-title" data-no-translate>
                  {isArabic ? 'برمجيات وتراخيص العمارة والهندسة' : 'AEC Software & Licensing'}
                </h1>
                <p className="services-tagline">
                  <Typewriter
                    text="Design. Build. Deliver. Smarter."
                    speed={18}
                    onComplete={() => setIsServiceTaglineComplete(true)}
                    renderText={(displayText, cursor) => <>{displayText}{cursor}</>}
                  />
                </p>
                <p className={isServiceTaglineComplete ? 'services-intro is-visible' : 'services-intro'}>
                  We provide industry-leading AEC software and licensing solutions for project teams across Bahrain,
                  backed by expert training, implementation, and ongoing support to help you deliver with confidence.
                </p>
                <div className="services-hero-actions-row">
                  <div className={isServiceTaglineComplete ? 'services-actions is-visible' : 'services-actions'}>
                    <a className="btn-primary services-solid-btn" href="/contact?category=AEC%20Software%20%26%20Licensing">Get a Quote</a>
                    <a
                      className="btn-ghost"
                      href="/docs/SSS%20-%20Company%20Profile.pdf"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Download Company Profile
                    </a>
                  </div>
                </div>
              </div>
              <div className="services-hero-art" aria-hidden="true">
                <div className="services-monitor services-hero-visual">
                  <img
                    src={slHeroImage}
                    alt=""
                    width="1100"
                    height="754"
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="services-trust-row">
            {trustItems.map(({ icon, title, text }) => (
              <div className="services-trust-item" key={title}>
                <ServiceIcon icon={icon} className="services-trust-icon" />
                <div>
                  <strong>{title}</strong>
                  <span>{text}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="services-section services-why-section">
          <div className="services-why-pic" aria-hidden="true">
            <img
              src={whySoftwareImage}
              alt=""
              width="1000"
              height="715"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="services-why-content">
            <h2 className="site-heading-small">Why Modern AEC Software Matters</h2>
            <p>
              The right software powers better decisions, stronger collaboration, and more successful project
              outcomes for architecture, engineering, and construction teams working across Bahrain.
            </p>
            <div className="services-why-grid">
              {softwareBenefits.map(({ icon, title, text }) => (
                <article className="services-why-card" key={title}>
                  <ServiceIcon icon={icon} className="services-why-icon" />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="services-section">
          <h2 className="site-heading-small services-mobile-grid-heading">Software We Provide</h2>
          <div className="services-software-grid">
            {software.map((item) => (
              <a className="services-software-card" href={item.href} key={item.name}>
                <img
                  className={item.lightLogo ? 'services-software-logo services-software-logo--dark-theme' : 'services-software-logo'}
                  src={item.logo}
                  alt={`${item.name} logo`}
                  loading="lazy"
                  decoding="async"
                />
                {item.lightLogo && (
                  <img
                    className="services-software-logo services-software-logo--light-theme"
                    src={item.lightLogo}
                    alt={`${item.name} logo`}
                    loading="lazy"
                    decoding="async"
                  />
                )}
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
              </a>
            ))}
          </div>
          <div className="services-partners-action">
            <a className="btn-ghost" href="/#technology-partners">View All Technologies &rarr;</a>
          </div>
        </section>

        <section className="services-section services-licensing-guide-section">
          <div className="services-licensing-guide-grid">
            {licensingGuides.map(({ title, image, text, points }) => (
              <article className="services-licensing-guide-card" key={title}>
                <div className="services-licensing-guide-heading">
                  <div className="services-licensing-guide-art" aria-hidden="true">
                    <img
                      src={image}
                      alt=""
                      width="400"
                      height={image === licensingBeginningImage ? 215 : 261}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <h2 className="site-heading-medium">{title}</h2>
                </div>
                <div className="services-licensing-guide-copy">
                  <p>{text}</p>
                  {points.length > 0 && (
                    <ul>
                      {points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="services-section services-process-section">
          <h2 className="site-heading-small">Our Process</h2>
          <div className="services-process-grid">
            {process.map(([step, icon, title, text]) => (
              <article className="services-process-card" key={step}>
                <ServiceIcon icon={icon} className="services-process-icon" />
                <div className="services-process-text">
                  <span>{step}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="services-section">
          <h2 className="site-heading-small services-mobile-grid-heading">Industries We Serve</h2>
          <div className="services-scan-application-grid">
            {industries.map(({ title, image }) => (
              <article className="services-scan-application-card" key={title}>
                <img
                  src={image}
                  alt=""
                  width="400"
                  height={image === architectureImage ? 202 : 205}
                  loading="lazy"
                  decoding="async"
                />
                <h3>{title}</h3>
              </article>
            ))}
          </div>
        </section>

        <section className="site-final-cta site-final-cta--with-image services-final-cta services-software-final-cta" id="quote">
          <ServiceIcon icon={Headset} className="services-software-final-cta-icon" />
          <div>
            <h2 className="site-final-cta-title">Ready to equip your team with the best?</h2>
            <p className="site-final-cta-text">Let's find the right software solution for your project.</p>
          </div>
          <div className="site-final-cta-actions services-final-actions">
            <a className="btn-primary services-solid-btn" href="/contact?category=AEC%20Software%20%26%20Licensing&purpose=inquiry">Get in Touch</a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
