import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useCountUp } from 'react-countup';
import { BadgeCheck, Code2, Cuboid, Headphones, MapPinned, Monitor, ShieldCheck, Workflow } from 'lucide-react';
import DataGridHero from '../components/ui/data-grid-hero.jsx';
import { InfiniteSlider } from '../components/ui/infinite-slider.jsx';
import { Typewriter } from '../components/ui/typewriter-text.jsx';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import '../../app.css';

import partnerAutodesk from '../../imgs/home/partners/autodesk.png';
import partnerBentley from '../../imgs/home/partners/bentley.svg';
import partnerAdobe from '../../imgs/home/partners/adobe.png';
import partnerMicrosoft from '../../imgs/home/partners/microsoft.png';
import partnerPrimavera from '../../imgs/home/partners/oracle-primavera.png';
import partnerSketchup from '../../imgs/home/partners/sketchup.webp';
import partnerLumion from '../../imgs/home/partners/lumion.png';
import partnerTerrasolid from '../../imgs/home/partners/terrasolid.png';
import partnerEset from '../../imgs/home/partners/eset.png';
import partnerVeeam from '../../imgs/home/partners/veeam.png';
import partnerLenovo from '../../imgs/home/partners/lenovo.png';
import partnerHp from '../../imgs/home/partners/hp.png';
import partnerFortinet from '../../imgs/home/partners/fortinet.png';

import serviceAecSoftware from '../../imgs/home/services/svg/inline-export/color/aec-software.svg';
import serviceLaserScanning from '../../imgs/home/services/svg/inline-export/color/3d-laser-scanning.svg';
import serviceGroundRadar from '../../imgs/home/services/svg/inline-export/color/ground-penetrating-radar.svg';
import serviceHardware from '../../imgs/home/services/svg/inline-export/color/it-hardware-supply.svg';
import serviceCybersecurity from '../../imgs/home/services/svg/inline-export/color/cybersecurity-surveillance.svg';
import serviceWebAi from '../../imgs/home/services/svg/inline-export/color/web-app-ai-solutions.svg';

import clientGulfAir from '../../imgs/home/clients/gulf-air.png';
import clientBapco from '../../imgs/home/clients/bapco.png';
import clientAlba from '../../imgs/home/clients/alba.png';
import clientNass from '../../imgs/home/clients/nass-grp.png';
import clientMinistry from '../../imgs/home/clients/ministry.png';
import clientMsceb from '../../imgs/home/clients/msceb.png';
import clientUob from '../../imgs/home/clients/uob.png';
import clientAsu from '../../imgs/home/clients/asu.png';
import clientEmaar from '../../imgs/home/clients/emaar.png';
import clientGeophysical from '../../imgs/home/clients/geophysical.webp';

import technologyAutodesk from '../../imgs/home/partners/grid/software/autodesk-dark.png';
import technologyAutodeskLight from '../../imgs/home/partners/grid/software/autodesk-light.png';
import technologyBentley from '../../imgs/home/partners/grid/software/bentley-dark.png';
import technologyBentleyLight from '../../imgs/home/partners/grid/software/bentley-light.png';
import technologyAdobe from '../../imgs/home/partners/grid/software/adobe.png';
import technologyOracle from '../../imgs/home/partners/grid/software/oracle.png';
import technologySketchup from '../../imgs/home/partners/grid/software/sketchup-dark.png';
import technologySketchupLight from '../../imgs/home/partners/grid/software/sketchup-light.png';
import technologyVray from '../../imgs/home/partners/grid/software/vray.png';
import technologyTerrasolid from '../../imgs/home/partners/grid/software/terrasolid-dark.png';
import technologyTerrasolidLight from '../../imgs/home/partners/grid/software/terrasolid-light.png';
import technologyLumion from '../../imgs/home/partners/grid/software/lumion-dark.png';
import technologyLumionLight from '../../imgs/home/partners/grid/software/lumion-light.png';
import technologyBartender from '../../imgs/home/partners/grid/software/bartender-dark.png';
import technologyBartenderLight from '../../imgs/home/partners/grid/software/bartender-light.png';
import technologyTally from '../../imgs/home/partners/grid/software/tally-dark.webp';
import technologyTallyLight from '../../imgs/home/partners/grid/software/tally-light.png';
import technologyLenovo from '../../imgs/home/partners/grid/hardware/lenovo.png';
import technologyHp from '../../imgs/home/partners/grid/hardware/hp.png';
import technologyDell from '../../imgs/home/partners/grid/hardware/dell-dark.png';
import technologyDellLight from '../../imgs/home/partners/grid/hardware/dell-light.png';
import technologyAsus from '../../imgs/home/partners/grid/hardware/asus-dark.png';
import technologyAsusLight from '../../imgs/home/partners/grid/hardware/asus-light.png';
import technologyAcer from '../../imgs/home/partners/grid/hardware/acer.png';
import technologyMicrosoft from '../../imgs/home/partners/grid/hardware/microsoft.png';
import technologyIbm from '../../imgs/home/partners/grid/hardware/ibm.png';
import technologyNvidia from '../../imgs/home/partners/grid/hardware/nvidia-dark.png';
import technologyNvidiaLight from '../../imgs/home/partners/grid/hardware/nvidia-light.png';
import technologyLogitech from '../../imgs/home/partners/grid/hardware/logitech.png';
import technologyCisco from '../../imgs/home/partners/grid/hardware/cisco.png';
import technologyFortinet from '../../imgs/home/partners/grid/cybersecurity/fortinet-dark.png';
import technologyFortinetLight from '../../imgs/home/partners/grid/cybersecurity/fortinet-light.png';
import technologySophos from '../../imgs/home/partners/grid/cybersecurity/sophos.png';
import technologyEset from '../../imgs/home/partners/grid/cybersecurity/eset.png';
import technologyKaspersky from '../../imgs/home/partners/grid/cybersecurity/kaspersky.png';
import technologyHikvision from '../../imgs/home/partners/grid/cybersecurity/hikvision.png';
import technologyDahua from '../../imgs/home/partners/grid/cybersecurity/dahua-dark.png';
import technologyDahuaLight from '../../imgs/home/partners/grid/cybersecurity/dahua-light.png';
import technologyZkteco from '../../imgs/home/partners/grid/cybersecurity/zkteco.png';
import technologyZktecoLight from '../../imgs/home/partners/grid/cybersecurity/zkteco-light.png';
import technologyVeeam from '../../imgs/home/partners/grid/cybersecurity/veeam.png';
import technologyReact from '../../imgs/home/partners/grid/digital/react.png';
import technologyNode from '../../imgs/home/partners/grid/digital/nodejs-dark.png';
import technologyNodeLight from '../../imgs/home/partners/grid/digital/nodejs-light.png';
import technologyDigitalOcean from '../../imgs/home/partners/grid/digital/digital-ocean.png';
import technologyPostgresql from '../../imgs/home/partners/grid/digital/postgresql-dark.png';
import technologyPostgresqlLight from '../../imgs/home/partners/grid/digital/postgresql-light.png';
import technologyTensorflow from '../../imgs/home/partners/grid/digital/tensorflow.png';
import technologyTypescript from '../../imgs/home/partners/grid/digital/typescript.png';
import technologySupabase from '../../imgs/home/partners/grid/digital/supabase-dark.png';
import technologySupabaseLight from '../../imgs/home/partners/grid/digital/supabase-light.png';
import technologyCloudflare from '../../imgs/home/partners/grid/digital/cloudflare-dark.png';
import technologyCloudflareLight from '../../imgs/home/partners/grid/digital/cloudflare-light.png';
import technologyAws from '../../imgs/home/partners/grid/digital/aws-dark.png';
import technologyAwsLight from '../../imgs/home/partners/grid/digital/aws-light.png';
import technologyNginx from '../../imgs/home/partners/grid/digital/nginx.png';

