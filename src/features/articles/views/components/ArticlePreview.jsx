import { useTranslation } from 'react-i18next'
import Dialog from '../../../../components/ui/Dialog.jsx'
import { Button } from '../../../../components/ui/Button.jsx'
import ArticlePreviewContent from './ArticlePreviewContent.jsx'
import { articleCategories } from '../../models/articleCategories.js'

export default function ArticlePreview({ article, author, onClose }) {
  const { t } = useTranslation('articles')
  if (!article) return null
  return (
    <Dialog titleId="published-preview-title" onClose={onClose}>
      <div className="p-6 wrap-anywhere sm:p-8">
        <p className="mb-2 font-mono text-code text-primary uppercase">{t('Demo article')}</p>
        <h2 dir="auto" id="published-preview-title" className="text-2xl font-bold">
          {article.title}
        </h2>
        <p className="mt-2 text-detail font-semibold text-secondary">
          {author} · {t(articleCategories[article.category]?.label ?? 'Uncategorized')}
        </p>
        <p dir="auto" className="mt-3 mb-6 text-muted">
          {article.summary}
        </p>
        <ArticlePreviewContent body={article.body} references={article.references} />
        <form method="dialog">
          <Button type="submit">{t('Close')}</Button>
        </form>
      </div>
    </Dialog>
  )
}
