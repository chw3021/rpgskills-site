import { useState } from 'react';
import { useI18n } from '../../i18n/useI18n';
import { applyTheme, readStoredTheme, THEME_IDS, type ThemeId } from '../../theme/theme';

export function ThemeSwitcher() {
  const { t } = useI18n();
  const [theme, setTheme] = useState<ThemeId>(() => readStoredTheme());

  function choose(next: ThemeId) {
    applyTheme(next);
    setTheme(next);
  }

  return (
    <div className="theme-switcher" role="group" aria-label={t.theme.label}>
      {THEME_IDS.map((id) => (
        <button
          key={id}
          type="button"
          className={`theme-swatch theme-swatch--${id}${theme === id ? ' theme-swatch--active' : ''}`}
          aria-pressed={theme === id}
          aria-label={t.theme[id]}
          title={t.theme[id]}
          onClick={() => choose(id)}
        />
      ))}
    </div>
  );
}
