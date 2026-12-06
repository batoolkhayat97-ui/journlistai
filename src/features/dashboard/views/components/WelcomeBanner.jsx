import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Button } from '../../../../components/ui/Button.jsx'
import { Icon } from '../../../../components/ui/Icon.jsx'
import { writerTo } from './dashboardActions.js'

export default function WelcomeBanner({ name }) {
  const { t } = useTranslation('dashboard')
  const action = (
    <>
      <Icon className="text-lg">add</Icon> {t('createNewArticle')}
    </>
  )

  return (
    <header className="flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-linear-to-br from-panel from-45% via-mint/35 to-lavender/35 p-6 shadow-card sm:p-10">
      <div className="min-w-0">
        <h1 className="text-3xl leading-tight font-bold tracking-tight wrap-anywhere sm:text-[44px]">
          {t('welcome', { name })}
        </h1>
        <p className="mt-2 text-muted">{t('yourEditorialWorkspaceIsReadyWhat')}</p>
      </div>
      {writerTo ? (
        <Link
          to={writerTo}
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-detail font-semibold text-white hover:bg-primary-light"
        >
          {action}
        </Link>
      ) : (
        <div>
          <Button variant="primary" disabled aria-describedby="dashboard-writer-availability">
            {action}
          </Button>
          <p id="dashboard-writer-availability" className="mt-1 text-label text-muted">
            {t('articleWriterUnavailable')}
          </p>
        </div>
      )}
    </header>
  )
}
