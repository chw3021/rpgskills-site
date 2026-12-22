import { useEffect, useMemo } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { FooterAd } from '../ads/FooterAd';
import { applyPageMeta, getPageMeta, normalizePath } from '../../seo/pageMeta';
import { localePrefix } from '../../i18n';
import { useI18n } from '../../i18n/useI18n';
import { Header } from './Header';
import { Footer } from './Footer';
import { ScrollToTop } from './ScrollToTop';

export function SiteLayout() {
  const { pathname } = useLocation();
  const { locale } = useI18n();
  const page = useMemo(() => getPageMeta(localePrefix(locale) + pathname), [locale, pathname]);
  useEffect(() => applyPageMeta(page), [page]);

  const showAd = page.sitemap && !page.noindex &&
    !['/download/', '/donate/', '/privacy/', '/about/'].includes(normalizePath(pathname));

  return (
    <div className="site-shell">
      <ScrollToTop />
      <Header />
      <main className="site-main">
        <div className="page-container">
          <Outlet />
        </div>
      </main>
      {showAd && <FooterAd key={page.path} />}
      <Footer />
    </div>
  );
}
