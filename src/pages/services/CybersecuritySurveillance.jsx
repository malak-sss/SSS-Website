import '../../../app.css';
import {
  Award,
  BarChart3,
  Bell,
  BrickWallShield,
  Boxes,
  CircleCheck,
  Cctv,
  Fingerprint,
  Headset,
  Lock,
  MapPin,
  Network,
  ScanEye,
  Settings,
  ShieldCheck,
  ShieldAlert,
  Truck,
  Users,
  Wrench,
} from 'lucide-react';
import Navbar from '../../components/Navbar.jsx';
import Footer from '../../components/Footer.jsx';

import heroImage from '../../../imgs/services/cybersecurity-surveillance/hero-img.png';
import integratedSecurityImage from '../../../imgs/services/cybersecurity-surveillance/integrated-security.png';
import dahuaLogo from '../../../imgs/services/cybersecurity-surveillance/logos/dahua-dark.png';
import dahuaLightLogo from '../../../imgs/services/cybersecurity-surveillance/logos/dahua-light.png';
import esetLogo from '../../../imgs/services/cybersecurity-surveillance/logos/eset.png';
import fortinetLogo from '../../../imgs/services/cybersecurity-surveillance/logos/fortinet-dark.png';
import fortinetLightLogo from '../../../imgs/services/cybersecurity-surveillance/logos/fortinet-light.png';
import hikvisionLogo from '../../../imgs/services/cybersecurity-surveillance/logos/hikvision.png';
import kasperskyLogo from '../../../imgs/services/cybersecurity-surveillance/logos/kaspersky.png';
import sophosLogo from '../../../imgs/services/cybersecurity-surveillance/logos/sophos.png';
import zktecoLogo from '../../../imgs/services/cybersecurity-surveillance/logos/zkteco.png';
import zktecoLightLogo from '../../../imgs/services/cybersecurity-surveillance/logos/zkteco-light.png';
import engineeringImage from '../../../imgs/services/industry-icons/engineering.png';
import financialImage from '../../../imgs/services/industry-icons/financial.png';
import healthcareImage from '../../../imgs/services/industry-icons/healthcare.png';
import manufacturingImage from '../../../imgs/services/industry-icons/manufacturing.png';
import oilGasImage from '../../../imgs/services/industry-icons/oil-gas.png';
import commercialImage from '../../../imgs/services/industry-icons/real-estate.png';

function ServiceIcon({ icon: Icon, className = '' }) {
  return (
    <span className={`services-icon ${className}`.trim()} aria-hidden="true">
      <Icon size={24} strokeWidth={2.2} />
    </span>
  );
}

