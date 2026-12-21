import { useEffect, useRef } from 'react';
import { AdSenseLoader } from './AdSenseLoader';
import { getAdSenseClient, getAdSenseFooterSlot } from '../../lib/adsense';

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

/** Horizontal display unit above the footer. Renders only when client + slot are set. */
export function FooterAd() {
  const client = getAdSenseClient();
  const slot = getAdSenseFooterSlot();
  const pushed = useRef(false);

  useEffect(() => {
    if (!client || !slot || pushed.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle ?? []).push({});
      pushed.current = true;
    } catch {
      // Ad blocker or script not ready — ignore
    }
  }, [client, slot]);

  if (!client || !slot) return null;

  return (
    <div className="site-ad site-ad--footer">
      <AdSenseLoader />
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format="horizontal"
        data-full-width-responsive="true"
      />
    </div>
  );
}
