import { Globe, SunMoon } from 'lucide-react';
import type { Copy, Locale } from '../data/portfolio';
import type { UtilityItem } from './GooeyMenu';
import { LanguageSelect, ThemeToggle } from './LucianElements';

export type Theme = 'dark' | 'light';

/** Shared state the utility items read and update. Theme and locale stay owned by App. */
export type UtilityContext = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Copy;
};

function AppearancePanel({ theme, setTheme, t }: UtilityContext) {
  return (
    <div className="u460-row">
      <span>{theme === 'dark' ? t.themeDark : t.themeLight}</span>
      <ThemeToggle dark={theme === 'dark'} onToggle={() => setTheme(theme === 'dark' ? 'light' : 'dark')} label={t.themeLabel} />
    </div>
  );
}

function LanguagePanel({ locale, setLocale, t }: UtilityContext) {
  return <LanguageSelect locale={locale} onChange={setLocale} label={t.languageLabel} changedPrefix={t.languageChanged} />;
}

/**
 * Declare utility-menu entries here. To add a feature, append one item with an id, a bilingual label,
 * an icon and either `render` (panel content) or `onSelect` (an action). GooeyMenu needs no changes.
 */
export function buildUtilityItems(ctx: UtilityContext): UtilityItem[] {
  return [
    {
      id: 'appearance',
      label: { en: 'Appearance', vi: 'Giao diện' },
      icon: <SunMoon aria-hidden="true" />,
      render: () => <AppearancePanel {...ctx} />,
    },
    {
      id: 'language',
      label: { en: 'Language', vi: 'Ngôn ngữ' },
      icon: <Globe aria-hidden="true" />,
      render: () => <LanguagePanel {...ctx} />,
    },
  ];
}
