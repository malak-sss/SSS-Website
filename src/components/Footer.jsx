import { Clock3, Mail, MapPin, Phone } from 'lucide-react';
import { Instagram, Linkedin } from 'iconoir-react';
import logoNavbar from '../../imgs/home/logo/logo-navbar.png';
import logoArabic from '../../imgs/home/logo/logo-arabic.png';
import logoColour from '../../imgs/home/logo/logo-colour.png';
import logoColourArabic from '../../imgs/home/logo/logo-colour-arabic.png';
import { useLanguage } from '../i18n/LanguageContext.jsx';

const googleMapsLocationUrl =
  'https://www.google.com/maps/search/?api=1&query=Salahuddin%20Softtech%20Solutions%2C%20Manama%2C%20Bahrain';

const solutionLinks = [
  ['AEC Software & Licensing', '/software-licensing'],
  ['IT & Hardware Supply', '/it-hardware'],
  ['3D Scanning & GPR', '/laser-scanning'],
  ['Cybersecurity & Surveillance', '/cybersecurity-surveillance'],
  ['Digital Solutions & AI', '/digital-solutions-ai'],
];

const companyLinks = [
  ['About Us', '/about'],
  ['Our Partners', '/#technology-partners'],
  ['Contact Us', '/contact'],
];

export default function Footer() {
  const { isArabic } = useLanguage();

  return (
    <footer className="site-footer" id="site-footer">
      <div className="footer-main">
        <section className="footer-brand" aria-label="Salahuddin Softtech Solutions">
          <a className="footer-logo" href="/" aria-label="Salahuddin Softtech Solutions home">
            <img
              src={isArabic ? logoArabic : logoNavbar}
              alt="Salahuddin Softtech Solutions"
              className="site-brand-logo--dark-theme"
              width="800"
              height="93"
              loading="lazy"
              decoding="async"
            />
            <img
              src={isArabic ? logoColourArabic : logoColour}
              alt="Salahuddin Softtech Solutions"
              className="site-brand-logo--light-theme"
              width="800"
              height="93"
              loading="lazy"
              decoding="async"
            />
          </a>

          <p>
            Your technology partner in Bahrain for software, hardware, field services and digital
            systems built around your organisation.
          </p>

          <div className="footer-socials" role="group" aria-label="Company links">
            <a
              href="https://www.linkedin.com/company/salahuddinsofttech"
              target="_blank"
              rel="noreferrer"
              aria-label="Salahuddin Softtech Solutions on LinkedIn"
            >
              <Linkedin aria-hidden="true" />
            </a>
            <a
              href="https://www.instagram.com/sss.bahrain/"
              target="_blank"
              rel="noreferrer"
              aria-label="Salahuddin Softtech Solutions on Instagram"
            >
              <Instagram aria-hidden="true" />
            </a>
            <a href="mailto:info@salahuddinss.com.bh" aria-label="Email Salahuddin Softtech Solutions">
              <Mail aria-hidden="true" />
            </a>
            <a
              href={googleMapsLocationUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Salahuddin Softtech Solutions on Google Maps"
            >
              <MapPin aria-hidden="true" />
            </a>
          </div>
        </section>

        <div className="footer-nav-grid">
        <section className="footer-column" aria-labelledby="footer-solutions-title">
          <h2 id="footer-solutions-title">Solutions</h2>
          <ul>
            {solutionLinks.map(([label, href]) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </section>

        <section className="footer-column" aria-labelledby="footer-company-title">
          <h2 id="footer-company-title">Company</h2>
          <ul>
            {companyLinks.map(([label, href]) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </section>

        <section className="footer-column footer-contact-column" aria-labelledby="footer-contact-title">
          <h2 id="footer-contact-title">Contact Info</h2>
          <address>
            <div className="footer-contact-item">
              <MapPin aria-hidden="true" />
              <span>
                Suite 35, Salahuddin Center 100,
                <br />
                Road 402, Block 304,
                <br />
                P.O. Box 846 Manama,
                <br />
                Kingdom of Bahrain
              </span>
            </div>
            <a className="footer-contact-item" href="tel:+97317273030">
              <Phone aria-hidden="true" />
              <span>+973 1727 3030</span>
            </a>
            <a className="footer-contact-item" href="mailto:info@salahuddinss.com.bh">
              <Mail aria-hidden="true" />
              <span>info@salahuddinss.com.bh</span>
            </a>
            <div className="footer-contact-item">
              <Clock3 aria-hidden="true" />
              <span>Sunday–Thursday, 9:00–5:00</span>
            </div>
          </address>
        </section>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 Salahuddin Softtech Solutions. All rights reserved.</p>
        <div className="footer-legal-links" aria-label="Legal">
          <a href="/privacy-policy">Privacy Policy</a>
          <span aria-hidden="true" />
          <a href="/terms-of-use">Terms of Use</a>
        </div>
      </div>
    </footer>
  );
}
