import { useTranslation } from 'react-i18next'

export default function SkipToContent() {
  const { t } = useTranslation('common')
  return (
    <a
      href="#main-content"
      onClick={() => document.getElementById('main-content')?.focus({ preventScroll: true })}
      className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-panel focus:px-4 focus:py-2 focus:font-semibold focus:text-primary"
    >
      {t('skipToContent')}
    </a>
  )
}
