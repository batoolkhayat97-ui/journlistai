import { useTranslation } from 'react-i18next'
import { Icon } from '../../../../components/ui/Icon.jsx'

function SummaryCounter({ icon, label, count, color }) {
  return (
    <div className="flex items-center gap-2 rounded-xl bg-surface-low px-4 py-2.5 shadow-shell">
      <Icon className={color}>{icon}</Icon>
      <div>
        <p className="text-xl leading-none font-bold">{count}</p>
        <p className="mt-1 font-mono text-caps text-muted uppercase">{label}</p>
      </div>
    </div>
  )
}

export default function ExploreHeader({ articleCount, journalistCount }) {
  const { t, i18n } = useTranslation('explore')
  return (
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="mb-1 font-mono text-code text-secondary">{t('mockContent')}</p>
        <h1 className="text-[32px] leading-tight font-bold tracking-tight sm:text-[44px]">
          {t('explorePlatform')}
        </h1>
        <p className="mt-2 text-muted">{t('discoverPublishedArticlesAndTheJournalists')}</p>
      </div>
      <div className="flex flex-wrap gap-2 sm:gap-4">
        <SummaryCounter
          icon="newspaper"
          label={t('publishedArticles')}
          count={articleCount.toLocaleString(i18n.language)}
          color="text-primary"
        />
        <SummaryCounter
          icon="badge"
          label={t('journalists')}
          count={journalistCount.toLocaleString(i18n.language)}
          color="text-secondary"
        />
      </div>
    </header>
  )
}
