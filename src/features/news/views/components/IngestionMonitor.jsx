import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Icon } from '../../../../components/ui/Icon.jsx'
import { demoIngestion } from '../../models/mockNews.js'

export default function IngestionMonitor() {
  const { t } = useTranslation('news')
  const { publishers, articlesPerHour, utilization } = demoIngestion

  return (
    <aside className="flex flex-col justify-between rounded-3xl bg-linear-to-br from-lavender/30 via-panel to-panel p-6 shadow-xs">
      <div>
        <p className="mb-3 flex items-center gap-2 font-mono text-code text-primary uppercase">
          <Icon className="text-lg">bolt</Icon> {t('journalistAIMonitor')}
        </p>
        <h2 className="mb-2 text-xl leading-snug font-semibold tracking-tight">
          {t('incomingStoryIngestionStream')}
        </h2>
        <p className="mb-4 text-detail text-muted">{t('metrics', { value: publishers })}</p>
        <div className="rounded-2xl bg-surface-low p-3 font-mono text-code text-muted">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-x-2">
            <span>{t('ingestBandwidth')}</span>
            <strong className="text-ink">{t('rate', { value: articlesPerHour })}</strong>
          </div>
          <div
            role="meter"
            aria-label={t('demoIngestionBandwidthUtilization')}
            aria-valuenow={utilization}
            aria-valuemin={0}
            aria-valuemax={100}
            className="h-1.5 overflow-hidden rounded-full bg-surface-highest"
          >
            <div className="h-full rounded-full bg-primary" style={{ width: `${utilization}%` }} />
          </div>
        </div>
      </div>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-6">
        <span className="flex items-center gap-1 font-mono text-code text-secondary">
          <span className="size-2 rounded-full bg-secondary" /> {t('demoStatusOptimal')}
        </span>
        <Link
          to="/sources"
          className="rounded-xl bg-surface-high px-5 py-2.5 text-detail font-semibold transition-colors hover:bg-surface-highest"
        >
          {t('sourceRules')}
        </Link>
      </div>
    </aside>
  )
}
