import { useTranslation } from 'react-i18next'
import Dialog from '../../../../components/ui/Dialog.jsx'
import { Button } from '../../../../components/ui/Button.jsx'

export default function PublishArticleDialog({ article, onClose, onConfirm }) {
  const { t } = useTranslation('articles')
  return (
    <Dialog titleId="publish-article-title" onClose={onClose}>
      <div className="p-6">
        <h2 id="publish-article-title" className="text-xl font-bold">
          {t('Publish Article')}
        </h2>
        <p className="mt-2 text-muted">
          {t('Publish')}{' '}
          <strong>
            <bdi>{article.title}</bdi>
          </strong>{' '}
          {t(
            'in this demo? Simulated publishing updates this workspace and Journalist Profile for the current session only.',
          )}
        </p>
        <form method="dialog" className="mt-5 flex flex-wrap justify-end gap-2">
          <Button type="submit" autoFocus>
            {t('Cancel')}
          </Button>
          <Button variant="primary" onClick={() => onConfirm(article.id)}>
            {t('Simulate Publishing')}
          </Button>
        </form>
      </div>
    </Dialog>
  )
}
