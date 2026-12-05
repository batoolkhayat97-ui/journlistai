import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import EditorWorkspaceLayout from '../../../components/layout/EditorWorkspaceLayout.jsx'
import { Button } from '../../../components/ui/Button.jsx'
import Dialog from '../../../components/ui/Dialog.jsx'
import { selectSourceCounts, selectSourceRecords } from '../../sources/sourceSelectors.js'
import { selectArticleById } from '../articleSelectors.js'
import { articleSaved, mockArticlePublished } from '../articlesSlice.js'
import PublishArticleDialog from '../PublishArticleDialog.jsx'
import AIAssistantPanel from './AIAssistantPanel.jsx'
import ArticleEditor from './ArticleEditor.jsx'
import ArticleExportDialog from './ArticleExportDialog.jsx'
import CitationPanel from './CitationPanel.jsx'
import EditorHeader from './EditorHeader.jsx'
import EditorSourcesPanel from './EditorSourcesPanel.jsx'
import TranscriptPanel from './TranscriptPanel.jsx'
import SubjectivityLegend from './SubjectivityLegend.jsx'
import ReferenceForm from './ReferenceForm.jsx'
import { removeReferenceMarkers } from './citation.js'
import { upsertReference } from './referenceModel.js'
import { useArticleEditor } from './useArticleEditor.js'
import { articleEditorPath, countWords, validateArticle } from './writerModel.js'

function ConfirmEditAction({ title, message, action, onClose, onConfirm }) {
  return (
    <Dialog titleId="editor-confirm-title" onClose={onClose}>
      <div className="space-y-3 p-5">
        <h2 id="editor-confirm-title" className="text-lg font-bold">{title}</h2>
        <p>{message}</p>
        <div className="flex flex-wrap justify-end gap-2">
          <Button autoFocus onClick={onClose}>Cancel</Button>
          <Button variant="danger" onClick={onConfirm}>{action}</Button>
        </div>
      </div>
    </Dialog>
  )
}

