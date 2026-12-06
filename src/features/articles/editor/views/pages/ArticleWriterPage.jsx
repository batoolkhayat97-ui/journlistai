import { demoWriterServices } from '../../services/mockWriterService.js'
import { useTranslation } from 'react-i18next'
import LanguageSwitcher from '../../../../../components/ui/LanguageSwitcher.jsx'
import { Link } from 'react-router-dom'
import EditorWorkspaceLayout from '../../../../../components/layout/EditorWorkspaceLayout.jsx'
import { Button } from '../../../../../components/ui/Button.jsx'
import Dialog from '../../../../../components/ui/Dialog.jsx'
import PublishArticleDialog from '../../../views/components/PublishArticleDialog.jsx'
import AIAssistantPanel from '../components/AIAssistantPanel.jsx'
import ArticleEditor from '../components/ArticleEditor.jsx'
import ArticleExportDialog from '../components/ArticleExportDialog.jsx'
import CitationPanel from '../components/CitationPanel.jsx'
import EditorHeader from '../components/EditorHeader.jsx'
import EditorSourcesPanel from '../components/EditorSourcesPanel.jsx'
import TranscriptPanel from '../components/TranscriptPanel.jsx'
import SubjectivityLegend from '../components/SubjectivityLegend.jsx'
import ReferenceForm from '../components/ReferenceForm.jsx'
import { upsertReference } from '../../models/referenceModel.js'
import { useWriter, useWriterRoute } from '../../controllers/useWriter.js'

function ConfirmEditAction({ title, message, action, onClose, onConfirm }) {
  const { t } = useTranslation('articles')
  return (
    <Dialog titleId="editor-confirm-title" onClose={onClose}>
      <div className="space-y-3 p-5">
        <h2 id="editor-confirm-title" className="text-lg font-bold">
          {title}
        </h2>
        <p>{message}</p>
        <div className="flex flex-wrap justify-end gap-2">
          <Button autoFocus onClick={onClose}>
            {t('Cancel')}
          </Button>
          <Button variant="danger" onClick={onConfirm}>
            {action}
          </Button>
        </div>
      </div>
    </Dialog>
  )
}

function ActiveWriter({ article, services }) {
  const { t, i18n } = useTranslation('articles')
  const {
    id,
    editor,
    draft,
    words,
    change,
    dirty,
    blocker,
    sources,
    counts,
    notice,
    highlighting,
    setHighlighting,
    dialog,
    setDialog,
    status,
    save,
    openPublish,
    insertCitation,
    removeReference,
    closeDialog,
  } = useWriter(article)

  return (
    <EditorWorkspaceLayout
      header={
        <EditorHeader
          title={draft.title}
          status={status}
          dirty={dirty}
          words={words}
          referenceCount={draft.references.length.toLocaleString(i18n.language)}
          notice={notice}
          onSave={() => save()}
          onPublish={openPublish}
          onExport={() => setDialog({ kind: 'export' })}
          onSources={() => setDialog({ kind: 'sources' })}
          highlighting={highlighting}
          onToggleHighlight={() => setHighlighting((value) => !value)}
          onAnalysis={(title) => setDialog({ kind: 'analysis', title })}
        />
      }
      transcript={<TranscriptPanel editor={editor} articleId={id} generateDraft={services.generateDraft} />}
      assistant={
        <AIAssistantPanel
          requestSuggestion={services.requestSuggestion}
          editor={editor}
          articleId={id}
          draft={draft}
          sources={sources}
          onHeadline={(title) => change('title', title)}
        />
      }
    >
      <ArticleEditor
        editor={editor}
        draft={draft}
        change={change}
        onHeadlineAnalysis={() => setDialog({ kind: 'analysis', title: 'Headline Attractiveness' })}
        legend={highlighting && <SubjectivityLegend editor={editor} articleId={id} />}
      >
        <details className="rounded-xl bg-panel p-3 shadow-card">
          <summary className="cursor-pointer px-2 py-1 text-detail font-semibold">
            {t('References and Citations')} ({draft.references.length.toLocaleString(i18n.language)})
          </summary>
          <CitationPanel
            references={draft.references}
            sources={sources}
            onAdd={() => setDialog({ kind: 'reference' })}
            onEdit={(reference) => setDialog({ kind: 'reference', reference })}
            onRemove={(reference) => setDialog({ kind: 'remove', reference })}
            onInsert={insertCitation}
          />
        </details>
      </ArticleEditor>
      {dialog?.kind === 'sources' && (
        <Dialog drawer lockScroll titleId="editor-sources-title" onClose={closeDialog}>
          <div className="flex justify-end p-3 pb-0">
            <Button autoFocus onClick={closeDialog}>
              {t('Close Sources')}
            </Button>
          </div>
          <EditorSourcesPanel
            sources={sources}
            counts={counts}
            onUse={(source) => setDialog({ kind: 'reference', source })}
          />
        </Dialog>
      )}
      {dialog?.kind === 'analysis' && (
        <Dialog titleId="article-analysis-title" onClose={closeDialog}>
          <div className="space-y-3 p-5">
            <h2 id="article-analysis-title" className="text-lg font-bold">
              {t(dialog.title)}
            </h2>
            <p>{t('Article analysis requires a backend connection.')}</p>
            <Button autoFocus onClick={closeDialog}>
              {t('Close')}
            </Button>
          </div>
        </Dialog>
      )}
      {dialog?.kind === 'reference' && (
        <ReferenceForm
          sources={sources}
          reference={dialog.reference}
          source={dialog.source}
          onSave={(values) => {
            change('references', upsertReference(draft.references, values, dialog.reference))
            closeDialog()
          }}
          onClose={closeDialog}
        />
      )}
      {dialog?.kind === 'remove' && (
        <ConfirmEditAction
          title={t('Remove reference?')}
          message={t('Remove “{{title}}” and its citation markers from this article?', {
            title: dialog.reference.title,
          })}
          action={t('Remove Reference')}
          onClose={closeDialog}
          onConfirm={() => removeReference(dialog.reference)}
        />
      )}
      {dialog?.kind === 'publish' && (
        <PublishArticleDialog article={{ ...draft, id }} onConfirm={() => save(true)} onClose={closeDialog} />
      )}
      {dialog?.kind === 'export' && <ArticleExportDialog article={draft} onClose={closeDialog} />}
      {blocker.state === 'blocked' && (
        <ConfirmEditAction
          title={t('Leave with unsaved changes?')}
          message={t('Any edits since your last save will be lost.')}
          action={t('Discard and Leave')}
          onClose={blocker.reset}
          onConfirm={blocker.proceed}
        />
      )}
    </EditorWorkspaceLayout>
  )
}

export default function ArticleWriterPage({ services = demoWriterServices }) {
  const { t } = useTranslation('articles')
  const { article, isMissing, editorKey } = useWriterRoute()

  if (isMissing) {
    return (
      <main className="mx-auto max-w-xl space-y-3 p-6">
        <LanguageSwitcher />
        <h1 className="text-2xl font-bold">{t('Article not found')}</h1>
        <p className="text-muted">{t('This article is unavailable in the current session.')}</p>
        <Link to="/my-articles" className="font-semibold text-primary hover:underline">
          {t('Back to My Articles')}
        </Link>
      </main>
    )
  }
  return <ActiveWriter key={editorKey} article={article} services={services} />
}
