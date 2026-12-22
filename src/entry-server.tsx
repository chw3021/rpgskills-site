import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { AuthProvider } from './contexts/AuthContext';
import { basePath, localeOf, localePrefix } from './i18n';
import { I18nProvider } from './i18n/I18nProvider';
import { getPageMeta, getPrerenderPages, renderHeadTags, canonicalUrl } from './seo/pageMeta';

/**
 * Build-time only (scripts/prerender.mjs). Renders one route to static HTML so search engines and
 * visitors get real content before JavaScript loads. Effects do not run here, so Firebase and
 * GitHub API calls stay client-side.
 */
export function render(path: string): { html: string; head: string; locale: string } {
  const locale = localeOf(path);
  const html = renderToString(
    <StaticRouter location={`${basePath}${path}`} basename={basePath + localePrefix(locale) + '/'}>
      <AuthProvider>
        <I18nProvider locale={locale}>
          <App />
        </I18nProvider>
      </AuthProvider>
    </StaticRouter>,
  );
  return { html, locale, head: renderHeadTags(getPageMeta(path)) };
}

export function renderNotFoundHead(): string {
  return renderHeadTags(getPageMeta('/__not-found__/'));
}

export { getPrerenderPages, canonicalUrl };
