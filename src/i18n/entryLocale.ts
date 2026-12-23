import type { Locale } from './types';

const preferenceKey = 'rpgskills-site-locale';

export function rememberLocale(locale: Locale): boolean {
  try {
    localStorage.setItem(preferenceKey, locale);
    return true;
  } catch {
    return false;
  }
}

/** Explicit Korean links always work. The unprefixed route is the default entry point. */
export function entryLocale(path: string, language: string, timeZone: string, saved: string | null): Locale {
  if (/^\/ko(?:\/|$)/.test(path)) return 'ko';
  if (saved === 'en' || saved === 'ko') return saved;
  return /^ko(?:-|$)/i.test(language) || timeZone === 'Asia/Seoul' ? 'ko' : 'en';
}

export function selectEntryLocale(basePath: string): Locale {
  const url = new URL(window.location.href);
  const path = url.pathname.slice(basePath.length) || '/';
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(preferenceKey);
  } catch {
    // Storage is optional. A language link can still override the browser preference.
  }
  const requested = url.searchParams.get('lang');
  if (requested === 'en' || requested === 'ko') {
    saved = requested;
    url.searchParams.delete('lang');
  }
  const locale = entryLocale(path, navigator.language, Intl.DateTimeFormat().resolvedOptions().timeZone, saved);
  if (locale === 'ko' && !/^\/ko(?:\/|$)/.test(path)) {
    url.pathname = basePath + '/ko' + path;
  }
  // Match the router and canonical to the selected page without a second HTTP request.
  if (url.href !== window.location.href) window.history.replaceState(window.history.state, '', url);
  return locale;
}
