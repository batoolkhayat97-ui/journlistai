import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

export default function NotFoundPage({ recoveryPath = '/', recoveryLabel = 'goToHome' }) {
  const { t } = useTranslation('common')
  return (
    <section className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-semibold">{t('pageNotFound')}</h1>
      <p className="mt-2 text-muted">{t('checkTheAddressOrUse')}</p>
      <Link to={recoveryPath} className="mt-4 inline-block font-semibold text-primary underline">
        {t(recoveryLabel)}
      </Link>
    </section>
  )
}