const ArchitecturalScanSection = lazy(() => import('../components/ui/architectural-scan-section.jsx'));

function useInViewOnce(threshold = 0.3) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [threshold]);

  return [ref, isVisible];
}

function Hero({ showHeroRest, onTitleComplete }) {
  const { isArabic } = useLanguage();

  return (
    <>
{/* HERO */}
      <section className="hero">
        <DataGridHero
          rows={25}
          cols={35}
          spacing={4}
          duration={3}
          color="rgb(var(--grid))"
          animationType="random"
          pulseEffect="true"
          opacityMin={0.0}
          opacityMax={0.3}
          background="transparent"
        >
        <div className="hero-center">
          <div className={showHeroRest ? 'hero-rest hero-rest-eyebrow hero-eyebrow is-visible' : 'hero-rest hero-rest-eyebrow hero-eyebrow'}>
            Your Technology & Innovation Partner
          </div>
        
          {isArabic ? (
            <h1 key="hero-title-ar" className="hero-h1 hero-h1--arabic">
              <span className="hero-title-frame" aria-label="نصنع المستقبل الرقمي للبحرين والخليج">
                <span className="hero-title-measure" aria-hidden="true">
                  <span className="line-intro">نصنع</span><br />
                  <span className="line-accent">المستقبل الرقمي</span><br />
                  <span className="line-dim">للبحرين والخليج</span>
                </span>
                <span className="hero-title-type" aria-hidden="true">
                  <Typewriter
                    text={'نصنع\nالمستقبل الرقمي\nللبحرين والخليج'}
                    speed={20}
                    onComplete={onTitleComplete}
                    renderText={(displayText, cursor) => {
                      const [lineOne = '', lineTwo = '', lineThree = ''] = displayText.split('\n');
                      const hasLineTwo = displayText.includes('\n');
                      const hasLineThree = displayText.split('\n').length > 2;
                      const activeLine = !hasLineTwo ? 1 : !hasLineThree ? 2 : 3;

                      return (
                        <>
                          <span className="line-intro">{lineOne}{activeLine === 1 && cursor}</span><br />
                          <span className="line-accent">{lineTwo}{activeLine === 2 && cursor}</span><br />
                          <span className="line-dim">{lineThree}{activeLine === 3 && cursor}</span>
                        </>
                      );
                    }}
                  />
                </span>
              </span>
            </h1>
          ) : (
            <h1 key="hero-title-en" className="hero-h1">
              <span className="hero-title-frame" aria-label="Engineering the Digital Future of Bahrain & the Gulf">
                <span className="hero-title-measure" aria-hidden="true">
                  <span className="line-intro">Engineering the</span><br />
                  <span className="line-accent">Digital Future</span><br />
                  <span className="line-dim">of Bahrain & the Gulf</span>
                </span>
                <span className="hero-title-type" aria-hidden="true">
                  <Typewriter
                    text={'Engineering the\nDigital Future\nof Bahrain & the Gulf'}
                    speed={20}
                    onComplete={onTitleComplete}
                    renderText={(displayText, cursor) => {
                      const [lineOne = '', lineTwo = '', lineThree = ''] = displayText.split('\n');
                      const hasLineTwo = displayText.includes('\n');
                      const hasLineThree = displayText.split('\n').length > 2;
                      const activeLine = !hasLineTwo ? 1 : !hasLineThree ? 2 : 3;

                      return (
                        <>
                          <span className="line-intro">{lineOne}{activeLine === 1 && cursor}</span><br />
                          <span className="line-accent">{lineTwo}{activeLine === 2 && cursor}</span><br />
                          <span className="line-dim">{lineThree}{activeLine === 3 && cursor}</span>
                        </>
                      );
                    }}
                  />
                </span>
              </span>
            </h1>
          )}
      
        
          <p className={showHeroRest ? 'hero-rest hero-rest-sub hero-sub is-visible' : 'hero-rest hero-rest-sub hero-sub'}>
            From Autodesk and Bentley software to 3D laser scanning, AI solutions, and enterprise IT &mdash; Salahuddin Softtech Solutions (SSS) delivers integrated technology that moves your projects forward.
          </p>
        </div>
      
        <div className={showHeroRest ? 'hero-rest hero-rest-actions hero-actions is-visible' : 'hero-rest hero-rest-actions hero-actions'}>
          <a href="#services" className="btn-primary">Explore Our Services</a>
          <a href="/contact" className="btn-ghost">Inquire with us &rarr;</a>
        </div>
        </DataGridHero>
      </section>
    </>
  );
}

