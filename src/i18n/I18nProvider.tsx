import { createContext, type ReactNode } from 'react';
import { locales, type Locale, type Translations } from './index';

export const I18nContext = createContext<{ locale: Locale; t: Translations } | null>(null);

export function I18nProvider({ children, locale }: { children: ReactNode; locale: Locale }) {
  return <I18nContext.Provider value={{ locale, t: locales[locale] }}>{children}</I18nContext.Provider>;
}
