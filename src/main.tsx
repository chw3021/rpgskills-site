import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { basePath, localeOf, localePrefix } from './i18n';
import { selectEntryLocale } from './i18n/entryLocale';
import { I18nProvider } from './i18n/I18nProvider';
import App from './App';
import './styles/global.css';

/**
 * The site used to run on HashRouter (e.g. /rpgskills-site/#/classes/swordman).
 * The hash never reaches GitHub Pages, so old shared links load the home page HTML; this rewrites
 * the address bar to the new path before the router starts. It is a client-side URL replacement,
 * not an HTTP 301 redirect.
 */
function migrateLegacyHashUrl() {
  const { hash } = window.location;
  if (!hash.startsWith('#/')) return;
  const prefix = localePrefix(localeOf(window.location.pathname.slice(basePath.length)));
  // Trailing slash matches the canonical directory URLs ("#/classes" → "/classes/").
  const [path, query = ''] = hash.slice(1).split('?');
  const withSlash = path.endsWith('/') ? path : `${path}/`;
  window.history.replaceState(null, '', `${basePath}${prefix}${withSlash}${query ? `?${query}` : ''}`);
}

migrateLegacyHashUrl();
const locale = selectEntryLocale(basePath);
document.documentElement.lang = locale;

// Signed-in state and query parameters can change the initial view.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={basePath + localePrefix(locale) + '/'}>
      <AuthProvider>
        <I18nProvider locale={locale}>
          <App />
        </I18nProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
