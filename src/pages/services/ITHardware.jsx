import '../../../app.css';
import {
  Award,
  BatteryCharging,
  BarChart3,
  CircleCheck,
  Droplets,
  Headset,
  MessageCircle,
  Settings,
  ShieldCheck,
  RectangleGoggles,
  Truck,
  Users,
  Wrench,
} from 'lucide-react';
import Navbar from '../../components/Navbar.jsx';
import Footer from '../../components/Footer.jsx';

import hardwareHeroImage from '../../../imgs/services/it-hardware/it-hero.png';
import vrImage from '../../../imgs/services/it-hardware/vr.png';
import amcImage from '../../../imgs/services/it-hardware/amc-img.png';
import ctaImage from '../../../imgs/services/it-hardware/cta-img.png';
import acerLogo from '../../../imgs/services/it-hardware/logos/acer.png';
import asusLogo from '../../../imgs/services/it-hardware/logos/asus.png';
import asusLightLogo from '../../../imgs/services/it-hardware/logos/asus-light.png';
import dellLogo from '../../../imgs/services/it-hardware/logos/dell.png';
import dellLightLogo from '../../../imgs/services/it-hardware/logos/dell-light.png';
import hpLogo from '../../../imgs/services/it-hardware/logos/hp.png';
import lenovoLogo from '../../../imgs/services/it-hardware/logos/lenovo.jpg';
import logitechLogo from '../../../imgs/services/it-hardware/logos/logitech.png';
import architectureImage from '../../../imgs/services/industry-icons/architecture.png';
import educationImage from '../../../imgs/services/industry-icons/educational.png';
import engineeringImage from '../../../imgs/services/industry-icons/engineering.png';
import financialImage from '../../../imgs/services/industry-icons/financial.png';
import governmentImage from '../../../imgs/services/industry-icons/government-public.png';
import healthcareImage from '../../../imgs/services/industry-icons/healthcare.png';
import oilGasImage from '../../../imgs/services/industry-icons/oil-gas.png';

function ServiceIcon({ icon: Icon, label, className = '' }) {
  return (
    <span className={`services-icon ${className}`.trim()} aria-hidden="true">
      {Icon ? <Icon size={24} strokeWidth={2.2} /> : label}
    </span>
  );
}

