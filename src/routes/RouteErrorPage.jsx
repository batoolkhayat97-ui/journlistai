import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import LanguageSwitcher from '../components/ui/LanguageSwitcher.jsx'

export default function RouteErrorPage() {
  const { t } = useTranslation('common')

  return (
    <main className="mx-auto max-w-3xl space-y-4 px-6 py-12">
      <LanguageSwitcher />
      <h1 className="text-3xl font-semibold">{t('routeErrorTitle')}</h1>
      <p className="text-muted">{t('routeErrorDescription')}</p>
      <Link to="/" replace className="inline-block font-semibold text-primary underline">
        {t('goToHome')}
      </Link>
    </main>
  )
}
