import '../../app.css';
import {
  Award,
  BadgeCheck,
  CalendarDays,
  Globe2,
  Handshake,
  Lightbulb,
  Mail,
  ShieldCheck,
  UserRound,
  Users,
} from 'lucide-react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

import aboutHeroImage from '../../imgs/about/hero-img.png';
import aboutCtaImage from '../../imgs/about/cta-img.png';

function AboutMetricCard({ icon: Icon, title, label, text }) {
  const hasStat = Boolean(label);

  return (
    <article className="about-metric-card">
      <div className="about-metric-card-heading">
        <Icon aria-hidden="true" size={28} strokeWidth={1.9} />
        {hasStat ? (
          <strong className="about-metric-number">{title}</strong>
        ) : (
          <h2 className="about-metric-title">{title}</h2>
        )}
      </div>
      {hasStat ? <h2 className="about-metric-label">{label}</h2> : null}
      <p>{text}</p>
    </article>
  );
}

function AboutValue({ icon: Icon, title, text }) {
  return (
    <article className="about-value-card">
      <Icon aria-hidden="true" size={46} strokeWidth={1.7} />
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

function TeamCard({ name, credential, email }) {
  return (
    <article className="about-team-card">
      <span className="about-team-avatar" aria-hidden="true">
        <UserRound size={40} strokeWidth={1.8} />
      </span>
      <h3>{credential}</h3>
      <span className="about-team-person">{name}</span>
      <a href={`mailto:${email}`}>
        <Mail size={14} strokeWidth={2} aria-hidden="true" />
        {email}
      </a>
    </article>
  );
}

export default function AboutPage() {
  const metrics = [
    {
      icon: CalendarDays,
      title: '25+',
      label: 'Years of Excellence',
      text: 'Proudly serving Bahrain since 1999.',
    },
    {
      icon: Users,
      title: '500+',
      label: 'Companies Served',
      text: 'Across a wide range of industries.',
    },
    {
      icon: Globe2,
      title: 'Gulf-Wide Reach',
      label: '',
      text: 'Trusted by businesses across Bahrain and the GCC.',
    },
    {
      icon: Award,
      title: 'Authorised & Certified',
      label: '',
      text: 'Partners with leading global technology brands.',
    },
  ];

  const values = [
    {
      icon: ShieldCheck,
      title: 'Integrity',
      text: 'We do what is right, always, with honesty and transparency guiding every relationship.',
    },
    {
      icon: Users,
      title: 'Customer Focus',
      text: 'Our clients success comes first. We listen closely, adapt quickly, and go the extra mile.',
    },
    {
      icon: BadgeCheck,
      title: 'Excellence',
      text: 'We hold every solution to a high standard, delivering careful work with consistent quality.',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      text: 'We embrace change and keep investing in practical technologies, tools, and better ideas.',
    },
    {
      icon: Handshake,
      title: 'Partnership',
      text: 'We build lasting partnerships through trust, reliable support, and shared long-term growth.',
    },
  ];

  const team = [
    {
      name: 'Ahmed Salahuddin',
      credential: 'Chief Executive Officer',
      email: 'ahmed@salahuddinss.com.bh',
    },
    {
      name: 'Fahad Salahuddin',
      credential: 'Chief Operating Officer',
      email: 'fahad@salahuddinss.com.bh',
    },
    {
      name: 'Faisal AlMurbati',
      credential: 'Chief Technology Officer',
      email: 'faisal@salahuddinss.com.bh',
    },
    {
      name: 'Bader Salahuddin',
      credential: 'Chief Marketing Officer',
      email: 'bader@salahuddinss.com.bh',
    },
  ];

  return (
    <div className="about-page">
      <Navbar isVisible />

      <main>
        <section className="about-hero">
          <div className="site-breadcrumb">
            <a href="/">Home</a> / <span>About</span>
          </div>

          <div className="about-hero-grid">
            <div className="about-hero-copy">
              <h1 className="site-page-title">About SSS</h1>
              <p className="site-page-tagline">
                Serving Bahrain & the GCC Since 1999
              </p>
              <p className="site-page-intro">
                For over 25 years, we have helped organisations across Bahrain and the Gulf access
                the right technology, expert support, and reliable solutions to build better, safer,
                and more efficient businesses.
              </p>
            </div>

            <div className="about-hero-art" aria-hidden="true">
              <img
                src={aboutHeroImage}
                alt=""
                width="1200"
                height="479"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
            </div>
          </div>
        </section>

        <section className="about-section about-story-section">
          <div className="about-story-heading">
            <span className="about-section-label">Our Story</span>
            <h2 className="site-heading-large">Built in Bahrain. Trusted Across the Gulf.</h2>
            <span className="about-title-rule" aria-hidden="true" />
          </div>

          <div className="about-story-content">
            <div className="about-story-copy">
              <p>
                Salahuddin Softtech Solutions was founded in Bahrain with a straightforward purpose:
                to give local organisations access to the same world-class technology available to
                firms anywhere in the world, backed by people who understand the regional context.
              </p>
              <p>
                Over 25 years, that purpose has not changed. What has changed is the scope. From our
                roots as an Autodesk and Bentley reseller, SSS has grown into a full-spectrum
                technology partner adding laser scanning, ground penetrating radar, enterprise
                hardware, cybersecurity, web development, and AI solutions to a portfolio that now
                serves over 500 organisations.
              </p>
              <p>
                Our clients include major aviation, energy, education, government, and construction
                organisations across Bahrain. What they have in common is a demand for technology
                that actually works, delivered by a team they can trust when something goes wrong.
              </p>
            </div>

            <div className="about-metrics-grid">
              {metrics.map((metric) => (
                <AboutMetricCard key={`${metric.title}-${metric.text}`} {...metric} />
              ))}
            </div>
          </div>
        </section>

        <section className="about-section about-values-section">
          <span className="about-section-label">Our Values</span>
          <div className="about-values-intro">
            <div>
              <h2 className="site-heading-medium">What We Stand For.</h2>
              <span className="about-title-rule" aria-hidden="true" />
            </div>
            <p>
              At Salahuddin Software Solutions, our work is guided by a set of principles that shape
              every project, partnership, and decision. These values define how we collaborate with
              our clients and how we deliver technology that lasts.
            </p>
          </div>

          <div className="about-values-grid">
            {values.map((value) => (
              <AboutValue key={value.title} {...value} />
            ))}
          </div>
        </section>

        <section className="about-section about-team-section">
          <span className="about-section-label">Our Team</span>
          <div className="about-team-intro">
            <div>
              <h2 className="site-heading-large">The People Behind the Solutions.</h2>
              <span className="about-title-rule" aria-hidden="true" />
            </div>
            <p>
              SSS is a bilingual, Bahrain-based team of certified engineers, software specialists,
              project consultants, and field technicians. Every member of the team is trained and
              authorised on the platforms and services we sell because we only recommend what we
              understand.
            </p>
          </div>

          <div className="about-team-grid">
            {team.map((member) => (
              <TeamCard key={member.email} {...member} />
            ))}
          </div>
        </section>

        <section className="site-final-cta site-final-cta--with-image about-final-cta">
          <img
            className="site-final-cta-img about-final-cta-img"
            src={aboutCtaImage}
            alt=""
            aria-hidden="true"
            width="400"
            height="208"
            loading="lazy"
            decoding="async"
          />
          <div>
            <h3 className="site-final-cta-title">Let's build something great together.</h3>
            <p className="site-final-cta-text">We would love to learn more about your goals and how we can help you achieve them.</p>
          </div>
          <a className="btn-primary services-solid-btn" href="/contact">
            Contact Our Team &rarr;
          </a>
        </section>
      </main>

      <Footer />
    </div>
  );
}