function PartnerStrip() {
  const partners = [
    { name: 'Autodesk', logo: partnerAutodesk },
    { name: 'Bentley', logo: partnerBentley, className: 'partner-logo-bentley' },
    { name: 'Adobe', logo: partnerAdobe, className: 'partner-logo-adobe' },
    { name: 'Microsoft', logo: partnerMicrosoft, className: 'partner-logo-microsoft' },
    { name: 'Oracle Primavera', logo: partnerPrimavera },
    { name: 'SketchUp', logo: partnerSketchup },
    { name: 'Lumion', logo: partnerLumion },
    { name: 'TeraSolid', logo: partnerTerrasolid },
    { name: 'ESET', logo: partnerEset, slotClassName: 'partner-slot-eset' },
    { name: 'Veeam', logo: partnerVeeam },
    { name: 'Lenovo', logo: partnerLenovo },
    { name: 'HP', logo: partnerHp, className: 'partner-logo-hp', slotClassName: 'partner-slot-hp' },
    { name: 'Fortinet', logo: partnerFortinet },
  ];

  return (
    <>
      {/* PARTNER STRIP */}
      <div className="partner-strip" id="partners">
        <div className="partners-window">
          <InfiniteSlider className="partners-scroll" gap={36} mobileGap={8} duration={40} durationOnHover={100} direction="horizontal" reverse>
            {partners.map((partner) => (
              <span className={`partner-name ${partner.slotClassName || ''}`} key={partner.name}>
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className={`partner-logo ${partner.className || ''}`}
                  decoding="async"
                  fetchPriority="low"
                />
              </span>
            ))}
          </InfiniteSlider>
        </div>
      </div>
    </>
  );
}

function Services() {
  const { isArabic } = useLanguage();
  const sectionRef = useRef(null);
  const [isHeaderVisible, setIsHeaderVisible] = useState(false);
  const [showServicesTitle, setShowServicesTitle] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsHeaderVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isHeaderVisible) return undefined;

    const timer = window.setTimeout(() => {
      setShowServicesTitle(true);
    }, 520);

    return () => window.clearTimeout(timer);
  }, [isHeaderVisible]);

  return (
    <>
{/* SERVICES */}
      <section className="services" id="services" ref={sectionRef}>
        <div className="section-header">
          <div>
            <div className={isHeaderVisible ? 'section-eyebrow services-eyebrow-sequence is-visible' : 'section-eyebrow services-eyebrow-sequence'}>What We Do</div>
            {isArabic ? (
              <h2 key="services-title-ar" className="section-title services-title-sequence" aria-label="حلول متكاملة. إمكانات بلا حدود.">
                <span className="services-title-frame">
                  <span className="services-title-measure" aria-hidden="true">
                    حلول متكاملة.<br /><span className="dim">إمكانات بلا حدود.</span>
                  </span>
                  <span className="services-title-type" aria-hidden="true">
                    {showServicesTitle && (
                      <Typewriter
                        text={'حلول متكاملة.\nإمكانات بلا حدود.'}
                        speed={10}
                        cursor=""
                        renderText={(displayText) => {
                          const [lineOne = '', lineTwo = ''] = displayText.split('\n');
                          const hasLineTwo = displayText.includes('\n');

                          return (
                            <>
                              {lineOne}
                              {hasLineTwo && <br />}
                              {hasLineTwo && <span className="dim">{lineTwo}</span>}
                            </>
                          );
                        }}
                      />
                    )}
                  </span>
                </span>
              </h2>
            ) : (
              <h2 key="services-title-en" className="section-title services-title-sequence" aria-label="Integrated Solutions. Endless Possibilities.">
                <span className="services-title-frame">
                  <span className="services-title-measure" aria-hidden="true">
                    Integrated Solutions.<br /><span className="dim">Endless Possibilities.</span>
                  </span>
                  <span className="services-title-type" aria-hidden="true">
                    {showServicesTitle && (
                      <Typewriter
                        text={'Integrated Solutions.\nEndless Possibilities.'}
                        speed={10}
                        cursor=""
                        renderText={(displayText) => {
                          const [lineOne = '', lineTwo = ''] = displayText.split('\n');
                          const hasLineTwo = displayText.includes('\n');

                          return (
                            <>
                              {lineOne}
                              {hasLineTwo && <br />}
                              {hasLineTwo && <span className="dim">{lineTwo}</span>}
                            </>
                          );
                        }}
                      />
                    )}
                  </span>
                </span>
              </h2>
            )}
          </div>
        </div>
      
        <div className={showServicesTitle ? 'services-grid services-grid-sequence is-visible' : 'services-grid services-grid-sequence'}>
      
          {/* ====== AEC Software ====== */}
          <a className="svc-card primary" href="/products/software-licensing">
            <span className="svc-tag tag-core">Core Business</span>
            <div className="svc-heading">
              <div className="svc-icon icon-blue">
                <img src={serviceAecSoftware} alt="" className="svc-icon-img" loading="lazy" decoding="async" />
              </div>
              <div className="svc-title-wrap">
                <span className="svc-tag svc-tag-mobile tag-core" aria-hidden="true">Core Business</span>
                <h3 className="svc-name">AEC Software<br />& Licensing</h3>
              </div>
            </div>
            <p className="svc-desc">Authorised reseller and implementation partner for the world's leading design technology platforms. From AutoCAD and Revit to Bentley MicroStation and Adobe Creative Suite &mdash; we supply, train, and support.</p>
            <div className="svc-partners">
              <span className="svc-partner-pill">Autodesk</span>
              <span className="svc-partner-pill">Bentley</span>
              <span className="svc-partner-pill">Adobe</span>
              <span className="svc-partner-pill">SketchUp</span>
              <span className="svc-partner-pill">Lumion</span>
              <span className="svc-partner-pill">Oracle Primavera</span>
            </div>
            <div className="svc-arrow">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinecap="round"><path d="M2 6h8M6 2l4 4-4 4"/></svg>
            </div>
          </a>
      
          {/* ====== 3D Laser Scanning ====== */}
          <a className="svc-card highlight laser" href="/services/3d-laser-scanning">
            <span className="svc-tag tag-new">New Service</span>
            <div className="svc-heading">
              <div className="svc-icon icon-coral">
                <img src={serviceLaserScanning} alt="" className="svc-icon-img" loading="lazy" decoding="async" />
              </div>
              <div className="svc-title-wrap">
                <span className="svc-tag svc-tag-mobile tag-new" aria-hidden="true">New Service</span>
                <h3 className="svc-name">3D Laser<br />Scanning</h3>
              </div>
            </div>
            <p className="svc-desc">Millimetre-accurate point cloud capture for as-built documentation, scan-to-BIM, and facility management across construction, oil & gas, and heritage sites.</p>
            <div className="svc-arrow">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinecap="round"><path d="M2 6h8M6 2l4 4-4 4"/></svg>
            </div>
          </a>
      
          {/* ====== GPR ====== */}
          <a className="svc-card highlight gpr" href="/services/3d-laser-scanning#gpr">
            <span className="svc-tag tag-new">New Service</span>
            <div className="svc-heading">
              <div className="svc-icon icon-coral">
                <img src={serviceGroundRadar} alt="" className="svc-icon-img" loading="lazy" decoding="async" />
              </div>
              <div className="svc-title-wrap">
                <span className="svc-tag svc-tag-mobile tag-new" aria-hidden="true">New Service</span>
                <h3 className="svc-name">
                  {isArabic ? (
                    <>
                      الرادار<br className="svc-title-break-mobile" /> المخترق
                      <br className="svc-title-break-desktop" />للأرض
                    </>
                  ) : (
                    <>
                      Ground<br className="svc-title-break-mobile" /> Penetrating
                      <br className="svc-title-break-desktop" />Radar
                    </>
                  )}
                </h3>
              </div>
            </div>
            <p className="svc-desc">Non-destructive subsurface scanning for utility mapping, rebar detection, and void identification before excavation or construction begins.</p>
            <div className="svc-arrow">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinecap="round"><path d="M2 6h8M6 2l4 4-4 4"/></svg>
            </div>
          </a>
      
          {/* ====== IT & Hardware ====== */}
          <a className="svc-card" href="/products/it-hardware">
            <span className="svc-tag tag-grow">Growing</span>
            <div className="svc-heading">
              <div className="svc-icon icon-blue">
                <img src={serviceHardware} alt="" className="svc-icon-img" loading="lazy" decoding="async" />
              </div>
              <div className="svc-title-wrap">
                <span className="svc-tag svc-tag-mobile tag-grow" aria-hidden="true">Growing</span>
                <h3 className="svc-name">IT & Hardware<br />Supply</h3>
              </div>
            </div>
            <p className="svc-desc">Enterprise hardware, workstations, and AMC services. Authorised supplier for Lenovo, HP, Dell, ASUS, Acer, and Fortinet.</p>
            <div className="svc-arrow">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinecap="round"><path d="M2 6h8M6 2l4 4-4 4"/></svg>
            </div>
          </a>
      
          {/* ====== Cybersecurity ====== */}
          <a className="svc-card cyber" href="/products/cybersecurity-surveillance">
            <span className="svc-tag tag-grow">Growing</span>
            <div className="svc-heading">
              <div className="svc-icon icon-blue">
                <img src={serviceCybersecurity} alt="" className="svc-icon-img" loading="lazy" decoding="async" />
              </div>
              <div className="svc-title-wrap">
                <span className="svc-tag svc-tag-mobile tag-grow" aria-hidden="true">Growing</span>
                <h3 className="svc-name">Cybersecurity<br />& Surveillance</h3>
              </div>
            </div>
            <p className="svc-desc">End-to-end security solutions: network protection, CCTV, ESET endpoint security, and Fortinet infrastructure for enterprise and government.</p>
            <div className="svc-arrow">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinecap="round"><path d="M2 6h8M6 2l4 4-4 4"/></svg>
            </div>
          </a>
      
          {/* ====== Web/App + AI ====== */}
          <a className="svc-card ai" href="/services/digital-solutions-ai">
            <span className="svc-tag tag-ai">AI &middot; Coming Soon</span>
            <div className="svc-heading">
              <div className="svc-icon icon-blue">
                <img src={serviceWebAi} alt="" className="svc-icon-img" loading="lazy" decoding="async" />
              </div>
              <div className="svc-title-wrap">
                <span className="svc-tag svc-tag-mobile tag-ai" aria-hidden="true">AI &middot; Coming Soon</span>
                <h3 className="svc-name">Digital Solutions &amp; AI</h3>
              </div>
            </div>
            <p className="svc-desc">Custom web and mobile applications, ERP/CRM integration, and AI-powered tools for data management, automation, and business intelligence.</p>
            <div className="svc-arrow">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinecap="round"><path d="M2 6h8M6 2l4 4-4 4"/></svg>
            </div>
          </a>
      
        </div>
      </section>
    </>
  );
}

