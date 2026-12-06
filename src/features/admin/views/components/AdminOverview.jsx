import { useTranslation } from 'react-i18next'
import { Icon } from '../../../../components/ui/Icon.jsx'

export default function AdminOverview({ journalistCount, articleCount }) {
  const { t, i18n } = useTranslation('admin')
  const metrics = [
    { label: t('totalJournalists'), value: journalistCount, icon: 'groups', tone: 'bg-lavender/50 text-primary' },
    { label: t('publishedArticles'), value: articleCount, icon: 'article', tone: 'bg-mint text-mint-ink' },
  ]

  return (
    <dl className="grid gap-3 sm:grid-cols-2 sm:gap-5">
      {metrics.map(({ label, value, icon, tone }) => (
        <div key={label} className="flex items-center gap-4 rounded-2xl bg-panel p-5 shadow-card sm:p-6">
          <span className={`grid size-12 shrink-0 place-items-center rounded-xl ${tone}`}>
            <Icon className="text-2xl">{icon}</Icon>
          </span>
          <div>
            <dt className="text-detail font-semibold text-muted">{label}</dt>
            <dd className="text-[28px] leading-tight font-bold tabular-nums">
              {value.toLocaleString(i18n.language)}
            </dd>
          </div>
        </div>
      ))}
    </dl>
  )
}
