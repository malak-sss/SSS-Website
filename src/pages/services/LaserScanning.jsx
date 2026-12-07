import '../../../app.css';
import { useEffect } from 'react';
import {
  Box,
  Building2,
  Camera,
  CircleDot,
  Cuboid,
  FileCheck2,
  FileText,
  Gauge,
  Headset,
  Layers3,
  Map,
  MessageCircleQuestionMark,
  MonitorCog,
  Network,
  Radar,
  Ruler,
  ScanLine,
  ShieldCheck,
  Target,
  Timer,
  Users,
} from 'lucide-react';
import Navbar from '../../components/Navbar.jsx';
import Footer from '../../components/Footer.jsx';

import heroImage from '../../../imgs/services/3d-scanning/hero-img2.png';
import descriptionImage from '../../../imgs/services/3d-scanning/description-section2.png';
import gprImage from '../../../imgs/services/3d-scanning/gpr.png';
import architectureIcon from '../../../imgs/services/industry-icons/architecture.png';
import constructionIcon from '../../../imgs/services/industry-icons/construction2.png';
import heritageIcon from '../../../imgs/services/industry-icons/heritage.png';
import industrialIcon from '../../../imgs/services/industry-icons/manufacturing.png';
import oilGasIcon from '../../../imgs/services/industry-icons/oil-gas.png';
import realEstateIcon from '../../../imgs/services/industry-icons/real-estate.png';

function ServiceIcon({ icon: Icon, label, className = '' }) {
  return (
    <span className={`services-icon ${className}`.trim()} aria-hidden="true">
      {Icon ? <Icon size={24} strokeWidth={2.2} /> : label}
    </span>
  );
}

