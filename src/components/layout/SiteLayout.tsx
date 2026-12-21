import { useEffect, useMemo } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { FooterAd } from '../ads/FooterAd';
import { applyPageMeta, getPageMeta } from '../../seo/pageMeta';
import { Header } from './Header';
import { Footer } from './Footer';
import { ScrollToTop } from './ScrollToTop';

export function SiteLayout() {
  const { pathname } = useLocation();
  const page = useMemo(() => getPageMeta(pathname), [pathname]);
  useEffect(() => applyPageMeta(page), [page]);

  const showAd = page.sitemap && !page.noindex &&
    !['/download/', '/donate/', '/privacy/', '/about/'].includes(page.path);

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