function WhyChooseSss({ showStats = true }) {
  const [sectionRef, isVisible] = useInViewOnce(0.2);
  const reasons = [
    {
      icon: MapPinned,
      title: 'Local expertise, regional experience',
      lead: 'Based in Bahrain. Built for Gulf organisations.',
      copy: 'We understand Gulf industries and operating environments, combining responsive local support with global standards.',
    },
    {
      icon: Workflow,
      title: 'End-to-end capability',
      lead: 'From infrastructure to intelligence.',
      copy: 'We connect hardware, software, data, security, reality capture, and AI into one complete technology solution.',
    },
    {
      icon: BadgeCheck,
      title: 'Proven technology ecosystem',
      lead: 'Global technologies, delivered locally.',
      copy: 'Leading vendor partnerships give clients trusted platforms, specialist expertise, implementation support, and guidance.',
    },
    {
      icon: Headphones,
      title: 'Long-term support',
      lead: 'We stay beyond delivery.',
      copy: 'We provide implementation, training, maintenance, optimisation, and responsive local support as needs change.',
    },
  ];

  return (
    <section className="why-sss-section" ref={sectionRef}>
      <div className="why-sss-layout">
        <div className={isVisible ? 'why-sss-copy why-sss-reveal is-visible' : 'why-sss-copy why-sss-reveal'}>
          <div className="section-eyebrow">Why Choose SSS</div>
          <h2 className="section-title why-sss-title">
            One partner.<br />
            <span className="dim">Every layer of your technology.</span>
          </h2>
          <p className="why-sss-intro">
            From engineering software and enterprise infrastructure to cybersecurity, reality capture, and custom digital platforms, SSS brings the expertise together under one trusted local partner. That means fewer handovers, clearer accountability, and better connected technology decisions from planning through long-term support. It keeps priorities aligned as requirements evolve, with one accountable team throughout delivery.
          </p>
        </div>

        <div className={isVisible ? 'why-sss-grid why-sss-reveal is-visible' : 'why-sss-grid why-sss-reveal'}>
          {reasons.map((reason) => {
            const ReasonIcon = reason.icon;

            return (
              <article className="why-sss-reason" key={reason.title}>
                <span className="why-sss-icon-box">
                  <ReasonIcon className="why-sss-icon" aria-hidden="true" strokeWidth={1.7} />
                </span>
                <div className="why-sss-reason-copy">
                  <h3>{reason.title}</h3>
                  <p className="why-sss-lead">{reason.lead}</p>
                </div>
                <p className="why-sss-body">{reason.copy}</p>
              </article>
            );
          })}
        </div>
      </div>
      {showStats && <StatsBand />}
    </section>
  );
}


