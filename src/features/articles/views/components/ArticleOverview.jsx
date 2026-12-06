import { useTranslation } from 'react-i18next'
import { Icon } from '../../../../components/ui/Icon.jsx'

const metrics = [
  {
    status: 'all',
    label: 'Total Repository',
    detail: 'stories tracked',
    icon: 'layers',
    tone: 'bg-surface-mid text-muted',
    value: 'text-ink',
  },
  {
    status: 'draft',
    label: 'Drafts',
    detail: 'in progress',
    icon: 'edit_note',
    tone: 'bg-lavender text-violet-ink',
    value: 'text-primary',
  },
  {
    status: 'published',
    label: 'Published',
    detail: 'sample publications',
    icon: 'check_circle',
    tone: 'bg-mint text-mint-ink',
    value: 'text-secondary',
  },
]

export default function ArticleOverview({ counts }) {
  const { t, i18n } = useTranslation('articles')
  return (
    <dl aria-label={t('Article overview')} className="grid gap-4 md:grid-cols-3">
      {metrics.map((metric) => (
        <div
          key={metric.status}
          className="flex items-center justify-between gap-2 rounded-2xl bg-panel p-5 shadow-card xl:p-6"
        >
          <div>
            <dt className="text-caps font-bold tracking-wider uppercase">{t(metric.label)}</dt>
            <dd className="mt-1 flex flex-wrap items-baseline gap-x-2">
              <strong className={`text-4xl leading-none tracking-tight xl:text-[44px] ${metric.value}`}>
                {counts[metric.status].toLocaleString(i18n.language)}
              </strong>
              <span className="font-mono text-code text-muted">{t(metric.detail)}</span>
            </dd>
          </div>
          <span className={`grid size-12 shrink-0 place-items-center rounded-xl ${metric.tone}`}>
            <Icon className="text-2xl">{metric.icon}</Icon>
          </span>
        </div>
      ))}
    </dl>
  )
}
