import { useEffect, useMemo } from 'react'
import { useEditorState } from '@tiptap/react'
import { classifications, createDemoAnalysis, showSubjectivity, subjectivityFixture, subjectivityRevision } from './subjectivity.js'

export default function SubjectivityLegend({ editor, articleId }) {
  const revision = useEditorState({ editor, selector: ({ editor }) => editor ? subjectivityRevision(editor) : null })
  const analysis = useMemo(() => editor && revision != null ? createDemoAnalysis(articleId, revision, editor.state.doc) : null, [articleId, editor, revision])

  useEffect(() => {
    if (!editor || !analysis) return
    showSubjectivity(editor, analysis)
    return () => {
      if (!editor.isDestroyed) showSubjectivity(editor, null)
    }
  }, [editor, analysis])

  return (
    <section aria-label="Subjectivity analysis" className="space-y-2 rounded-lg bg-panel p-3 text-label text-muted">
      <div className="flex flex-wrap items-center gap-2">
        {Object.values(classifications).map(({ label, style }) => <span key={label} className={style + ' rounded px-2 py-1 text-ink'}>{label}</span>)}
        <span role="status">{analysis?.sentences.length ? 'Demo highlights' : 'Not Analyzed'}</span>
      </div>
      <details>
        <summary className="cursor-pointer font-semibold">Demo highlight examples</summary>
        <ul className="mt-2 space-y-1">
          {Object.entries(subjectivityFixture).map(([key, sentence]) => <li key={key}>{classifications[key].label} · {sentence}</li>)}
        </ul>
        <p className="mt-1">Paste an example as its own paragraph to preview the highlight.</p>
      </details>
    </section>
  )
}

