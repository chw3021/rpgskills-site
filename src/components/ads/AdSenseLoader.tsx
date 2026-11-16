import { useEffect } from 'react';
import { getAdSenseClient } from '../../lib/adsense';

/**
 * Injects the AdSense script + account meta once when VITE_ADSENSE_CLIENT is set.
 * Enable Auto ads in the AdSense console after approval.
 */
export function AdSenseLoader() {
  useEffect(() => {
    const client = getAdSenseClient();
    if (!client) return;
    // index.html may already include the static snippet for crawlers
    if (
      document.querySelector('script[data-rpgskills-adsense]') ||
      document.querySelector('script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]')
    ) {
      return;
    }

    if (!document.querySelector('meta[name="google-adsense-account"]')) {
      const meta = document.createElement('meta');
      meta.name = 'google-adsense-account';
      meta.content = client;
      document.head.appendChild(meta);
    }

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(client)}`;
    script.crossOrigin = 'anonymous';
    script.dataset.rpgskillsAdsense = '1';
    document.head.appendChild(script);
  }, []);

  return null;
}
