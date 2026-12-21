import { useEffect } from 'react';
import { getAdSenseClient } from '../../lib/adsense';

/** Load once for manual units. Keep Auto ads off to preserve route exclusions in this SPA. */
export function AdSenseLoader() {
  useEffect(() => {
    const client = getAdSenseClient();
    if (!client) return;
    if (document.querySelector('script[data-rpgskills-adsense]')) return;

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(client)}`;
    script.crossOrigin = 'anonymous';
    script.dataset.rpgskillsAdsense = '1';
    document.head.appendChild(script);
  }, []);

  return null;
}
