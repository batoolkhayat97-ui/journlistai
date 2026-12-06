import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import ArticleExportDialog from '../../editor/views/components/ArticleExportDialog.jsx'
import { writerPath } from '../../../../routes/writerPaths.js'
import { Icon } from '../../../../components/ui/Icon.jsx'
import Pagination from '../../../../components/ui/Pagination.jsx'
import ArticleFilterToolbar from '../components/ArticleFilterToolbar.jsx'
import ArticleOverview from '../components/ArticleOverview.jsx'
import ArticlePreview from '../components/ArticlePreview.jsx'
import ArticleStatusTabs from '../components/ArticleStatusTabs.jsx'
import ArticlesTable from '../components/ArticlesTable.jsx'
import PublishArticleDialog from '../components/PublishArticleDialog.jsx'
import { getArticleEmptyMessage } from '../../models/articleWorkspace.js'
import { useArticleWorkspace } from '../../controllers/useArticleWorkspace.js'

export default function MyArticlesPage() {
  const { t, i18n } = useTranslation('articles')
  const {
    journalist,
    view,
    updateView,
    preview,
    setPreview,
    exportArticle,
    setExportArticle,
    publication,
    setPublication,
    counts,
    results,
    updateFilter,
    publish,
  } = useArticleWorkspace()

  return (
    <div className="space-y-10 py-8 pb-16">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 font-mono text-code text-muted">
            <span className="uppercase">{t('Editorial Desk')}</span> <span aria-hidden="true">/</span>{' '}
            <span className="text-primary">{t('Articles Workspace')}</span>
          </p>
          <h1 className="text-3xl leading-tight font-bold tracking-tight sm:text-[44px]">{t('My Articles')}</h1>
          <p className="mt-1 text-muted">{t('Manage your drafts and published articles in one workspace.')}</p>
        </div>
        <Link
          to={writerPath}
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-detail font-semibold text-white shadow-action hover:bg-primary-light"
        >
          <Icon className="text-lg">add_circle</Icon> {t('Create New Article')}
        </Link>
      </header>

      <ArticleOverview counts={counts} />

      <section aria-label={t('Filter articles')} className="space-y-4">
        <ArticleStatusTabs
          counts={counts}
          status={view.status}
          onChange={(value) => updateFilter('status', value)}
        />
        <ArticleFilterToolbar view={view} onChange={updateFilter} onReset={() => updateView({ type: 'reset' })} />
      </section>

      <section
        aria-label={t('Article results')}
        className="rounded-2xl bg-panel shadow-card [&>div>div:first-child]:rounded-t-2xl"
      >
        <ArticlesTable
          articles={results.articles}
          emptyMessage={t(getArticleEmptyMessage(counts, view.status))}
          onView={setPreview}
          onPublish={setPublication}
          onExport={setExportArticle}
        />
        <Pagination
          label={t('Article pagination')}
          page={results.page}
          pageCount={results.pageCount}
          onChange={(page) => updateView({ type: 'page', page })}
          summary={
            results.total
              ? t('Showing {{first}}–{{last}} of {{total}} articles', {
                  first: results.first.toLocaleString(i18n.language),
                  last: results.last.toLocaleString(i18n.language),
                  total: results.total.toLocaleString(i18n.language),
                })
              : t('Showing 0 of 0 articles')
          }
          numbered
        />
      </section>

      <ArticlePreview article={preview} author={journalist.fullName} onClose={() => setPreview(null)} />
      {exportArticle && <ArticleExportDialog article={exportArticle} onClose={() => setExportArticle(null)} />}
      {publication && (
        <PublishArticleDialog article={publication} onClose={() => setPublication(null)} onConfirm={publish} />
      )}
    </div>
  )
}
