import '../../../app.css';
import {
  ArrowUpNarrowWide,
  Brain,
  ChartColumnIncreasing,
  ChartNoAxesCombined,
  Cloud,
  Code2,
  Database,
  Headset,
  Laptop,
  Lightbulb,
  Link2,
  MessageCircleQuestionMark,
  MonitorCog,
  Rocket,
  Smartphone,
  Users,
  Workflow,
} from 'lucide-react';
import Navbar from '../../components/Navbar.jsx';
import Footer from '../../components/Footer.jsx';

import heroImage from '../../../imgs/services/app-ai/hero-img.png';
import whyCustomImage from '../../../imgs/services/app-ai/why-custom.png';
import finalCtaImage from '../../../imgs/services/app-ai/final-cta.png';
import digitalOceanLogo from '../../../imgs/services/app-ai/logos/digital-ocean.png';
import javaLogo from '../../../imgs/services/app-ai/logos/java.png';
import nodeLogo from '../../../imgs/services/app-ai/logos/nodejs-dark.png';
import nodeLightLogo from '../../../imgs/services/app-ai/logos/nodejs-light.png';
import postgresLogo from '../../../imgs/services/app-ai/logos/postgresql-dark.png';
import postgresLightLogo from '../../../imgs/services/app-ai/logos/postgresql-light.png';
import reactLogo from '../../../imgs/services/app-ai/logos/react.png';
import supabaseLogo from '../../../imgs/services/app-ai/logos/supabase.png';
import supabaseLightLogo from '../../../imgs/services/app-ai/logos/supabase-light.png';
import tensorflowLogo from '../../../imgs/services/app-ai/logos/tensorflow.png';
import typescriptLogo from '../../../imgs/services/app-ai/logos/typescript.png';
import constructionImage from '../../../imgs/services/industry-icons/construction2.png';
import educationImage from '../../../imgs/services/industry-icons/educational.png';
import financialImage from '../../../imgs/services/industry-icons/financial.png';
import infrastructureImage from '../../../imgs/services/industry-icons/infrastructure.png';
import manufacturingImage from '../../../imgs/services/industry-icons/manufacturing.png';
import realEstateImage from '../../../imgs/services/industry-icons/real-estate.png';

function ServiceIcon({ icon: Icon, label, className = '' }) {
  return (
    <span className={`services-icon ${className}`.trim()} aria-hidden="true">
      {Icon ? <Icon size={24} strokeWidth={2.1} /> : label}
    </span>
  );
}

