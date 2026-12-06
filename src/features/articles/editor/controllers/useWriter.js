import { useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { selectSourceCounts, selectSourceRecords } from '../../../sources/models/sourceSelectors.js'
import { articleSaved, mockArticlePublished } from '../../models/articlesSlice.js'
import { removeReferenceMarkers } from '../integrations/citationExtension.js'
import { useArticleEditor } from './useArticleEditor.js'
import { countWords, validateArticle } from '../models/writerModel.js'
import { selectArticleById } from '../../models/articleSelectors.js'
import { articleEditorPath } from '../../../../routes/writerPaths.js'

export function useWriterRoute() {
  const { articleId } = useParams()
  const { state } = useLocation()
  const article = useSelector((root) => selectArticleById(root, articleId))
  return {
    article,
    isMissing: Boolean(articleId && !article),
    editorKey: state?.createdInWriter ? 'new' : (articleId ?? 'new'),
  }
}

export function useWriter(article) {
  const [id] = useState(() => article?.id ?? crypto.randomUUID())
  const { editor, draft, change, markSaved, dirty, blocker } = useArticleEditor(article, id)
  const words = useMemo(() => countWords(draft.body), [draft.body])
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
      if (!article)
        navigate(articleEditorPath(id), { replace: true, state: { editorNotice: success, createdInWriter: true } })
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
    const inserted = editor
      .chain()
      .insertContentAt(position, {
        type: 'citation',
        attrs: { referenceId: reference.id, number: reference.number },
      })
      .focus()
      .run()
    if (!inserted) showError('Place the cursor in the article body to insert a citation.')
  }

  function removeReference(reference) {
    change(
      'references',
      draft.references.filter(({ id }) => id !== reference.id),
    )
    if (editor) removeReferenceMarkers(editor, reference.id)
    setDialog(null)
  }

  const closeDialog = () => setDialog(null)

  return {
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
  }
}
