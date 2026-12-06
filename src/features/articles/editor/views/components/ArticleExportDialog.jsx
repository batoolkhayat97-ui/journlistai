import { useTranslation } from 'react-i18next'
import Dialog from '../../../../../components/ui/Dialog.jsx'
import { Button } from '../../../../../components/ui/Button.jsx'
import { useArticleExport } from '../../controllers/useArticleExport.js'

export default function ArticleExportDialog({ article, onClose }) {
  const { t } = useTranslation('articles')
  const { download, hasError } = useArticleExport(article, t('References'))
  return (
    <Dialog titleId="article-export-title" onClose={onClose}>
      <div className="space-y-3 p-5">
        <h2 id="article-export-title" className="text-xl font-bold">
          {t('Export Article')}
        </h2>
        <p className="text-muted">{t('Download a local copy of the article and its references.')}</p>
        {hasError && (
          <p role="alert" className="text-error">
            {t('Could not download the article.')}
          </p>
        )}
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => download('txt')}>{t('Plain Text')}</Button>
          <Button onClick={() => download('md')}>{t('Markdown')}</Button>
          <Button onClick={onClose}>{t('Close')}</Button>
        </div>
      </div>
    </Dialog>
  )
}
