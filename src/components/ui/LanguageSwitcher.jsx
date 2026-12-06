import { useTranslation } from 'react-i18next'

export default function LanguageSwitcher() {
  const { t, i18n } = useTranslation('common')
  return (
    <div
      role="group"
      aria-label={t('language')}
      dir="ltr"
      className="inline-flex shrink-0 items-center rounded-full bg-surface-mid p-1 text-caps font-bold"
    >
      {Object.entries({ en: 'English', ar: 'العربية' }).map(([language, name]) => (
        <button
          key={language}
          type="button"
          lang={language}
          aria-label={name}
          aria-pressed={i18n.language === language}
          onClick={() => i18n.changeLanguage(language)}
          className="rounded-full px-2 py-1 text-muted aria-pressed:bg-panel aria-pressed:text-primary aria-pressed:shadow-shell"
        >
          {language.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
