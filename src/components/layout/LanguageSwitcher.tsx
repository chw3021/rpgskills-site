import { useLocation } from 'react-router-dom';
import { useI18n } from '../../i18n/useI18n';
import { basePath, localePrefix, type Locale } from '../../i18n';

const options: Locale[] = ['ko', 'en'];

export function LanguageSwitcher() {
  const { pathname, search, hash } = useLocation();
  const { locale, t } = useI18n();
  // Keep unsaved community posts and replies in the current tab.
  const community = pathname.startsWith('/community/');

  return (
    <div className="lang-switcher" role="group" aria-label={t.lang.label}>
      {options.map((code) => (
        <a
          key={code}
          href={basePath + localePrefix(code) + pathname + search + hash}
          target={community && code !== locale ? '_blank' : undefined}
          rel={community ? 'noopener' : undefined}
          onClick={code === locale ? (event) => event.preventDefault() : undefined}
          hrefLang={code}
          lang={code}
          className={`lang-btn${locale === code ? ' lang-btn--active' : ''}`}
          aria-current={locale === code ? 'page' : undefined}
        >
          {code === 'ko' ? t.lang.ko : t.lang.en}
        </a>
      ))}
    </div>
  );
}
