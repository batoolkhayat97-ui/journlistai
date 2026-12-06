import { useTranslation } from 'react-i18next'
import LanguageSwitcher from '../../../../../components/ui/LanguageSwitcher.jsx'
import { Link } from 'react-router-dom'
import { Button } from '../../../../../components/ui/Button.jsx'
import { Icon } from '../../../../../components/ui/Icon.jsx'
import ArticleStatusBadge from '../../../views/components/ArticleStatusBadge.jsx'

export default function EditorHeader({
  status,
  title,
  dirty,
  words,
  referenceCount,
  notice,
  onSave,
  onExport,
  onPublish,
  onSources,
  highlighting,
  onToggleHighlight,
  onAnalysis,
}) {
  const { t } = useTranslation('articles')
  return (
    <header className="bg-panel/95 shadow-shell lg:backdrop-blur">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3">
        <div className="flex items-center gap-2 font-bold">
          <span className="rounded-lg bg-inverse-surface px-2 py-1 text-white">
            <Icon>edit_note</Icon>
          </span>{' '}
          Journalist AI
        </div>
        <LanguageSwitcher />
        <Link to="/my-articles" className="text-detail font-semibold text-primary hover:underline">
          {t('Back to My Articles')}
        </Link>
        <div className="flex min-w-28 flex-1 items-center gap-2">
          <span className="hidden truncate font-semibold sm:block" dir="auto">
            {title || t('Untitled article')}
          </span>
          <ArticleStatusBadge status={status} />
        </div>
        <div className="flex flex-wrap gap-2">
          <Button className="px-3! py-1.5!" onClick={onSave}>
            {status === 'published' ? t('Save Changes') : t('Save Draft')}
          </Button>
          <Button className="px-3! py-1.5!" onClick={onExport}>
            {t('Export Article')}
          </Button>
          <Button
            variant="inverse"
            className="px-3! py-1.5! text-detail!"
            onClick={onPublish}
            disabled={status === 'published'}
          >
            {t('Publish')}
          </Button>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2 border-t border-surface-mid bg-panel px-4 py-2">
        <Button className="px-2! py-1!" onClick={onSources}>
          {t('Trusted & Banned Sources')}
        </Button>
        <Button
          className="px-2! py-1! aria-pressed:bg-lavender aria-pressed:text-violet-ink"
          aria-pressed={highlighting}
          onClick={onToggleHighlight}
        >
          {t('Highlight Subjectivity')}
        </Button>
        <Button className="px-2! py-1!" onClick={() => onAnalysis('Fact Check')}>
          {t('Fact Check')}
        </Button>
        <Button className="px-2! py-1!" onClick={() => onAnalysis('Plagiarism')}>
          {t('Plagiarism')}
        </Button>
        <Button className="px-2! py-1!" onClick={() => onAnalysis('Neutral and respectful tone')}>
          {t('Neutral and respectful tone')}
        </Button>
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-1 bg-surface-low px-4 py-2 font-mono text-code text-muted">
        <span>{t('wordCount', { count: words })}</span>
        <span>{t('referenceCount', { count: referenceCount })}</span>
        <span>{dirty ? t('Unsaved changes') : t('Current session only')}</span>
        <span>{t('Changes are lost on reload.')}</span>
        {notice && (
          <span
            role={notice.error ? 'alert' : 'status'}
            className={notice.error ? 'text-error' : 'text-secondary'}
          >
            {t(notice.message)}
          </span>
        )}
      </div>
    </header>
  )
}
