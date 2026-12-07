import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import logoNavbar from '../../imgs/home/logo/logo-navbar.png';
import logoArabic from '../../imgs/home/logo/logo-arabic.png';
import logoColour from '../../imgs/home/logo/logo-colour.png';
import logoColourArabic from '../../imgs/home/logo/logo-colour-arabic.png';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { getSiteRoute } from '../routing/siteRoutes.js';

export default function Navbar({ isVisible }) {
  const { isArabic, pathname, toggleLanguage } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isPartnersOpen, setIsPartnersOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark';
    return window.localStorage.getItem('sss-theme') === 'light' ? 'light' : 'dark';
  });
  const currentRoute = getSiteRoute(pathname)?.route;
  const isProductsActive = currentRoute?.group === 'products';
  const isServicesActive = currentRoute?.group === 'services';
  const isPartnersActive = currentRoute?.group === 'partners';

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsProductsOpen(false);
    setIsServicesOpen(false);
    setIsPartnersOpen(false);
  };

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('sss-theme', theme);
  }, [theme]);

  useEffect(() => {
    const desktopPhoneQuery = window.matchMedia(
      '(min-width: 901px) and (max-width: 1180px) and (pointer: coarse)',
    );
    const root = document.documentElement;

    const syncDesktopPhoneMenu = () => {
      const smallestScreenEdge = Math.min(window.screen.width, window.screen.height);
      const browserScale = window.visualViewport?.scale ?? 1;
      const isPhoneSizedScreen = smallestScreenEdge <= 600 || browserScale > 1.5;

      root.classList.toggle(
        'android-desktop-phone',
        desktopPhoneQuery.matches && isPhoneSizedScreen,
      );
    };

    syncDesktopPhoneMenu();
    desktopPhoneQuery.addEventListener('change', syncDesktopPhoneMenu);
    window.addEventListener('resize', syncDesktopPhoneMenu);
    window.visualViewport?.addEventListener('resize', syncDesktopPhoneMenu);

    return () => {
      desktopPhoneQuery.removeEventListener('change', syncDesktopPhoneMenu);
      window.removeEventListener('resize', syncDesktopPhoneMenu);
      window.visualViewport?.removeEventListener('resize', syncDesktopPhoneMenu);
      root.classList.remove('android-desktop-phone');
    };
  }, []);

  return (
    <nav
      className={`nav-sequence${isVisible ? ' is-visible' : ''}${isMenuOpen ? ' is-menu-open' : ''}`}
    >
      <div className="nav-logo">
        <a href="/" aria-label="Salahuddin Softtech Solutions home">
          <img
            src={isArabic ? logoArabic : logoNavbar}
            alt="Salahuddin Softtech Solutions"
            className="nav-logo-img site-brand-logo--dark-theme"
            width="800"
            height="93"
            decoding="async"
          />
          <img
            src={isArabic ? logoColourArabic : logoColour}
            alt="Salahuddin Softtech Solutions"
            className="nav-logo-img site-brand-logo--light-theme"
            width="800"
            height="93"
            decoding="async"
          />
        </a>
      </div>

      <ul
        className={`nav-links${isMenuOpen ? ' is-open' : ''}`}
        id="nav-links"
      >
        <li>
          <a
            href="/"
            className={currentRoute?.id === 'home' ? 'is-active' : undefined}
            aria-current={currentRoute?.id === 'home' ? 'page' : undefined}
            onClick={closeMenu}
          >
            Home
          </a>
        </li>

        <li
          className={`nav-dropdown${isProductsOpen ? ' is-open' : ''}`}
          onMouseEnter={() => {
            setIsServicesOpen(false);
            setIsPartnersOpen(false);
          }}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsProductsOpen(false);
            }
          }}
        >
          <button
            className={`nav-dropdown-trigger${isProductsActive ? ' is-active' : ''}`}
            type="button"
            aria-expanded={isProductsOpen}
            aria-current={isProductsActive ? 'page' : undefined}
            onClick={() => {
              setIsProductsOpen((open) => !open);
              setIsServicesOpen(false);
              setIsPartnersOpen(false);
            }}
          >
            <span className="nav-dropdown-content">
              <span className="nav-dropdown-label">Products</span>
              <span
                className="nav-dropdown-caret"
                aria-hidden="true"
              />
            </span>
          </button>

          <ul className="nav-dropdown-menu">
            <li>
              <a
                href="/software-licensing"
                className={currentRoute?.id === 'software-licensing' ? 'is-active' : undefined}
                aria-current={currentRoute?.id === 'software-licensing' ? 'page' : undefined}
                onClick={closeMenu}
              >
                Software & Licensing
              </a>
            </li>

            <li>
              <a
                href="/it-hardware"
                className={currentRoute?.id === 'it-hardware' ? 'is-active' : undefined}
                aria-current={currentRoute?.id === 'it-hardware' ? 'page' : undefined}
                onClick={closeMenu}
              >
                IT & Hardware
              </a>
            </li>

            <li>
              <a
                href="/cybersecurity-surveillance"
                className={currentRoute?.id === 'cybersecurity-surveillance' ? 'is-active' : undefined}
                aria-current={currentRoute?.id === 'cybersecurity-surveillance' ? 'page' : undefined}
                onClick={closeMenu}
              >
                Cybersecurity & Surveillance
              </a>
            </li>
          </ul>
        </li>

        <li
          className={`nav-dropdown${isServicesOpen ? ' is-open' : ''}`}
          onMouseEnter={() => {
            setIsProductsOpen(false);
            setIsPartnersOpen(false);
          }}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsServicesOpen(false);
            }
          }}
        >
          <button
            className={`nav-dropdown-trigger${isServicesActive ? ' is-active' : ''}`}
            type="button"
            aria-expanded={isServicesOpen}
            aria-current={isServicesActive ? 'page' : undefined}
            onClick={() => {
              setIsServicesOpen((open) => !open);
              setIsProductsOpen(false);
              setIsPartnersOpen(false);
            }}
          >
            <span className="nav-dropdown-content">
              <span className="nav-dropdown-label">Services</span>
              <span
                className="nav-dropdown-caret"
                aria-hidden="true"
              />
            </span>
          </button>

          <ul className="nav-dropdown-menu">
            <li>
              <a
                href="/laser-scanning"
                className={currentRoute?.id === 'laser-scanning' ? 'is-active' : undefined}
                aria-current={currentRoute?.id === 'laser-scanning' ? 'page' : undefined}
                onClick={closeMenu}
              >
                3D Laser Scanning
              </a>
            </li>

            <li>
              <a
                href="/digital-solutions-ai"
                className={currentRoute?.id === 'digital-solutions-ai' ? 'is-active' : undefined}
                aria-current={currentRoute?.id === 'digital-solutions-ai' ? 'page' : undefined}
                onClick={closeMenu}
              >
                Digital Solutions & AI
              </a>
            </li>
          </ul>
        </li>

        <li
          className={`nav-dropdown${isPartnersOpen ? ' is-open' : ''}`}
          onMouseEnter={() => {
            setIsProductsOpen(false);
            setIsServicesOpen(false);
          }}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsPartnersOpen(false);
            }
          }}
        >
          <button
            className={`nav-dropdown-trigger${isPartnersActive ? ' is-active' : ''}`}
            type="button"
            aria-expanded={isPartnersOpen}
            aria-current={isPartnersActive ? 'page' : undefined}
            onClick={() => {
              setIsPartnersOpen((open) => !open);
              setIsProductsOpen(false);
              setIsServicesOpen(false);
            }}
          >
            <span className="nav-dropdown-content">
              <span className="nav-dropdown-label">Partners</span>
              <span className="nav-dropdown-caret" aria-hidden="true" />
            </span>
          </button>

          <ul className="nav-dropdown-menu" data-no-translate>
            <li>
              <a
                href="/adobe"
                className={currentRoute?.id === 'adobe' ? 'is-active' : undefined}
                aria-current={currentRoute?.id === 'adobe' ? 'page' : undefined}
                onClick={closeMenu}
              >
                Adobe
              </a>
            </li>
            <li>
              <a
                href="/autodesk"
                className={currentRoute?.id === 'autodesk' ? 'is-active' : undefined}
                aria-current={currentRoute?.id === 'autodesk' ? 'page' : undefined}
                onClick={closeMenu}
              >
                Autodesk
              </a>
            </li>
            <li>
              <a
                href="/bentley-systems"
                className={currentRoute?.id === 'bentley' ? 'is-active' : undefined}
                aria-current={currentRoute?.id === 'bentley' ? 'page' : undefined}
                onClick={closeMenu}
              >
                Bentley Systems
              </a>
            </li>
            <li>
              <a
                href="/lumion"
                className={currentRoute?.id === 'lumion' ? 'is-active' : undefined}
                aria-current={currentRoute?.id === 'lumion' ? 'page' : undefined}
                onClick={closeMenu}
              >
                Lumion
              </a>
            </li>
            <li>
              <a
                href="/primavera"
                className={currentRoute?.id === 'oracle' ? 'is-active' : undefined}
                aria-current={currentRoute?.id === 'oracle' ? 'page' : undefined}
                onClick={closeMenu}
              >
                Oracle Primavera
              </a>
            </li>
            <li>
              <a
                href="/sketchup"
                className={currentRoute?.id === 'sketchup' ? 'is-active' : undefined}
                aria-current={currentRoute?.id === 'sketchup' ? 'page' : undefined}
                onClick={closeMenu}
              >
                SketchUp
              </a>
            </li>
          </ul>
        </li>

        <li>
          <a href="/#technology-partners" onClick={closeMenu}>
            Technologies
          </a>
        </li>

        <li>
          <a
            href="/about"
            className={currentRoute?.id === 'about' ? 'is-active' : undefined}
            aria-current={currentRoute?.id === 'about' ? 'page' : undefined}
            onClick={closeMenu}
          >
            About
          </a>
        </li>

        <li>
          <a
            href="/contact"
            className={currentRoute?.id === 'contact' ? 'nav-cta is-active' : 'nav-cta'}
            aria-current={currentRoute?.id === 'contact' ? 'page' : undefined}
            onClick={closeMenu}
          >
            Contact Us
          </a>
        </li>

        <li className="nav-lang-item nav-preferences-item">
          <button
            className={`lang-toggle nav-lang-toggle${!isArabic ? ' is-arabic' : ''}`}
            type="button"
            aria-label={isArabic ? 'Switch to English' : 'Switch to Arabic'}
            onClick={toggleLanguage}
          >
            {isArabic ? 'EN' : 'ع'}
          </button>
          <button
            className="theme-toggle"
            type="button"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={theme === 'light'}
            onClick={() => setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))}
          >
            {theme === 'dark' ? (
              <Sun aria-hidden="true" size={17} strokeWidth={1.8} />
            ) : (
              <Moon aria-hidden="true" size={17} strokeWidth={1.8} />
            )}
          </button>
        </li>

      </ul>

      <div className="nav-actions">
        <button
          className="nav-menu-toggle"
          type="button"
          aria-label={isMenuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={isMenuOpen}
          aria-controls="nav-links"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? (
            <X aria-hidden="true" size={27} strokeWidth={1.8} />
          ) : (
            <Menu aria-hidden="true" size={28} strokeWidth={1.8} />
          )}
        </button>
      </div>
    </nav>
  );
}
