import { useTranslation } from 'react-i18next'
import ArticleDetailsLink from './ArticleDetailsLink.jsx'
import { Link } from 'react-router-dom'
import { articleDraft, validateArticle } from '../../editor/models/writerModel.js'
import { articleEditorPath } from '../../../../routes/writerPaths.js'
import { Button } from '../../../../components/ui/Button.jsx'
import { Icon } from '../../../../components/ui/Icon.jsx'

export default function ArticleRowActions({ article, onView, onPublish, onExport }) {
  const { t } = useTranslation('articles')
  return (
    <details className="group min-w-0 text-start">
      <summary className="flex w-fit cursor-pointer list-none items-center gap-1 rounded-lg bg-surface-low px-2.5 py-1.5 text-detail font-semibold text-muted hover:bg-surface-high [&::-webkit-details-marker]:hidden">
        {t('Actions')}{' '}
        <span className="sr-only">
          {t('for')} {article.title}
        </span>
        <Icon className="text-base group-open:rotate-180">expand_more</Icon>
      </summary>
      <div className="mt-2 flex flex-wrap items-start gap-1 xl:flex-col">
        {article.status === 'published' ? (
          <ArticleDetailsLink
            articleId={article.id}
            className="rounded-xl bg-surface-high px-2 py-1 font-semibold hover:bg-surface-highest"
          >
            {t('View Article')}
          </ArticleDetailsLink>
        ) : (
          <Button className="px-2! py-1!" onClick={() => onView(article)}>
            {t('View Article')}
          </Button>
        )}
        {article.status === 'draft' &&
          (validateArticle(articleDraft(article), true) ? (
            <Link
              className="rounded-xl bg-primary px-2 py-1 font-semibold text-white"
              to={articleEditorPath(article.id)}
            >
              {t('Complete Draft to Publish')}
            </Link>
          ) : (
            <Button className="px-2! py-1!" variant="primary" onClick={() => onPublish(article)}>
              {t('Publish Article')}
            </Button>
          ))}
        <Link
          className="rounded-xl bg-surface-high px-2 py-1 font-semibold hover:bg-surface-highest"
          to={articleEditorPath(article.id)}
        >
          {t('Edit Article')}
        </Link>
        <Button className="px-2! py-1!" onClick={() => onExport(article)}>
          {t('Export Article')}
        </Button>
      </div>
    </details>
  )
}
