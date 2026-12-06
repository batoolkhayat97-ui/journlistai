import { useTranslation } from 'react-i18next'
import { useCallback, useRef, useState } from 'react'
import { useBeforeUnload, useBlocker } from 'react-router-dom'
import { useEditor } from '@tiptap/react'
import { StarterKit } from '@tiptap/starter-kit'
import { Subjectivity } from '../integrations/subjectivityExtension.js'
import { Citation } from '../integrations/citationExtension.js'
import { articleBodyPlaceholder, articleDraft, draftsDiffer } from '../models/writerModel.js'

export function useArticleEditor(article, articleId) {
  const { t } = useTranslation('articles')
  const [draft, setDraft] = useState(() => articleDraft(article))
  const [baseline, setBaseline] = useState(draft)
  const saved = useRef(draft)
  const current = useRef(draft)
  const editor = useEditor({
    content: draft.body,
    extensions: [
      Subjectivity.configure({ articleId }),
      StarterKit.configure({
        heading: { levels: [2, 3] },
        code: false,
        codeBlock: false,
        horizontalRule: false,
        link: false,
        orderedList: false,
        strike: false,
      }),
      // Tiptap invokes the reference lookup from its transaction plugin.
      // eslint-disable-next-line react-hooks/refs
      Citation.configure({
        getReference: (id) => current.current.references.find((reference) => reference.id === id),
      }),
    ],
    editorProps: {
      attributes: {
        class: 'article-prose',
        role: 'textbox',
        'aria-multiline': 'true',
        'aria-placeholder': t(articleBodyPlaceholder),
        'aria-labelledby': 'article-body-label',
        dir: 'auto',
      },
    },
    onUpdate: ({ editor }) => change('body', editor.getJSON()),
  })

  function change(field, value) {
    const next = { ...current.current, [field]: value }
    current.current = next
    setDraft(next)
  }

  const dirty = draftsDiffer(draft, baseline)
  const isDirty = useCallback(() => draftsDiffer(current.current, saved.current), [])
  const isBlocked = useCallback(
    ({ currentLocation, nextLocation }) => currentLocation.pathname !== nextLocation.pathname && isDirty(),
    [isDirty],
  )
  const blocker = useBlocker(isBlocked)
  useBeforeUnload(
    useCallback(
      (event) => {
        if (!isDirty()) return
        event.preventDefault()
        event.returnValue = ''
      },
      [isDirty],
    ),
  )

  function markSaved(next) {
    saved.current = next
    current.current = next
    setBaseline(next)
    setDraft(next)
  }

  return { editor, draft, change, markSaved, dirty, blocker }
}
