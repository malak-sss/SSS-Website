import Home from './pages/Home.jsx';
import AboutPage from './pages/About.jsx';
import ContactPage from './pages/Contact.jsx';
import PrivacyPolicyPage from './pages/PrivacyPolicy.jsx';
import TermsOfUsePage from './pages/TermsOfUse.jsx';
import NotFoundPage from './pages/NotFound.jsx';
import SoftwareLicensingPage from './pages/services/SoftwareLicensing.jsx';
import ITHardwarePage from './pages/services/ITHardware.jsx';
import LaserScanningPage from './pages/services/LaserScanning.jsx';
import CybersecuritySurveillancePage from './pages/services/CybersecuritySurveillance.jsx';
import DigitalSolutionsAIPage from './pages/services/DigitalSolutionsAI.jsx';
import AdobePage from './pages/partners/Adobe.jsx';
import AutodeskPage from './pages/partners/Autodesk.jsx';
import BentleyPage from './pages/partners/Bentley.jsx';
import BuyBentleyPage from './pages/partners/BuyBentley.jsx';
import OraclePage from './pages/partners/Oracle.jsx';
import SketchupPage from './pages/partners/Sketchup.jsx';
import LumionPage from './pages/partners/Lumion.jsx';
import { getSiteRoute } from './routing/siteRoutes.js';
import PropTypes from 'prop-types';

export default function App({ pathname }) {
  const resolvedPathname =
    pathname ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
  const route = getSiteRoute(resolvedPathname)?.route;

  switch (route?.id) {
    case 'home':
      return <Home />;

    case 'software-licensing':
      return <SoftwareLicensingPage />;

    case 'it-hardware':
      return <ITHardwarePage />;

    case 'laser-scanning':
      return <LaserScanningPage />;

    case 'cybersecurity-surveillance':
      return <CybersecuritySurveillancePage />;

    case 'digital-solutions-ai':
      return <DigitalSolutionsAIPage />;

    case 'adobe':
      return <AdobePage />;

    case 'autodesk':
      return <AutodeskPage />;

    case 'bentley':
      return <BentleyPage />;

    case 'buy-bentley':
      return <BuyBentleyPage />;

    case 'oracle':
      return <OraclePage />;

    case 'sketchup':
      return <SketchupPage />;

    case 'lumion':
      return <LumionPage />;

    case 'about':
      return <AboutPage />;

    case 'contact':
      return <ContactPage />;

    case 'privacy-policy':
      return <PrivacyPolicyPage />;

    case 'terms-of-use':
      return <TermsOfUsePage />;

    default:
      return <NotFoundPage />;
  }
}

App.propTypes = {
  pathname: PropTypes.string,
};
