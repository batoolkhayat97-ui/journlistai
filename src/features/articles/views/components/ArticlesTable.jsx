import { useTranslation } from 'react-i18next'
import { Icon } from '../../../../components/ui/Icon.jsx'
import { articleCategories } from '../../models/articleCategories.js'
import ArticleRowActions from './ArticleRowActions.jsx'
import ArticleStatusBadge from './ArticleStatusBadge.jsx'

const dateOptions = { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }
const rowClass =
  'grid grid-cols-2 gap-3 px-4 sm:px-6 xl:grid-cols-[minmax(0,3fr)_minmax(0,1.15fr)_minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,1fr)_minmax(0,1.15fr)]'
const columnLabels = ['Article Title & Summary', 'Category', 'Created Date', 'Last Updated', 'Status', 'Actions']

function DateCell({ label, date, className = '' }) {
  const { i18n } = useTranslation('articles')
  return (
    <div role="cell" className={className}>
      <span className="block text-caps font-bold uppercase xl:hidden">{label}</span>
      <time dateTime={date}>{new Date(date).toLocaleDateString(i18n.language, dateOptions)}</time>
    </div>
  )
}

export default function ArticlesTable({ articles, emptyMessage, onView, onPublish, onExport }) {
  const { t } = useTranslation('articles')
  if (!articles.length) {
    return (
      <div className="px-5 py-12 text-center">
        <Icon className="mb-2 text-3xl text-primary">article</Icon>
        <h2 className="text-lg font-bold">{emptyMessage}</h2>
      </div>
    )
  }

  return (
    <div role="table" aria-label={t('Articles')}>
      <div
        role="row"
        className={`${rowClass} bg-surface-low py-3.5 text-caps font-bold tracking-wide uppercase max-xl:sr-only`}
      >
        {columnLabels.map((label) => (
          <span key={label} role="columnheader">
            {t(label)}
          </span>
        ))}
      </div>
      <div role="rowgroup" className="divide-y divide-surface-mid/70">
        {articles.map((article) => (
          <div key={article.id} role="row" className={`${rowClass} items-start py-4 text-detail text-muted`}>
            <div role="cell" className="col-span-2 min-w-0 xl:col-span-1">
              <h2 className="text-lg leading-snug font-semibold tracking-tight text-ink wrap-anywhere">
                {article.title}
              </h2>
              <p className="mt-1 line-clamp-2">{article.summary}</p>
            </div>
            <div role="cell" className="col-span-2 xl:col-span-1">
              <span className="inline-block rounded-full bg-surface-mid px-2.5 py-1 text-label">
                {t(articleCategories[article.category]?.label ?? 'Uncategorized')}
              </span>
            </div>
            <DateCell label={t('Created Date')} date={article.createdAt} />
            <DateCell label={t('Last Updated')} date={article.updatedAt} className="font-mono text-code" />
            <div role="cell">
              <ArticleStatusBadge status={article.status} />
            </div>
            <div role="cell">
              <ArticleRowActions article={article} onView={onView} onPublish={onPublish} onExport={onExport} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