export default function LaserScanningPage() {
  useEffect(() => {
    if (window.location.hash !== '#gpr') return undefined;

    const frame = window.requestAnimationFrame(() => {
      document.getElementById('gpr')?.scrollIntoView({ block: 'start' });
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  const trustItems = [
    { icon: Gauge, title: 'High accuracy', text: 'millimetre-level precision' },
    { icon: Timer, title: 'Fast & efficient', text: 'capture for any project scale' },
    { icon: Network, title: 'Detailed deliverables', text: 'point clouds, 3D models & more' },
    { icon: Users, title: 'Experienced team', text: 'certified & industry-proven' },
    { icon: ShieldCheck, title: 'End-to-end service', text: 'from scan to final deliverables' },
  ];

  const dataBenefits = [
    {
      icon: Box,
      title: 'Existing Conditions Documentation',
      text: 'Capture accurate as-built conditions for renovations, retrofits and expansions.',
    },
    {
      icon: Cuboid,
      title: 'BIM & Digital Twins',
      text: 'High-quality point clouds and models for BIM, clash detection and coordination.',
    },
    {
      icon: ShieldCheck,
      title: 'Construction & Project Control',
      text: 'Track progress, verify work and ensure alignment with design intent.',
    },
    {
      icon: CircleDot,
      title: 'Facility & Asset Management',
      text: 'Create digital twins for operations, lifecycle management and maintenance.',
    },
  ];

  const deliverables = [
    { icon: Network, title: 'Point Clouds', text: 'High-density, accurate point cloud data.' },
    { icon: Cuboid, title: '3D Models', text: 'BIM-ready 3D models and LOD support.' },
    { icon: FileText, title: '2D Drawings', text: 'Plans, sections and elevation sheets.' },
    { icon: Camera, title: 'Virtual Tours', text: 'Immersive walkthroughs and visualisations.' },
    { icon: FileCheck2, title: 'Reports & Analysis', text: 'Clear insights for confident decisions.' },
  ];

  const applications = [
    { title: 'Architecture & Engineering', image: architectureIcon },
    { title: 'Construction', image: constructionIcon },
    { title: 'Heritage & Infrastructure', image: heritageIcon },
    { title: 'Commercial & Real Estate', image: realEstateIcon },
    { title: 'Oil & Gas', image: oilGasIcon },
    { title: 'Industrial Facilities', image: industrialIcon },
  ];

  const process = [
    ['01', MessageCircleQuestionMark, 'Understand Your Needs', 'We define objectives, scope and deliverables.'],
    ['02', MonitorCog, 'Site Visit & Data Capture', 'On-site scanning using high-precision equipment.'],
    ['03', ScanLine, 'Data Processing', 'Point cloud registration, cleaning and optimisation.'],
    ['04', Layers3, 'Modeling & Analysis', '3D modeling, QA/QC and validation.'],
    ['05', Headset, 'Deliver & Support', 'Delivery of final outputs and ongoing support.'],
  ];

  const gprPoints = [
    { icon: Radar, title: ['Utility', 'Detection'], text: 'Locate underground utilities below you.' },
    { icon: ShieldCheck, title: ['Concrete', 'Scanning'], text: 'Detect rebar, tendon and conduit in concrete.' },
    { icon: Target, title: ['Void & Anomaly', 'Detection'], text: 'Identify voids, cavities and subsurface anomalies.' },
    { icon: Map, title: ['Infrastructure', 'Assessment'], text: 'Assess roadways, bridges and structural elements.' },
  ];

  return (
    <div className="services-page services-page-scanning">
      <Navbar isVisible />

      <main>
        <section className="services-hero-section">
          <div className="services-hero-main">
            <div className="services-breadcrumb">
              <a href="/">Home</a> / Services / <span>3D Laser Scanning</span>
            </div>
            <div className="services-hero-grid services-scan-hero-grid">
              <div className="services-hero-copy">
                <h1 className="services-title">3D Laser Scanning</h1>
                <p className="services-tagline">Capture. Measure. Model. Precisely.</p>
                <p className="services-intro is-visible">
                  High-accuracy 3D laser scanning and reality capture services for projects across Bahrain that
                  transform complex environments into precise, intelligent data you can trust.
                </p>
                <div className="services-hero-actions-row">
                  <div className="services-actions is-visible">
                    <a className="btn-primary services-solid-btn" href="/contact?category=3D%20Laser%20Scanning">Get a Quote</a>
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
              <div className="services-hero-art services-scan-hero-art services-hero-visual" aria-hidden="true">
                <img
                  src={heroImage}
                  alt=""
                  width="1200"
                  height="659"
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

        <section className="services-section services-scan-data-section">
          <div className="services-scan-data-art" aria-hidden="true">
            <img
              src={descriptionImage}
              alt=""
              width="1000"
              height="1000"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="services-scan-data-copy">
            <h2 className="site-heading-medium">Accurate Data. Smarter Decisions.</h2>
            <p>
              Our 3D laser scanning services provide Bahrain project teams with precise, reliable data for design,
              construction, operations, and asset management. We capture existing conditions with speed and
              accuracy, reducing risk and improving project outcomes.
            </p>
            <div className="services-why-grid services-scan-benefit-grid">
              {dataBenefits.map(({ icon, title, text }) => (
                <article className="services-why-card services-scan-benefit-card" key={title}>
                  <ServiceIcon icon={icon} className="services-why-icon" />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="services-section services-process-section">
          <h2 className="site-heading-small">Our 3D Laser Scanning Process</h2>
          <div className="services-process-grid services-scan-process-grid">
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
          <h2 className="site-heading-small">Deliverables You Can Rely On</h2>
          <p className="services-section-intro services-scan-deliverables-intro">From raw data to intelligent models, we deliver the insights you need.</p>
          <div className="services-icon-strip-grid services-scan-deliverables-grid">
            {deliverables.map(({ icon, title, text }) => (
              <article className="services-icon-strip-card" key={title}>
                <ServiceIcon icon={icon} />
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="services-section services-scan-gpr-section" id="gpr">
          <div className="services-scan-gpr-art" aria-hidden="true">
            <img
              src={gprImage}
              alt=""
              width="800"
              height="532"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="services-scan-gpr-copy">
            <h2 className="site-heading-medium">Ground Penetrating Radar (GPR)</h2>
            <p className="services-scan-gpr-tagline">See beneath the surface with confidence.</p>
            <p>
              Our GPR services deliver non-destructive subsurface investigations across Bahrain, identifying
              utilities, voids, reinforcement, and underground structures with high accuracy and reliability.
            </p>
            <div className="services-scan-gpr-points">
              {gprPoints.map(({ icon, title, text }) => (
                <article className="services-feature-list-item services-scan-gpr-point" key={title.join(' ')}>
                  <div className="services-scan-gpr-point-heading">
                    <ServiceIcon icon={icon} className="services-large-line-icon" />
                    <h3>
                      {title.map((line) => (
                        <span key={line}>{line}</span>
                      ))}
                    </h3>
                  </div>
                  <div>
                    <p>{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="services-section">
          <h2 className="site-heading-small services-mobile-grid-heading">Applications Across Industries</h2>
          <div className="services-scan-application-grid">
            {applications.map(({ title, image }) => (
              <article className="services-scan-application-card" key={title}>
                <img
                  src={image}
                  alt=""
                  width="400"
                  height={image === architectureIcon ? 202 : 205}
                  loading="lazy"
                  decoding="async"
                />
                <h3>{title}</h3>
              </article>
            ))}
          </div>
        </section>

        <section className="site-final-cta site-final-cta--with-image services-final-cta services-scan-final-cta" id="quote">
          <img
            className="site-final-cta-img services-scan-final-cta-img"
            src={heroImage}
            alt=""
            aria-hidden="true"
            width="1200"
            height="659"
            loading="lazy"
            decoding="async"
          />
          <div>
            <h2 className="site-final-cta-title">Ready to capture reality with precision?</h2>
            <p className="site-final-cta-text">Let's discuss your project and deliver accurate data you can build on.</p>
          </div>
          <div className="site-final-cta-actions services-final-actions">
            <a className="btn-primary services-solid-btn" href="/contact?category=3D%20Laser%20Scanning&purpose=inquiry">Get in Touch</a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
