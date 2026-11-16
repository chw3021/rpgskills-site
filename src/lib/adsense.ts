/** Google AdSense publisher id, e.g. ca-pub-xxxxxxxx. Empty = ads disabled. */
export function getAdSenseClient(): string {
  return (import.meta.env.VITE_ADSENSE_CLIENT ?? '').trim();
}

/** Optional display unit slot for the footer banner. */
export function getAdSenseFooterSlot(): string {
  return (import.meta.env.VITE_ADSENSE_SLOT_FOOTER ?? '').trim();
}

export function isAdSenseEnabled(): boolean {
  return getAdSenseClient().length > 0;
}