function ActiveWriter({ article }) {
  const [id] = useState(() => article?.id ?? crypto.randomUUID())
  const { editor, draft, change, markSaved, dirty, blocker } = useArticleEditor(article, id)
  const sources = useSelector(selectSourceRecords)
  const counts = useSelector(selectSourceCounts)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const [notice, setNotice] = useState(() => location.state?.editorNotice ?? null)
  const [highlighting, setHighlighting] = useState(false)
  const [dialog, setDialog] = useState(null)
  const status = article?.status ?? 'draft'

  function showError(message) {
    setNotice({ message, error: true })
  }

  function save(publish = false) {
    if (publish && status === 'published') return
    const error = validateArticle(draft, publish, article)
    if (error) {
      setDialog(null)
      showError(error)
      return
    }
    const next = { ...draft, title: draft.title.trim() }
    const success = { message: publish ? 'Published in this session.' : 'Article saved for this session.' }
    try {
      dispatch(articleSaved(id, next))
      if (publish) dispatch(mockArticlePublished(id))
      markSaved(next)
      setNotice(success)
      setDialog(null)
      if (!article) navigate(articleEditorPath(id), { replace: true, state: { editorNotice: success, createdInWriter: true } })
    } catch {
      setDialog(null)
      showError('The article could not be saved. Your changes are still in the editor.')
    }
  }

  function openPublish() {
    const error = validateArticle(draft, true)
    if (error) showError(error)
    else setDialog({ kind: 'publish' })
  }

  function insertCitation(reference) {
    if (!editor) return
    const position = editor.state.selection.to
    const inserted = editor.chain()
      .insertContentAt(position, { type: 'citation', attrs: { referenceId: reference.id, number: reference.number } })
      .focus().run()
    if (!inserted) showError('Place the cursor in the article body to insert a citation.')
  }

  function removeReference(reference) {
    change('references', draft.references.filter(({ id }) => id !== reference.id))
    if (editor) removeReferenceMarkers(editor, reference.id)
    setDialog(null)
  }

  const closeDialog = () => setDialog(null)

  return (
    <EditorWorkspaceLayout
      header={<EditorHeader title={draft.title} status={status} dirty={dirty} words={countWords(draft.body)}
        referenceCount={draft.references.length} notice={notice} onSave={() => save()} onPublish={openPublish}
        onExport={() => setDialog({ kind: 'export' })} onSources={() => setDialog({ kind: 'sources' })}
        highlighting={highlighting} onToggleHighlight={() => setHighlighting((value) => !value)}
        onAnalysis={(title) => setDialog({ kind: 'analysis', title })} />}
      transcript={<TranscriptPanel editor={editor} articleId={id} />}
      assistant={<AIAssistantPanel editor={editor} articleId={id} draft={draft} sources={sources} onHeadline={(title) => change('title', title)} />}>
      <ArticleEditor editor={editor} draft={draft} change={change}
        onHeadlineAnalysis={() => setDialog({ kind: 'analysis', title: 'Headline Attractiveness' })}
        legend={highlighting && <SubjectivityLegend editor={editor} articleId={id} />}>
        <details className="rounded-xl bg-panel p-3 shadow-card">
          <summary className="cursor-pointer px-2 py-1 text-detail font-semibold">References and Citations ({draft.references.length})</summary>
          <CitationPanel references={draft.references} sources={sources}
          onAdd={() => setDialog({ kind: 'reference' })}
          onEdit={(reference) => setDialog({ kind: 'reference', reference })}
          onRemove={(reference) => setDialog({ kind: 'remove', reference })}
          onInsert={insertCitation} />
        </details>
      </ArticleEditor>
      {dialog?.kind === 'sources' && <Dialog drawer lockScroll titleId="editor-sources-title" onClose={closeDialog}>
        <div className="flex justify-end p-3 pb-0">
          <Button autoFocus onClick={closeDialog}>Close Sources</Button>
        </div>
        <EditorSourcesPanel sources={sources} counts={counts} onUse={(source) => setDialog({ kind: 'reference', source })} />
      </Dialog>}
      {dialog?.kind === 'analysis' && <Dialog titleId="article-analysis-title" onClose={closeDialog}>
        <div className="space-y-3 p-5">
          <h2 id="article-analysis-title" className="text-lg font-bold">{dialog.title}</h2>
          <p>Article analysis requires a backend connection.</p>
          <Button autoFocus onClick={closeDialog}>Close</Button>
        </div>
      </Dialog>}
      {dialog?.kind === 'reference' && <ReferenceForm sources={sources} reference={dialog.reference} source={dialog.source}
        onSave={(values) => {
          change('references', upsertReference(draft.references, values, dialog.reference))
          closeDialog()
        }} onClose={closeDialog} />}
      {dialog?.kind === 'remove' && <ConfirmEditAction title="Remove reference?"
        message={'Remove “' + dialog.reference.title + '” and its citation markers from this article?'}
        action="Remove Reference" onClose={closeDialog} onConfirm={() => removeReference(dialog.reference)} />}
      {dialog?.kind === 'publish' && <PublishArticleDialog article={{ ...draft, id }} onConfirm={() => save(true)} onClose={closeDialog} />}
      {dialog?.kind === 'export' && <ArticleExportDialog article={draft} onClose={closeDialog} />}
      {blocker.state === 'blocked' && <ConfirmEditAction title="Leave with unsaved changes?"
        message="Any edits since your last save will be lost." action="Discard and Leave" onClose={blocker.reset} onConfirm={blocker.proceed} />}
    </EditorWorkspaceLayout>
  )
}

export default function ArticleWriterPage() {
  const { articleId } = useParams()
  const { state: locationState } = useLocation()
  const article = useSelector((state) => selectArticleById(state, articleId))

  if (articleId && !article) {
    return (
      <main className="mx-auto max-w-xl space-y-3 p-6">
        <h1 className="text-2xl font-bold">Article not found</h1>
        <p className="text-muted">This article is unavailable in the current session.</p>
        <Link to="/my-articles" className="font-semibold text-primary hover:underline">Back to My Articles</Link>
      </main>
    )
  }
  return <ActiveWriter key={locationState?.createdInWriter ? 'new' : articleId ?? 'new'} article={article} />
}