export default function DigitalSolutionsAIPage() {
  const trustItems = [
    { icon: Workflow, title: 'Custom-built', text: 'for your workflows' },
    { icon: Brain, title: 'AI-powered', text: 'automation' },
    { icon: Cloud, title: 'Secure cloud', text: 'deployment' },
    { icon: Users, title: 'Local development', text: 'team' },
    { icon: Headset, title: 'Long-term', text: 'support' },
  ];

  const solutions = [
    {
      icon: ChartNoAxesCombined,
      title: 'Business Dashboards',
      text: 'Real-time KPIs, reporting, and decision-ready analytics.',
    },
    {
      icon: MonitorCog,
      title: 'ERP & Internal Platforms',
      text: 'Purpose-built systems aligned with how your teams work.',
    },
    {
      icon: Brain,
      title: 'AI & Automation Solutions',
      text: 'Assistants and workflows that remove repetitive work.',
    },
    {
      icon: Smartphone,
      title: 'Mobile Applications',
      text: 'Cross-platform applications for teams and customers.',
    },
    {
      icon: Laptop,
      title: 'Web Applications',
      text: 'Secure, scalable platforms built for real operations.',
    },
    {
      icon: Link2,
      title: 'API & System Integrations',
      text: 'Connect data, tools, and business-critical services.',
    },
  ];

  const customBenefits = [
    {
      icon: Users,
      title: 'Built Around You',
      text: 'Bespoke solutions tailored to your processes.',
    },
    {
      icon: Lightbulb,
      title: 'AI That Solves Real Problems',
      text: 'Practical intelligence that improves efficiency and insight.',
    },
    {
      icon: ChartColumnIncreasing,
      title: 'Scalable & Future-ready',
      text: 'Stable foundations designed to grow with your business.',
    },
    {
      icon: ArrowUpNarrowWide,
      title: 'From Idea to Long-term Growth',
      text: 'Ongoing improvement and support beyond launch.',
    },
  ];

  const technologies = [
    { name: 'React', logo: reactLogo, text: 'Responsive web interfaces' },
    { name: 'Node.js', logo: nodeLogo, lightLogo: nodeLightLogo, text: 'Scalable server-side services' },
    { name: 'TypeScript', logo: typescriptLogo, text: 'Maintainable application code' },
    { name: 'TensorFlow', logo: tensorflowLogo, text: 'Machine learning systems' },
    { name: 'DigitalOcean', logo: digitalOceanLogo, text: 'Secure cloud infrastructure' },
    { name: 'Supabase', logo: supabaseLogo, lightLogo: supabaseLightLogo, text: 'Managed backend services' },
    { name: 'PostgreSQL', logo: postgresLogo, lightLogo: postgresLightLogo, text: 'Reliable relational data' },
    { name: 'Java', logo: javaLogo, text: 'Enterprise application services' },
  ];

  const process = [
    ['01', MessageCircleQuestionMark, 'Understand', 'We learn your business, users, and challenges.'],
    ['02', Workflow, 'Prototype', 'We design and validate the right solution.'],
    ['03', Code2, 'Build', 'We develop with clean, scalable code.'],
    ['04', Database, 'Refine', 'We test, improve, and perfect the experience.'],
    ['05', Rocket, 'Launch', 'We deploy securely and smoothly.'],
    ['06', ChartNoAxesCombined, 'Grow', 'We support, maintain, and evolve your platform.'],
  ];

  const industries = [
    { title: 'Financial Institutions', image: financialImage },
    { title: 'Education & Training', image: educationImage },
    { title: 'Real Estate & Developers', image: realEstateImage },
    { title: 'Infrastructure & Utilities', image: infrastructureImage },
    { title: 'Construction & Contractors', image: constructionImage },
    { title: 'Manufacturing & Industrial', image: manufacturingImage },
  ];

  return (
    <div className="services-page services-page-web-ai">
      <Navbar isVisible />

      <main>
        <section className="services-hero-section">
          <div className="services-hero-main">
            <div className="services-breadcrumb">
              <a href="/">Home</a> / Services / <span>Digital Solutions & AI</span>
            </div>

            <div className="services-hero-grid services-webai-hero-grid">
              <div className="services-hero-copy">
                <h1 className="services-title">Digital Solutions & AI</h1>
                <p className="services-tagline">Software Built Around Your Business.</p>
                <p className="services-intro is-visible">
                  We design and develop secure web applications, internal platforms, AI-powered solutions,
                  and digital products tailored to the way organisations in Bahrain work.
                </p>
                <div className="services-hero-actions-row">
                  <div className="services-actions is-visible">
                    <a className="btn-primary services-solid-btn" href="/contact?category=Digital%20Solutions%20%26%20AI&purpose=inquiry">Discuss Your Project</a>
                    <a className="btn-ghost" href="#solutions">View Our Capabilities &rarr;</a>
                  </div>
                </div>
              </div>

              <div className="services-hero-art services-hero-visual services-webai-hero-art" aria-hidden="true">
                <img
                  src={heroImage}
                  alt=""
                  width="1200"
                  height="448"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                />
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

        <section className="services-section services-webai-solutions-section" id="solutions">
          <h2 className="site-heading-small services-mobile-grid-heading">Solutions We Build</h2>
          <p className="services-section-intro services-webai-solutions-intro">
            Our capabilities are not limits: every solution is customised around the workflows, goals, and
            operational needs of each client in Bahrain.
          </p>
          <div className="services-logo-card-grid services-webai-solution-grid">
            {solutions.map(({ icon, title, text }) => (
              <article className="services-logo-card services-webai-solution-card" key={title}>
                <ServiceIcon icon={icon} className="services-webai-solution-icon" />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="services-section services-why-section services-webai-why-section">
          <div className="services-why-pic services-webai-why-art" aria-hidden="true">
            <img
              src={whyCustomImage}
              alt=""
              width="1000"
              height="784"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="services-why-content services-webai-why-content">
            <h2 className="site-heading-large">Why Custom Software Makes a Difference</h2>
            <p>
              Every business is different. Your workflows, challenges, and goals are unique—and your software
              should be too. We create digital solutions for Bahrain organisations that streamline operations,
              connect systems, and help teams achieve more.
            </p>
            <div className="services-feature-list-grid services-webai-benefit-grid">
              {customBenefits.map(({ icon, title, text }) => (
                <article className="services-feature-list-item services-webai-benefit" key={title}>
                  <ServiceIcon icon={icon} className="services-large-line-icon" />
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="services-section services-webai-stack-section">
          <h2 className="site-heading-small services-mobile-grid-heading">Technology We Build With</h2>
          <p className="services-section-intro services-webai-stack-intro">
            Proven technologies selected around the security, performance, and integration needs of each project.
          </p>
          <div className="services-logo-card-grid services-webai-stack-grid">
            {technologies.map(({ name, logo, lightLogo, text }) => (
              <article className="services-logo-card services-webai-stack-card" key={name}>
                <img
                  className={lightLogo ? 'services-webai-stack-logo services-webai-stack-logo--dark-theme' : 'services-webai-stack-logo'}
                  src={logo}
                  alt={`${name} logo`}
                  loading="lazy"
                  decoding="async"
                />
                {lightLogo && (
                  <img
                    className="services-webai-stack-logo services-webai-stack-logo--light-theme"
                    src={lightLogo}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                  />
                )}
                <p>{text}</p>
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

        <section className="services-section services-webai-industries-section">
          <h2 className="site-heading-small services-mobile-grid-heading">Industries We Serve</h2>
          <div className="services-scan-application-grid">
            {industries.map(({ title, image }) => (
              <article className="services-scan-application-card" key={title}>
                <img
                  src={image}
                  alt=""
                  width="400"
                  height="205"
                  loading="lazy"
                  decoding="async"
                />
                <h3>{title}</h3>
              </article>
            ))}
          </div>
        </section>

        <section
          className="site-final-cta site-final-cta--with-image services-final-cta services-webai-final-cta"
          id="quote"
        >
          <img
            className="site-final-cta-img services-webai-final-cta-img"
            src={finalCtaImage}
            alt=""
            aria-hidden="true"
            width="222"
            height="223"
            loading="lazy"
            decoding="async"
          />
          <div>
            <h2 className="site-final-cta-title">Let&apos;s Build Something That Drives Real Results.</h2>
            <p className="site-final-cta-text">
              Share your idea with us and we&apos;ll turn it into powerful software that makes an impact.
            </p>
          </div>
          <div className="site-final-cta-actions services-final-actions">
            <a className="btn-primary services-solid-btn" href="/contact?category=Digital%20Solutions%20%26%20AI&purpose=inquiry">
              Discuss Your Project
            </a>
            <a
              className="btn-ghost"
              href="/docs/SSS-AI-Profile.pdf"
              download="SSS-AI-Profile.pdf"
            >
              Download our Profile
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
