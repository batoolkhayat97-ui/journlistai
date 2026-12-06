import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Icon } from '../../../../components/ui/Icon.jsx'

export default function QuickActionCard({ title, description, icon, color, label, to }) {
  const { t } = useTranslation('dashboard')
  return (
    <article className="flex min-w-0 flex-col items-start rounded-2xl bg-panel p-5 shadow-card sm:p-6">
      <span className={`grid size-11 place-items-center rounded-xl ${color}`}>
        <Icon>{icon}</Icon>
      </span>
      <h2 className="mt-3 text-xl font-semibold tracking-tight wrap-anywhere">{t(title)}</h2>
      <p className="mt-2 mb-7 text-detail text-muted">{t(description)}</p>
      {to ? (
        <Link
          to={to}
          className="mt-auto flex w-full items-center justify-between gap-2 text-detail font-semibold text-primary hover:underline"
        >
          {t(label)}
          <Icon className="text-lg rtl:rotate-180">arrow_forward</Icon>
        </Link>
      ) : (
        <button type="button" disabled className="mt-auto text-start text-detail text-muted">
          {t('articleWriterUnavailable')}
        </button>
      )}
    </article>
  )
}
