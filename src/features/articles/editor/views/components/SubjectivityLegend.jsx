import { useTranslation } from 'react-i18next'
import { useEffect, useMemo } from 'react'
import { useEditorState } from '@tiptap/react'
import {
  createDemoAnalysis,
  showSubjectivity,
  subjectivityRevision,
} from '../../integrations/subjectivityExtension.js'
import { classifications, subjectivityFixture } from '../../models/subjectivity.js'

export default function SubjectivityLegend({ editor, articleId }) {
  const { t } = useTranslation('articles')
  const revision = useEditorState({
    editor,
    selector: ({ editor }) => (editor ? subjectivityRevision(editor) : null),
  })
  const analysis = useMemo(
    () => (editor && revision != null ? createDemoAnalysis(articleId, revision, editor.state.doc, t) : null),
    [articleId, editor, revision, t],
  )

  useEffect(() => {
    if (!editor || !analysis) return
    showSubjectivity(editor, analysis)
    return () => {
      if (!editor.isDestroyed) showSubjectivity(editor, null)
    }
  }, [editor, analysis])

  return (
    <section
      aria-label={t('Subjectivity analysis')}
      className="space-y-2 rounded-lg bg-panel p-3 text-label text-muted"
    >
      <div className="flex flex-wrap items-center gap-2">
        {Object.entries(classifications).map(([classification, { label }]) => (
          <span key={classification} className={`subjectivity-${classification} rounded px-2 py-1 text-ink`}>
            {t(label)}
          </span>
        ))}
        <span role="status">{analysis?.sentences.length ? t('Demo highlights') : t('Not Analyzed')}</span>
      </div>
      <details>
        <summary className="cursor-pointer font-semibold">{t('Demo highlight examples')}</summary>
        <ul className="mt-2 space-y-1">
          {Object.entries(subjectivityFixture).map(([key, sentence]) => (
            <li key={key}>
              {t(classifications[key].label)} · {t(sentence)}
            </li>
          ))}
        </ul>
        <p className="mt-1">{t('Paste an example as its own paragraph to preview the highlight.')}</p>
      </details>
    </section>
  )
}
