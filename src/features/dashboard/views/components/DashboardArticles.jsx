import {
  ArticleDetailsLink,
  ArticlePreview,
  ArticleStatusBadge,
  ArticleStatusTabs,
} from '../../../articles/widgets.js'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { articleEditorPath } from '../../../../routes/writerPaths.js'
import { Button } from '../../../../components/ui/Button.jsx'
import { articleCategories } from '../../../articles/models/articleCategories.js'
import DashboardSection from './DashboardSection.jsx'

const dateFormat = { dateStyle: 'medium', timeZone: 'UTC' }

function DashboardArticleRow({ article, onView }) {
  const { t, i18n } = useTranslation('dashboard')
  return (
    <li className="grid gap-2 px-3 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
      <div className="min-w-0">
        <h3 className="leading-snug font-semibold wrap-anywhere" dir="auto">
          {article.title}
        </h3>
        <p className="mt-1 text-label text-muted">
          {articleCategories[article.category]
            ? t(articleCategories[article.category].label, { ns: 'articles' })
            : t('uncategorized')}
        </p>
        <p className="mt-1 text-label text-muted">
          {t('updated')}{' '}
          <time dateTime={article.updatedAt}>
            {new Intl.DateTimeFormat(i18n.language, dateFormat).format(new Date(article.updatedAt))}
          </time>
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2 xl:flex-col xl:items-end">
        <ArticleStatusBadge status={article.status} />
        <div className="flex flex-wrap gap-1">
          {article.status === 'published' ? (
            <ArticleDetailsLink
              articleId={article.id}
              className="rounded-xl bg-surface-high px-2 py-1 text-detail font-semibold hover:bg-surface-highest"
              aria-label={t('journalists:viewTitle', { title: article.title })}
            >
              {t('view')}
            </ArticleDetailsLink>
          ) : (
            <Button
              className="px-2! py-1!"
              aria-label={t('journalists:viewTitle', { title: article.title })}
              onClick={() => onView(article)}
            >
              {t('view')}
            </Button>
          )}
          <Link
            className="rounded-xl bg-surface-high px-2 py-1 text-detail font-semibold hover:bg-surface-highest"
            to={articleEditorPath(article.id)}
            aria-label={t('editTitle', { title: article.title })}
          >
            {t('editArticle')}
          </Link>
        </div>
      </div>
    </li>
  )
}

export default function DashboardArticles({
  author,
  counts,
  recent,
  status,
  setStatus,
  preview,
  openPreview,
  closePreview,
  emptyMessage,
}) {
  const { t } = useTranslation('dashboard')

  return (
    <DashboardSection title={t('myArticles')} to="/my-articles" linkLabel={t('viewAllArticles')}>
      <ArticleStatusTabs counts={counts} status={status} onChange={setStatus} />
      {recent.length ? (
        <div>
          <div
            aria-hidden="true"
            className="flex justify-between rounded-lg bg-surface-low px-3 py-2 text-caps font-bold tracking-wide uppercase"
          >
            <span>{t('articleTitle')}</span>
            <span>{t('statusActions')}</span>
          </div>
          <ul aria-label={t('recentArticles')} className="divide-y divide-surface-mid">
            {recent.map((article) => (
              <DashboardArticleRow key={article.id} article={article} onView={openPreview} />
            ))}
          </ul>
        </div>
      ) : (
        <p className="rounded-lg bg-surface-low px-3 py-8 text-center text-muted">
          {t(emptyMessage, { ns: 'articles' })}
        </p>
      )}
      <ArticlePreview article={preview} author={author} onClose={closePreview} />
    </DashboardSection>
  )
}
