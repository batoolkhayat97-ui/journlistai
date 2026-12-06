import { useTranslation } from 'react-i18next'

export default function RouteLoading() {
  const { t } = useTranslation('common')
  return (
    <p role="status" className="p-6 text-muted">
      {t('loading')}
    </p>
  )
}