/* ============ STATS ============ */
function StatCount({ end, isVisible, decimals = 0, startValue = 0 }) {
  const countRef = useRef(null);
  const { start } = useCountUp({
    ref: countRef,
    end,
    start: startValue,
    decimals,
    duration: 2.5,
    startOnMount: false,
  });

  useEffect(() => {
    if (isVisible) {
      start();
    }
  }, [isVisible, start]);

  return <span className="stat-count-number" ref={countRef}>{startValue.toFixed(decimals)}</span>;
}

function StatsBand({ className = '' }) {
  const statsRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const stats = statsRef.current;
    if (!stats) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(stats);

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className={`stats-band ${className}`.trim()} ref={statsRef}>
        <div className="stats-band-content">
          <div className="stat-item">
            <div className="stat-item-inner">
              <div className="stat-num"><StatCount end={25} startValue={0} isVisible={isVisible} /><span className="stat-suffix">+</span></div>
              <div className="stat-label">Years serving<br />Bahrain & the GCC</div>
            </div>
          </div>
          <span className="stat-divider" aria-hidden="true" />
          <div className="stat-item">
            <div className="stat-item-inner">
              <div className="stat-num"><StatCount end={500} startValue={400} isVisible={isVisible} /><span className="stat-suffix">+</span></div>
              <div className="stat-label">Clients across<br />AEC, Gov & Industry</div>
            </div>
          </div>
          <span className="stat-divider" aria-hidden="true" />
          <div className="stat-item">
            <div className="stat-item-inner">
              <div className="stat-num"><StatCount end={12} startValue={0} isVisible={isVisible} /><span className="stat-suffix">+</span></div>
              <div className="stat-label">Global technology<br />partnerships</div>
            </div>
          </div>
          <span className="stat-divider" aria-hidden="true" />
          <div className="stat-item">
            <div className="stat-item-inner">
              <div className="stat-num"><StatCount end={1} startValue={10} decimals={1} isVisible={isVisible} /><span className="stat-suffix">mm</span></div>
              <div className="stat-label">Laser scan accuracy<br />in the field</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}



/* ============ SCANNING FEATURE SECTION ============ */
function ScanningFeature() {
  const [sectionRef, isVisible] = useInViewOnce(0.3);
  const [showTitle, setShowTitle] = useState(false);
  const [isTitleComplete, setIsTitleComplete] = useState(false);

  useEffect(() => {
    if (!isVisible) return undefined;

    const timer = window.setTimeout(() => {
      setShowTitle(true);
    }, 520);

    return () => window.clearTimeout(timer);
  }, [isVisible]);

  return (
    <>
      <section className="feature-section" ref={sectionRef}>
        <div className="feature-visual">
          <svg className="scan-viz" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            {/* Outer grid */}
            <g stroke="rgb(var(--curious))" strokeWidth="0.4" opacity="0.12">
              <line x1="0" y1="80" x2="400" y2="80"/>
              <line x1="0" y1="160" x2="400" y2="160"/>
              <line x1="0" y1="240" x2="400" y2="240"/>
              <line x1="0" y1="320" x2="400" y2="320"/>
              <line x1="80" y1="0" x2="80" y2="400"/>
              <line x1="160" y1="0" x2="160" y2="400"/>
              <line x1="240" y1="0" x2="240" y2="400"/>
              <line x1="320" y1="0" x2="320" y2="400"/>
            </g>
              {/* Point cloud dots - varying size/opacity for depth */}
            <g fill="rgb(var(--curious))">
              <circle cx="60" cy="80" r="1.5" opacity="0.2"/>
              <circle cx="120" cy="60" r="2" opacity="0.25"/>
              <circle cx="180" cy="90" r="1.5" opacity="0.2"/>
              <circle cx="250" cy="70" r="2.5" opacity="0.3"/>
              <circle cx="310" cy="85" r="1.8" opacity="0.22"/>
              <circle cx="350" cy="65" r="1.5" opacity="0.18"/>
      
              <circle cx="50" cy="150" r="2" opacity="0.3"/>
              <circle cx="100" cy="140" r="3" opacity="0.35"/>
              <circle cx="155" cy="160" r="2.5" opacity="0.4"/>
              <circle cx="200" cy="145" r="4" opacity="0.5"/>
              <circle cx="255" cy="155" r="3" opacity="0.45"/>
              <circle cx="300" cy="140" r="2.5" opacity="0.35"/>
              <circle cx="360" cy="152" r="2" opacity="0.28"/>
      
              <circle cx="70" cy="210" r="3" opacity="0.45"/>
              <circle cx="130" cy="200" r="4.5" opacity="0.6"/>
              <circle cx="190" cy="215" r="5" opacity="0.7"/>
              <circle cx="260" cy="205" r="4.5" opacity="0.65"/>
              <circle cx="320" cy="210" r="3.5" opacity="0.5"/>
              <circle cx="370" cy="200" r="2.5" opacity="0.35"/>
      
              <circle cx="80" cy="270" r="2.5" opacity="0.35"/>
              <circle cx="140" cy="260" r="3.5" opacity="0.45"/>
              <circle cx="200" cy="270" r="4" opacity="0.55"/>
              <circle cx="260" cy="265" r="3" opacity="0.4"/>
              <circle cx="330" cy="270" r="2.5" opacity="0.32"/>
      
              <circle cx="90" cy="330" r="2" opacity="0.22"/>
              <circle cx="160" cy="320" r="2.5" opacity="0.28"/>
              <circle cx="230" cy="330" r="2" opacity="0.25"/>
              <circle cx="300" cy="325" r="1.8" opacity="0.2"/>
              <circle cx="360" cy="335" r="1.5" opacity="0.18"/>
      
              {/* Extra scatter */}
              <circle cx="110" cy="180" r="2" opacity="0.35"/>
              <circle cx="170" cy="230" r="3" opacity="0.48"/>
              <circle cx="230" cy="185" r="2.5" opacity="0.42"/>
              <circle cx="280" cy="230" r="2" opacity="0.38"/>
              <circle cx="340" cy="180" r="1.8" opacity="0.28"/>
              <circle cx="150" cy="300" r="2" opacity="0.32"/>
              <circle cx="250" cy="305" r="2.2" opacity="0.3"/>
            </g>
      
            <g className={isTitleComplete ? 'scan-radar is-visible' : 'scan-radar'}>
            <circle cx="200" cy="200" r="7" opacity="0.8" className="scan-center" fill="#ffffffa4"/>
            {/* Focus rings */}
            <circle cx="200" cy="200" r="30" stroke="#ffffff" strokeWidth="0.7" opacity="0.3"/>
            <circle cx="200" cy="200" r="55" stroke="#ffffff" strokeWidth="0.5" opacity="0.2"/>
            <circle cx="200" cy="200" r="85" stroke="#ffffff" strokeWidth="0.4" opacity="0.12"/>
      
            {/* Crosshair */}
            <line x1="200" y1="165" x2="200" y2="185" stroke="#ffffff" strokeWidth="0.8" opacity="0.6"/>
            <line x1="200" y1="215" x2="200" y2="235" stroke="#ffffff" strokeWidth="0.8" opacity="0.6"/>
            <line x1="165" y1="200" x2="185" y2="200" stroke="#ffffff" strokeWidth="0.8" opacity="0.6"/>
            <line x1="215" y1="200" x2="235" y2="200" stroke="#ffffff" strokeWidth="0.8" opacity="0.6"/>
            </g>
      
            {/* Annotation lines */}
            <g className={isTitleComplete ? 'scan-label scan-label-red is-visible' : 'scan-label scan-label-red'}>
            <line x1="200" y1="200" x2="310" y2="130" stroke="rgba(var(--coral), 0.85)" strokeWidth="0.6" strokeDasharray="3 3" opacity="0.6"/>
            <circle cx="310" cy="130" r="2" fill="rgba(var(--coral), 0.85)" opacity="0.7"/>
            <text x="318" y="128" fill="rgba(var(--coral), 0.85)" fontSize="9" fontFamily="DM Mono, monospace" opacity="0.8">XYZ ±0.5mm</text>
      
            </g>
            <g className={isTitleComplete ? 'scan-label scan-label-blue is-visible' : 'scan-label scan-label-blue'}>
            <line x1="130" y1="200" x2="60" y2="280" stroke="rgb(var(--amber))" strokeWidth="0.6" strokeDasharray="3 3" opacity="0.4"/>
            <text x="8" y="294" fill="rgb(var(--amber))" fontSize="8" fontFamily="DM Mono, monospace" opacity="0.6">47.2M pts</text>
            </g>
          </svg>
        </div>
      
        <div className="feature-content">
          <div className={isVisible ? 'section-eyebrow section-eyebrow-sequence is-visible' : 'section-eyebrow section-eyebrow-sequence'}>3D Laser Scanning</div>
          <h2 className="section-title section-title-scan" aria-label="Reality capture. Down to the millimetre.">
            <span className="section-title-frame">
              <span className="section-title-measure" aria-hidden="true">
                Reality capture.<br /><span className="dim">Down to the millimetre.</span>
              </span>
              <span className="section-title-type" aria-hidden="true">
                {showTitle && (
                  <Typewriter
                    text={'Reality capture.\nDown to the millimetre.'}
                    speed={5}
                    cursor=""
                    onComplete={() => setIsTitleComplete(true)}
                    renderText={(displayText) => {
                      const [lineOne = '', lineTwo = ''] = displayText.split('\n');
                      const hasLineTwo = displayText.includes('\n');

                      return (
                        <>
                          {lineOne}
                          {hasLineTwo && <br />}
                          {hasLineTwo && <span className="dim">{lineTwo}</span>}
                        </>
                      );
                    }}
                  />
                )}
              </span>
            </span>
          </h2>
          <ul className={isTitleComplete ? 'feature-list feature-sequence is-visible' : 'feature-list feature-sequence'}>
            <li><strong>As-built documentation</strong> &mdash; accurate floor plans, sections, and elevations from point cloud data for existing structures with no reliable drawings.</li>
            <li><strong>Scan-to-BIM</strong> &mdash; we convert point clouds to fully coordinated Revit or Bentley models, ready for design, clash detection, and FM.</li>
            <li><strong>Industrial & infrastructure</strong> &mdash; refineries, MEP systems, and confined spaces scanned safely without disrupting operations.</li>
            <li><strong>Ground Penetrating Radar</strong> &mdash; subsurface utility detection and concrete scanning for safe excavation and renovation.</li>
          </ul>
          <a href="#" className={isTitleComplete ? 'btn-primary services-solid-btn btn-scan feature-sequence is-visible' : 'btn-primary services-solid-btn btn-scan feature-sequence'}>Learn about Scanning &rarr;</a>
        </div>
      </section>
    </>
  );
}