export default function ITHardwarePage() {
  const trustItems = [
    { icon: Award, title: 'Authorised supplier', text: 'of global brands' },
    { icon: Settings, title: 'Configured for', text: 'your environment' },
    { icon: Truck, title: 'Fast delivery', text: 'to Bahrain & GCC' },
    { icon: Headset, title: 'Local support', text: 'you can rely on' },
    { icon: ShieldCheck, title: 'End-to-end supply', text: 'setup & support' },
  ];

  const hardwareBenefits = [
    { icon: Users, title: 'Single point of contact', text: 'for your entire hardware stack' },
    { icon: Truck, title: 'Reliable delivery', text: 'and installation' },
    { icon: MessageCircle, title: 'Pre-sales consultancy', text: 'to find the right fit' },
    { icon: ShieldCheck, title: 'Local warranty support', text: 'and after-sales service' },
    { icon: Wrench, title: 'Professional configuration', text: 'and system build' },
    { icon: BarChart3, title: 'Scalable solutions', text: 'for growing teams' },
  ];

  const vrBenefits = [
    {
      icon: RectangleGoggles,
      title: 'VR Headsets',
      text: 'High-performance devices for training, simulation and immersive experiences.',
    },
    {
      icon: BatteryCharging,
      title: 'Charging & Storage',
      text: 'Secure multi-device charging and storage to keep equipment organised and ready.',
    },
    {
      icon: Droplets,
      title: 'Sanitisation',
      text: 'Built-in UV sanitisation to ensure devices are clean, hygienic and safe to use.',
    },
  ];

  const partners = [
    { name: 'Lenovo', logo: lenovoLogo, desc: 'ThinkStation and ThinkPad workstations built for engineering and design workflows.' },
    { name: 'HP', logo: hpLogo, desc: 'Enterprise desktops, laptops, and ZBook mobile workstations.' },
    { name: 'Dell Technologies', logo: dellLogo, lightLogo: dellLightLogo, desc: 'Precision workstations and PowerEdge servers for demanding environments.' },
    { name: 'ASUS', logo: asusLogo, lightLogo: asusLightLogo, desc: 'Professional monitors and workstation hardware.' },
    { name: 'Acer', logo: acerLogo, desc: 'Business laptops and desktop solutions.' },
    { name: 'Logitech', logo: logitechLogo, desc: 'Professional peripherals and collaboration hardware for modern workplaces.' },
  ];

  const amcPoints = [
    'Scheduled preventive maintenance visits',
    'Priority response for critical hardware failures',
    'Inventory tracking and lifecycle management',
    'Local technicians with direct escalation',
  ];

  const sectors = [
    { image: educationImage, title: 'Educational Institutions' },
    { image: engineeringImage, title: 'Engineering Firms' },
    { image: architectureImage, title: 'Architecture Practices' },
    { image: healthcareImage, title: 'Hospitals & Healthcare' },
    { image: financialImage, title: 'Financial Institutions' },
    { image: oilGasImage, title: 'Oil & Gas Operators' },
    { image: governmentImage, title: 'Government Departments' },
  ];

  return (
    <div className="services-page services-page-hardware">
      <Navbar isVisible />

      <main>
        <section className="services-hero-section">
          <div className="services-hero-main">
            <div className="services-breadcrumb">
              <a href="/">Home</a> / Products / <span>IT & Hardware Supply</span>
            </div>
            <div className="services-hero-grid services-hardware-hero-grid">
              <div className="services-hero-copy">
                <h1 className="services-title">
                  Enterprise IT & Hardware
                </h1>
                <p className="services-tagline">
                  Locally Supplied. Fully Supported.
                </p>
                <p className="services-intro is-visible">
                  Authorised supply of workstations, networking equipment, and peripherals from the world's
                  leading manufacturers, configured for your environment and backed by our local team.
                </p>
                <div className="services-hero-actions-row">
                  <div className="services-actions is-visible">
                    <a className="btn-primary services-solid-btn" href="#quote">Get a Quote</a>
                    <a className="btn-ghost" href="/contact">Speak to Our Team &rarr;</a>
                  </div>
                </div>
              </div>
              <div className="services-hero-art services-hardware-hero-art services-hero-visual" aria-hidden="true">
                <img
                  src={hardwareHeroImage}
                  alt=""
                  width="1200"
                  height="619"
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

        <section className="services-section services-split-section services-hardware-why-section">
          <div className="services-split-copy services-hardware-why-copy">
            <h2 className="site-heading-large">
              One Supplier. Zero Hassle.
            </h2>
            <p>
              Sourcing enterprise hardware in Bahrain should not mean managing five different vendors. SSS
              consolidates your hardware procurement into a single accountable relationship. We supply,
              configure, deliver, and support.
            </p>
          </div>
          <div className="services-feature-list-grid services-hardware-benefit-grid">
            {hardwareBenefits.map(({ icon, title, text }) => (
              <article className="services-feature-list-item services-hardware-benefit" key={title}>
                <ServiceIcon icon={icon} className="services-large-line-icon services-hardware-benefit-icon" />
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="services-section services-vr-section" aria-labelledby="vr-solutions-title">
          <div className="services-vr-layout">
            <div className="services-vr-art" aria-hidden="true">
              <img
                src={vrImage}
                alt=""
                width="1200"
                height="619"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="services-vr-copy">
              <h2 className="site-heading-large" id="vr-solutions-title">Enterprise VR Solutions.</h2>
              <p>
                Equip your teams with immersive technology built for training, education and professional
                environments. SSS supplies VR headsets alongside dedicated charging, storage and sanitisation
                stations to keep your devices ready, protected and performing at their best.
              </p>
              <a
                className="btn-primary services-solid-btn services-vr-action"
                href="/docs/vr-brochure.pdf"
                target="_blank"
                rel="noreferrer"
              >
                Download Our Brochure
              </a>
            </div>

            <div className="services-vr-benefits">
              {vrBenefits.map(({ icon, title, text }) => (
                <article className="services-vr-benefit" key={title}>
                  <ServiceIcon icon={icon} className="services-vr-benefit-icon" />
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="services-section services-hardware-partners-section">
          <h2 className="site-heading-small services-mobile-grid-heading">Authorised supplier for:</h2>
          <div className="services-logo-card-grid services-hardware-partner-grid">
            {partners.map(({ name, logo, lightLogo, desc }) => (
              <article className="services-logo-card services-hardware-partner-card" key={name}>
                <img
                  className={lightLogo ? 'services-hardware-partner-logo services-hardware-partner-logo--dark-theme' : 'services-hardware-partner-logo'}
                  src={logo}
                  alt={`${name} logo`}
                  loading="lazy"
                  decoding="async"
                />
                {lightLogo && (
                  <img
                    className="services-hardware-partner-logo services-hardware-partner-logo--light-theme"
                    src={lightLogo}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                  />
                )}
                <p>{desc}</p>
              </article>
            ))}
          </div>
          <div className="services-partners-action">
            <a className="btn-ghost" href="/#technology-partners">View All Technologies &rarr;</a>
          </div>
        </section>

        <section className="services-section services-split-section services-hardware-amc-section">
          <div className="services-split-copy services-hardware-amc-copy">
            <h2 className="site-heading-large">Protection Beyond the Purchase.</h2>
            <p>
              Hardware is only as good as the support behind it. SSS Annual Maintenance Contracts give your
              IT team a direct line to local expertise across preventive maintenance, priority response,
              and scheduled servicing.
            </p>
          </div>
          <ul className="services-check-list services-hardware-check-list">
            {amcPoints.map((point) => (
              <li key={point}>
                <CircleCheck aria-hidden="true" size={18} strokeWidth={2.1} />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <aside className="services-hardware-amc-card">
            <div className="services-hardware-amc-card-content">
              <div className="services-hardware-amc-card-copy">
                <span className="services-hardware-amc-card-image">
                  <img
                    src={amcImage}
                    alt=""
                    width="382"
                    height="422"
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <strong>
                  <span>Keep your systems running</span>
                  <span>at peak performance.</span>
                </strong>
              </div>
              <a className="btn-primary services-solid-btn" href="/contact">Request an AMC Quote &rarr;</a>
            </div>
          </aside>
        </section>

        <section className="services-section services-hardware-sectors-section">
          <h2 className="site-heading-small services-mobile-grid-heading">Who We Supply</h2>
          <div className="services-scan-application-grid services-hardware-supply-grid">
            {sectors.map(({ image, title }) => (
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

        <section className="site-final-cta site-final-cta--with-image services-final-cta services-hardware-final-cta" id="quote">
          <img
            className="site-final-cta-img services-hardware-final-cta-img"
            src={ctaImage}
            alt=""
            aria-hidden="true"
            width="300"
            height="289"
            loading="lazy"
            decoding="async"
          />
          <div>
            <h2 className="site-final-cta-title">Ready to power your business with the right hardware?</h2>
            <p className="site-final-cta-text">Let's build the right solution for your team.</p>
          </div>
          <div className="site-final-cta-actions services-final-actions">
            <a className="btn-primary services-solid-btn" href="/contact">Get in Touch</a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
