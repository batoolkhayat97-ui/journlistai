import { useTranslation } from 'react-i18next'
import { Button } from '../../../../../components/ui/Button.jsx'
import { countWords, textDocument } from '../../models/writerModel.js'
import { useTranscript } from '../../controllers/useTranscript.js'

export default function TranscriptPanel({ editor, articleId, generateDraft }) {
  const { t } = useTranslation('articles')
  const { transcript, preview, setPreview, error, loading, change, generate, apply } = useTranscript(
    editor,
    articleId,
    generateDraft,
  )

  return (
    <section
      aria-labelledby="transcript-title"
      className="flex min-h-0 flex-col gap-3 rounded-xl bg-panel p-4 shadow-card lg:max-h-[calc(100dvh-var(--article-header-height)-2rem)] lg:overflow-y-auto"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="transcript-title" className="text-lg font-bold">
          {t('Transcript')}
        </h2>
        <Button disabled={!transcript} onClick={() => change('')} className="px-2! py-1!">
          {t('Clear')}
        </Button>
      </div>
      <form onSubmit={generate} className="grid gap-3">
        <textarea
          aria-labelledby="transcript-title"
          dir="auto"
          value={transcript}
          onChange={(event) => change(event.target.value)}
          placeholder={t('Paste interview transcripts, notes, or raw text…')}
          className="min-h-48 w-full resize-y rounded-lg bg-surface-low p-3 text-detail lg:min-h-72"
        />
        <p role="status" className="font-mono text-code text-muted">
          {t('wordCount', { count: countWords(textDocument(transcript)) })}
        </p>
        <Button type="submit" variant="primary" disabled={!transcript.trim() || loading}>
          {loading ? t('Generating demo…') : t('Generate Article')}
        </Button>
      </form>
      {error && (
        <p role="alert" className="text-detail text-error">
          {t(error, { defaultValue: t('demoTranscriptFailure') })}
        </p>
      )}
      {preview && (
        <div className="space-y-2 rounded-lg bg-lavender/45 p-3 text-detail">
          <p className="font-semibold">{t('Demo draft preview')}</p>
          <p dir="auto" className="max-h-48 overflow-auto whitespace-pre-wrap wrap-anywhere">
            {preview}
          </p>
          <p className="text-muted">{t('Applying adds this draft to the end of the article.')}</p>
          <div className="flex flex-wrap gap-2">
            <Button variant="primary" disabled={!editor} onClick={apply}>
              {t('Add Demo to Article')}
            </Button>
            <Button onClick={() => setPreview('')}>{t('Dismiss Preview')}</Button>
          </div>
        </div>
      )}
    </section>
  )
}
