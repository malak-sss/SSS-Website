import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { LanguageProvider } from './i18n/LanguageContext.jsx';

const root = document.getElementById('root');
const pathname = window.location.pathname;

// Static pages contain crawlable prerendered markup. The existing client-side
// language layer then takes over without trying to hydrate translated DOM text.
if (root.hasChildNodes()) root.replaceChildren();

createRoot(root).render(
  <StrictMode>
    <LanguageProvider pathname={pathname}>
      <App pathname={pathname} />
    </LanguageProvider>
  </StrictMode>
);
