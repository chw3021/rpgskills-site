export const THEME_IDS = ['moss', 'emerald', 'wither', 'nether'] as const;

export type ThemeId = (typeof THEME_IDS)[number];

export const THEME_STORAGE_KEY = 'rpgskills-theme';

export function isThemeId(value: string | null): value is ThemeId {
  return THEME_IDS.some((id) => id === value);
}

export function readStoredTheme(): ThemeId {
  if (typeof document === 'undefined') return 'moss';
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (isThemeId(saved)) return saved;
  } catch {
    /* ignore */
  }
  const current = document.documentElement.dataset.theme ?? null;
  if (isThemeId(current)) return current;
  return 'moss';
}

export function applyTheme(theme: ThemeId) {
  if (theme === 'moss') {
    delete document.documentElement.dataset.theme;
  } else {
    document.documentElement.dataset.theme = theme;
  }
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    /* ignore */
  }
}