export default function CybersecuritySurveillancePage() {
  const trustItems = [
    { icon: Award, title: 'Authorised', text: 'security partners' },
    { icon: Settings, title: 'Certified', text: 'deployment' },
    { icon: Truck, title: 'Local', text: 'installation' },
    { icon: Headset, title: 'Ongoing', text: 'maintenance' },
    { icon: MapPin, title: 'Bahrain & GCC', text: 'support' },
  ];

  const securityBenefits = [
    { icon: ShieldCheck, title: 'Physical & Digital Security', text: 'Protect your facilities, users and data.' },
    { icon: Users, title: 'Single Point of Contact', text: 'One team, one partner, complete accountability.' },
    { icon: Wrench, title: 'Professional Installation', text: 'Expert setup with minimal disruption.' },
    { icon: Bell, title: 'Remote Monitoring', text: '24/7 monitoring and real-time alerts.' },
    { icon: ShieldCheck, title: 'Local Warranty', text: 'Genuine products with local warranty support.' },
    { icon: BarChart3, title: 'Future-ready Solutions', text: 'Scalable systems that grow with your business.' },
  ];

  const solutions = [
    { icon: BrickWallShield, title: 'Firewalls', text: 'Network protection and secure traffic control.' },
    { icon: ShieldCheck, title: 'Endpoint Security', text: 'Protection for every user, device and workload.' },
    { icon: Cctv, title: 'CCTV Surveillance', text: 'Intelligent cameras and centralised monitoring.' },
    { icon: Fingerprint, title: 'Access Control', text: 'Secure entry using smart credentials and biometrics.' },
    { icon: Wrench, title: 'Installation & Maintenance', text: 'Professional deployment and dependable support.' },
  ];

  const securityPriorities = [
    { icon: ShieldAlert, title: 'Prevent Cyber Threats', text: 'Protect against malware, ransomware and unauthorised access.' },
    { icon: ScanEye, title: 'Monitor Your Facilities', text: '24/7 CCTV and intelligent surveillance for complete visibility.' },
    { icon: Lock, title: 'Control Building Access', text: 'Fingerprint, RFID and biometric authentication for authorised entry.' },
    { icon: Boxes, title: 'Centralise Security', text: 'Manage users, cameras and networks from one connected ecosystem.' },
  ];

  const partners = [
    { name: 'Fortinet', logo: fortinetLogo, lightLogo: fortinetLightLogo, desc: 'Enterprise firewalls, secure networking, SD-WAN and unified threat protection.' },
    { name: 'Sophos', logo: sophosLogo, desc: 'Endpoint, firewall and managed threat response for connected organisations.' },
    { name: 'Kaspersky', logo: kasperskyLogo, desc: 'Business endpoint protection, threat intelligence and advanced cyber defence.' },
    { name: 'ESET', logo: esetLogo, desc: 'Lightweight endpoint security and centralised protection for business devices.' },
    { name: 'Hikvision', logo: hikvisionLogo, desc: 'Intelligent CCTV, video management and integrated access control systems.' },
    { name: 'Dahua Technology', logo: dahuaLogo, lightLogo: dahuaLightLogo, desc: 'Network surveillance, smart video analytics and monitoring infrastructure.' },
    { name: 'ZKTeco', logo: zktecoLogo, lightLogo: zktecoLightLogo, desc: 'Biometric access control, smart credentials and workforce management.' },
  ];

  const ecosystemPoints = [
    'Stronger protection with layered security',
    'Centralised management for easier control',
    'Real-time visibility and alerts',
    'Faster response with coordinated alerts',
    'Scalable to fit your organisation',
    'Designed, installed and supported by SSS',
  ];

  const supportPoints = [
    'Firmware updates',
    'Firewall policy reviews',
    'Camera maintenance',
    'Regular health checks',
    'Warranty support',
    'Remote assistance',
  ];

  const industries = [
    { title: 'Engineering', image: engineeringImage },
    { title: 'Financial Institutions', image: financialImage },
    { title: 'Healthcare', image: healthcareImage },
    { title: 'Manufacturing', image: manufacturingImage },
    { title: 'Oil & Gas', image: oilGasImage },
    { title: 'Real Estate', image: commercialImage },
  ];

  return (
    <div className="services-page services-page-cybersecurity">
      <Navbar isVisible />

      <main>
        <section className="services-hero-section">
          <div className="services-hero-main">
            <div className="services-breadcrumb">
              <a href="/">Home</a> / Products / <span>Cybersecurity & Surveillance</span>
            </div>
            <div className="services-hero-grid services-cyber-hero-grid">
              <div className="services-hero-copy">
                <h1 className="services-title">Cybersecurity & Surveillance</h1>
                <p className="services-tagline">Protect Every Entry. Secure Every Network.</p>
                <p className="services-intro is-visible">
                  Protect your organisation in Bahrain with enterprise firewalls, CCTV surveillance, access control
                  systems, identity management, and endpoint security from globally trusted manufacturers.
                </p>
                <div className="services-hero-actions-row">
                  <div className="services-actions is-visible">
                    <a className="btn-primary services-solid-btn" href="/contact?category=Cybersecurity%20%26%20Surveillance">Get a Quote</a>
                    <a className="btn-ghost" href="/contact?category=Cybersecurity%20%26%20Surveillance">Speak to Our Security Team &rarr;</a>
                  </div>
                </div>
              </div>
              <div className="services-hero-art services-cyber-hero-art services-hero-visual" aria-hidden="true">
                <img
                  src={heroImage}
                  alt=""
                  width="1000"
                  height="540"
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

        <section className="services-section services-split-section services-hardware-why-section services-cyber-together-section">
          <div className="services-split-copy services-hardware-why-copy">
            <h2 className="site-heading-large">
              <span>Security That</span>
              <span>Works Together.</span>
            </h2>
            <p>
              Instead of buying CCTV from one company, firewalls from another, antivirus elsewhere, and
              access control separately, SSS designs integrated security solutions that protect your people,
              buildings, and digital infrastructure under one trusted partner.
            </p>
          </div>
          <div className="services-feature-list-grid services-hardware-benefit-grid">
            {securityBenefits.map(({ icon, title, text }) => (
              <article className="services-feature-list-item services-hardware-benefit" key={title}>
                <ServiceIcon icon={icon} className="services-large-line-icon" />
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="services-section services-cyber-solutions-section">
          <h2 className="site-heading-small services-mobile-grid-heading">Solutions We Provide</h2>
          <div className="services-logo-card-grid services-cyber-solution-grid">
            {solutions.map(({ icon, title, text }) => (
              <article className="services-logo-card services-cyber-solution-card" key={title}>
                <ServiceIcon icon={icon} className="services-cyber-card-icon" />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="services-section services-cyber-matters-section">
          <div className="services-split-copy services-cyber-section-intro">
            <h2 className="site-heading-large">Why Modern Security Matters</h2>
            <p>Integrated security systems do more than protect. They help your organisation operate smarter and safer.</p>
          </div>
          <div className="services-why-grid services-cyber-priority-grid">
            {securityPriorities.map(({ icon, title, text }) => (
              <article className="services-why-card services-cyber-priority-card" key={title}>
                <ServiceIcon icon={icon} className="services-why-icon" />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="services-section services-why-section services-cyber-ecosystem-section">
          <div className="services-why-pic services-cyber-ecosystem-art" aria-hidden="true">
            <img
              src={integratedSecurityImage}
              alt=""
              width="1015"
              height="824"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="services-why-content services-cyber-ecosystem-copy">
            <h2 className="site-heading-medium services-cyber-ecosystem-title">
              <span>Integrated Security.</span>
              <span>One Connected Ecosystem.</span>
            </h2>
            <p>
              Our solutions connect your security infrastructure—firewalls, cameras, access control,
              devices and users—into one unified system. This gives your team a complete view across
              every site, reduces blind spots, and helps them coordinate faster when an incident needs attention.
            </p>
            <ul className="services-check-list services-cyber-check-list">
              {ecosystemPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="services-section services-hardware-partners-section services-cyber-partners-section">
          <h2 className="site-heading-small services-mobile-grid-heading">Authorised supplier for:</h2>
          <div className="services-logo-card-grid services-hardware-partner-grid services-cyber-partner-grid">
            {partners.map(({ name, logo, lightLogo, desc }) => (
              <article className="services-logo-card services-hardware-partner-card" key={name}>
                <img
                  className={lightLogo ? 'services-cyber-partner-logo services-cyber-partner-logo--dark-theme' : 'services-cyber-partner-logo'}
                  src={logo}
                  alt={`${name} logo`}
                  loading="lazy"
                  decoding="async"
                />
                {lightLogo && (
                  <img
                    className="services-cyber-partner-logo services-cyber-partner-logo--light-theme"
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

        <section className="services-section services-hardware-amc-section services-cyber-support-section">
          <div className="services-split-copy services-hardware-amc-copy">
            <h2 className="site-heading-large">Protection Doesn’t End After Installation.</h2>
            <p>We provide ongoing maintenance and Bahrain-based support to keep your systems secure and performing at their best.</p>
          </div>
          <ul className="services-check-list services-hardware-check-list services-cyber-support-list">
            {supportPoints.map((point) => (
              <li key={point}>
                <CircleCheck aria-hidden="true" size={18} strokeWidth={2.1} />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <aside className="services-hardware-amc-card services-cyber-support-card">
            <div className="services-hardware-amc-card-content">
              <div className="services-hardware-amc-card-copy">
                <span className="services-hardware-amc-card-image">
                  <Headset aria-hidden="true" size={46} strokeWidth={1.8} />
                </span>
                <strong>
                  <span>Need a Security Assessment?</span>
                </strong>
              </div>
              <a className="btn-primary services-solid-btn" href="/contact?category=Cybersecurity%20%26%20Surveillance">
                Request one now &rarr;
              </a>
            </div>
          </aside>
        </section>

        <section className="services-section services-cyber-industries-section">
          <h2 className="site-heading-small services-mobile-grid-heading">Industries We Protect</h2>
          <div className="services-scan-application-grid services-cyber-industry-grid">
            {industries.map(({ title, image }) => (
              <article className="services-scan-application-card services-cyber-industry-card" key={title}>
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

        <section className="site-final-cta site-final-cta--with-image services-final-cta services-cyber-final-cta" id="quote">
          <ServiceIcon icon={ShieldCheck} className="services-cyber-final-cta-icon" />
          <div>
            <h2 className="site-final-cta-title">Ready to secure your organisation?</h2>
            <p className="site-final-cta-text">Let’s build a security solution tailored to your business.</p>
          </div>
          <div className="site-final-cta-actions services-final-actions">
            <a className="btn-primary services-solid-btn" href="/contact?category=Cybersecurity%20%26%20Surveillance&purpose=inquiry">Get in Touch</a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