/* ============ CLIENTS ============ */
function Clients() {
  const { isArabic } = useLanguage();
  const [sectionRef, isVisible] = useInViewOnce(0.3);
  const [showTitle, setShowTitle] = useState(false);
  const [isTitleComplete, setIsTitleComplete] = useState(false);
  const clients = [
    { name: 'Gulf Air', logo: clientGulfAir, className: 'client-logo-gulf-air' },
    { name: 'Bapco', logo: clientBapco, className: 'client-logo-bapco' },
    { name: 'Alba', logo: clientAlba, className: 'client-logo-alba' },
    { name: 'Nass Group', logo: clientNass, className: 'client-logo-nass-grp' },
    { name: 'Ministry of Works', logo: clientMinistry, className: 'client-logo-ministry' },
    { name: 'MSCEB', logo: clientMsceb, className: 'client-logo-msceb' },
    { name: 'University of Bahrain', logo: clientUob, className: 'client-logo-uob' },
    { name: 'Applied Science University', logo: clientAsu, className: 'client-logo-asu' },
    { name: 'Emaar', logo: clientEmaar, className: 'client-logo-emaar' },
    { name: 'Geophysical', logo: clientGeophysical, className: 'client-logo-geophysical' },
  ];

  useEffect(() => {
    if (!isVisible) return undefined;

    const timer = window.setTimeout(() => {
      setShowTitle(true);
    }, 520);

    return () => window.clearTimeout(timer);
  }, [isVisible]);

  return (
    <>
      <section className="clients-section" ref={sectionRef}>
        <div className={isVisible ? 'section-eyebrow section-eyebrow-sequence is-visible' : 'section-eyebrow section-eyebrow-sequence'}>Trusted By</div>
        {isArabic ? (
          <h2 key="clients-title-ar" className="section-title section-title-clients" aria-label="شركات تعتمد على SSS في البحرين والخليج">
            <span className="section-title-frame">
              <span className="section-title-measure" aria-hidden="true">
                شركات تعتمد على SSS<br /><span className="dim">في البحرين والخليج</span>
              </span>
              <span className="section-title-type" aria-hidden="true">
                {showTitle && (
                  <Typewriter
                    text={'شركات تعتمد على SSS\nفي البحرين والخليج'}
                    speed={5}
                    cursor=""
                    onComplete={() => setIsTitleComplete(true)}
                    renderText={(displayText) => {
                      const [lineOne = '', lineTwo = ''] = displayText.split('\n');
                      const hasLineTwo = displayText.includes('\n');

                      return (
                        <>
                          {lineOne}
                          {hasLineTwo && <br />}
                          {hasLineTwo && <span className="dim">{lineTwo}</span>}
                        </>
                      );
                    }}
                  />
                )}
              </span>
            </span>
          </h2>
        ) : (
          <h2 key="clients-title-en" className="section-title section-title-clients" aria-label="Companies that rely on SSS across Bahrain and the Gulf">
            <span className="section-title-frame">
              <span className="section-title-measure" aria-hidden="true">
                Companies that rely on SSS<br /><span className="dim">across Bahrain and the Gulf</span>
              </span>
              <span className="section-title-type" aria-hidden="true">
                {showTitle && (
                  <Typewriter
                    text={'Companies that rely on SSS\nacross Bahrain and the Gulf'}
                    speed={5}
                    cursor=""
                    onComplete={() => setIsTitleComplete(true)}
                    renderText={(displayText) => {
                      const [lineOne = '', lineTwo = ''] = displayText.split('\n');
                      const hasLineTwo = displayText.includes('\n');

                      return (
                        <>
                          {lineOne}
                          {hasLineTwo && <br />}
                          {hasLineTwo && <span className="dim">{lineTwo}</span>}
                        </>
                      );
                    }}
                  />
                )}
              </span>
            </span>
          </h2>
        )}
        <div className={showTitle ? 'clients-grid clients-sequence is-visible' : 'clients-grid clients-sequence'}>
          {clients.map((client) => (
            <div className="client-pill" key={client.name}>
              <img
                src={client.logo}
                alt={client.name}
                className={`client-logo ${client.className}`}
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}



/* ============ TECHNOLOGY PARTNERS ============ */
function TechnologyPartners() {
  const [sectionRef, isVisible] = useInViewOnce(0.15);
  const categories = [
    {
      title: 'Engineering & Design',
      description: 'Design, BIM, project controls, and creative software.',
      icon: Cuboid,
      logos: [
        { name: 'Autodesk', src: technologyAutodesk, lightSrc: technologyAutodeskLight },
        { name: 'Oracle', src: technologyOracle },
        { name: 'Bentley', src: technologyBentley, lightSrc: technologyBentleyLight },
        { name: 'V-Ray', src: technologyVray },
        { name: 'SketchUp', src: technologySketchup, lightSrc: technologySketchupLight },
        { name: 'Adobe', src: technologyAdobe },
        { name: 'TerraSolid', src: technologyTerrasolid, lightSrc: technologyTerrasolidLight },
        { name: 'Lumion', src: technologyLumion, lightSrc: technologyLumionLight },
        { name: 'BarTender', src: technologyBartender, lightSrc: technologyBartenderLight },
        { name: 'Tally', src: technologyTally, lightSrc: technologyTallyLight },
      ],
    },
    {
      title: 'Infrastructure & Workplace',
      description: 'Enterprise hardware and workplace technology.',
      icon: Monitor,
      logos: [
        { name: 'Lenovo', src: technologyLenovo },
        { name: 'HP', src: technologyHp },
        { name: 'Acer', src: technologyAcer },
        { name: 'Dell', src: technologyDell, lightSrc: technologyDellLight },
        { name: 'ASUS', src: technologyAsus, lightSrc: technologyAsusLight },
        { name: 'Microsoft', src: technologyMicrosoft },
        { name: 'IBM', src: technologyIbm },
        { name: 'NVIDIA', src: technologyNvidia, lightSrc: technologyNvidiaLight },
        { name: 'Logitech', src: technologyLogitech },
        { name: 'Cisco', src: technologyCisco },
      ],
    },
    {
      title: 'Cybersecurity & Surveillance',
      description: 'Security platforms for networks, endpoints, and access.',
      icon: ShieldCheck,
      logos: [
        { name: 'Fortinet', src: technologyFortinet, lightSrc: technologyFortinetLight },
        { name: 'Sophos', src: technologySophos },
        { name: 'ESET', src: technologyEset },
        { name: 'Kaspersky', src: technologyKaspersky },
        { name: 'Hikvision', src: technologyHikvision },
        { name: 'Dahua', src: technologyDahua, lightSrc: technologyDahuaLight },
        { name: 'ZKTeco', src: technologyZkteco, lightSrc: technologyZktecoLight },
        { name: 'Veeam', src: technologyVeeam },
      ],
    },
    {
      title: 'Digital & AI',
      description: 'Cloud, data, application, and AI technologies.',
      icon: Code2,
      logos: [
        { name: 'React', src: technologyReact },
        { name: 'Node.js', src: technologyNode, lightSrc: technologyNodeLight },
        { name: 'DigitalOcean', src: technologyDigitalOcean },
        { name: 'PostgreSQL', src: technologyPostgresql, lightSrc: technologyPostgresqlLight },
        { name: 'TensorFlow', src: technologyTensorflow },
        { name: 'TypeScript', src: technologyTypescript },
        { name: 'Supabase', src: technologySupabase, lightSrc: technologySupabaseLight },
        { name: 'Cloudflare', src: technologyCloudflare, lightSrc: technologyCloudflareLight },
        { name: 'AWS', src: technologyAws, lightSrc: technologyAwsLight },
        { name: 'NGINX', src: technologyNginx },
      ],
    },
  ];

  return (
    <section className="technology-partners-section" ref={sectionRef} id="technology-partners">
      <header className={isVisible ? 'technology-partners-header technology-partners-reveal is-visible' : 'technology-partners-header technology-partners-reveal'}>
        <div className="section-eyebrow">Technology Partners</div>
        <h2 className="section-title technology-partners-title">
          Industry-leading technologies.<br />
          <span className="dim">Delivered by SSS.</span>
        </h2>
        <p className="technology-partners-intro">
          We work with established technology leaders across engineering, infrastructure, cybersecurity, and digital platforms—giving clients access to proven systems, local implementation, and long-term support.
        </p>
      </header>

      <div className={isVisible ? 'technology-partners-grid technology-partners-reveal is-visible' : 'technology-partners-grid technology-partners-reveal'}>
        {categories.map((category) => {
          const CategoryIcon = category.icon;

          return (
            <article className="technology-partner-category" key={category.title}>
              <div className="technology-partner-category-header">
                <span className="technology-partner-category-icon">
                  <CategoryIcon aria-hidden="true" strokeWidth={1.6} />
                </span>
                <div>
                  <h3>{category.title}</h3>
                  <p>{category.description}</p>
                </div>
              </div>

              <div className="technology-partner-logo-grid" aria-label={`${category.title} technology partners`}>
                {category.logos.map((logo) => (
                  <div className="technology-partner-logo-slot" key={logo.name}>
                    <img
                      className={`technology-partner-logo${logo.lightSrc ? ' technology-partner-logo--dark-theme' : ''}`}
                      src={logo.src}
                      alt={logo.name}
                      loading="lazy"
                      decoding="async"
                    />
                    {logo.lightSrc && (
                      <img
                        className="technology-partner-logo technology-partner-logo--light-theme"
                        src={logo.lightSrc}
                        alt={logo.name}
                        loading="lazy"
                        decoding="async"
                      />
                    )}
                  </div>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}



/* ============ CTA ============ */
function CtaSection() {
  const { isArabic } = useLanguage();
  const [sectionRef, isVisible] = useInViewOnce(0.35);
  const [isTitleComplete, setIsTitleComplete] = useState(false);
  const [showActions, setShowActions] = useState(false);

  useEffect(() => {
    if (!isTitleComplete) return undefined;

    const timer = window.setTimeout(() => {
      setShowActions(true);
    }, 260);

    return () => window.clearTimeout(timer);
  }, [isTitleComplete]);

  return (
    <>
      <section className="cta-section" ref={sectionRef}>
        {isArabic ? (
          <h2 key="cta-title-ar" className="cta-title" aria-label="مستعدون للعمل مع SSS؟">
            <span className="section-title-frame">
              <span className="section-title-measure" aria-hidden="true">
                مستعدون للعمل<br />مع SSS؟
              </span>
              <span className="section-title-type" aria-hidden="true">
                {isVisible && (
                  <Typewriter
                    text={'مستعدون للعمل\nمع SSS؟'}
                    speed={10}
                    cursor=""
                    onComplete={() => setIsTitleComplete(true)}
                    renderText={(displayText) => {
                      const [lineOne = '', lineTwo = ''] = displayText.split('\n');
                      const hasLineTwo = displayText.includes('\n');

                      return (
                        <>
                          {lineOne}
                          {hasLineTwo && <br />}
                          {hasLineTwo && lineTwo}
                        </>
                      );
                    }}
                  />
                )}
              </span>
            </span>
          </h2>
        ) : (
          <h2 key="cta-title-en" className="cta-title" aria-label="Ready to work with SSS?">
            <span className="section-title-frame">
              <span className="section-title-measure" aria-hidden="true">
                Ready to work<br />with SSS?
              </span>
              <span className="section-title-type" aria-hidden="true">
                {isVisible && (
                  <Typewriter
                    text={'Ready to work\nwith SSS?'}
                    speed={10}
                    cursor=""
                    onComplete={() => setIsTitleComplete(true)}
                    renderText={(displayText) => {
                      const [lineOne = '', lineTwo = ''] = displayText.split('\n');
                      const hasLineTwo = displayText.includes('\n');

                      return (
                        <>
                          {lineOne}
                          {hasLineTwo && <br />}
                          {hasLineTwo && lineTwo}
                        </>
                      );
                    }}
                  />
                )}
              </span>
            </span>
          </h2>
        )}
        <p className={isTitleComplete ? 'cta-sub cta-sequence is-visible' : 'cta-sub cta-sequence'}>Tell us about your project. Whether it's software, scanning, hardware, or a full digital transformation &mdash; we'll find the right solution.</p>
        <div className={showActions ? 'cta-actions cta-sequence is-visible' : 'cta-actions cta-sequence'}>
          <a href="/contact" className="btn-primary services-solid-btn">Get in Touch</a>
          <a
            href="/docs/SSS%20-%20Company%20Profile.pdf"
            className="btn-ghost"
            target="_blank"
            rel="noreferrer"
          >
            Download Company Profile
          </a>
        </div>
      </section>
    </>
  );
}


export default function Home() {
  const [isTitleComplete, setIsTitleComplete] = useState(false);
  const [showHeroRest, setShowHeroRest] = useState(false);
  const [showNavbar, setShowNavbar] = useState(false);
  const [enableArchviz, setEnableArchviz] = useState(false);
  const [isWideDesktop, setIsWideDesktop] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1600px)');
    const updateViewport = () => setIsWideDesktop(query.matches);

    updateViewport();
    query.addEventListener('change', updateViewport);

    return () => query.removeEventListener('change', updateViewport);
  }, []);

  useEffect(() => {
    if (!isTitleComplete) return undefined;

    const heroTimer = window.setTimeout(() => setShowHeroRest(true), 180);
    const navTimer = window.setTimeout(() => setShowNavbar(true), 950);

    return () => {
      window.clearTimeout(heroTimer);
      window.clearTimeout(navTimer);
    };
  }, [isTitleComplete]);

  useEffect(() => {
    if (!showHeroRest) return undefined;

    const archvizTimer = window.setTimeout(() => setEnableArchviz(true), 450);

    return () => window.clearTimeout(archvizTimer);
  }, [showHeroRest]);

  useEffect(() => {
    if (window.location.hash !== '#technology-partners') return undefined;

    const scrollToTechnologyPartners = () => {
      document.getElementById('technology-partners')?.scrollIntoView({
        behavior: 'auto',
        block: 'start',
      });
    };

    const frame = window.requestAnimationFrame(scrollToTechnologyPartners);
    const settleTimer = window.setTimeout(scrollToTechnologyPartners, 120);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(settleTimer);
    };
  }, [enableArchviz]);

  return (
    <>
      <Navbar isVisible={showNavbar} />
      <Hero showHeroRest={showHeroRest} onTitleComplete={() => setIsTitleComplete(true)} />
      <PartnerStrip />
      <Services />
      <WhyChooseSss showStats={!isWideDesktop} />
      <div className="home-scan-stage">
        <div className="home-scan-pin">
          {isWideDesktop && <StatsBand className="home-scan-stats" />}
          {enableArchviz ? (
            <Suspense fallback={<div className="archviz-loading" aria-hidden="true"></div>}>
              <ArchitecturalScanSection />
            </Suspense>
          ) : (
            <div className="archviz-loading" aria-hidden="true"></div>
          )}
        </div>
      </div>
      {/* Preserved for possible future use: <ScanningFeature /> */}
      <Clients />
      <TechnologyPartners />
      <CtaSection />
      <Footer />
    </>
  );
}
