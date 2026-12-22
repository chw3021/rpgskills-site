import { en } from './locales/en';
import { ko } from './locales/ko';
import type { Locale, Translations } from './types';

export type { Locale, Translations };

export const locales: Record<Locale, Translations> = { en, ko };

export const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');

export function localeOf(path: string): Locale {
  return /^\/ko(?:\/|$)/.test(path) ? 'ko' : 'en';
}

export function localePrefix(locale: Locale) {
  return locale === 'ko' ? '/ko' : '';
}
