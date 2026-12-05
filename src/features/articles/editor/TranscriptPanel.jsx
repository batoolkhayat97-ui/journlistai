import { useEffect, useRef, useState } from 'react'
import { Button } from '../../../components/ui/Button.jsx'
import { countWords, textDocument } from './writerModel.js'
import { requestDemoSuggestion } from './mockWriterService.js'

export default function TranscriptPanel({ editor, articleId }) {
  const [transcript, setTranscript] = useState('')
  const [preview, setPreview] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const request = useRef(null)

  useEffect(() => () => request.current?.abort(), [])

  function change(value) {
    request.current?.abort()
    request.current = null
    setTranscript(value)
    setPreview('')
    setError('')
    setLoading(false)
  }

  async function generate(event) {
    event.preventDefault()
    if (!transcript.trim() || request.current) return
    const controller = new AbortController()
    request.current = controller
    setLoading(true)
    setPreview('')
    setError('')
    try {
      const result = await requestDemoSuggestion({ mode: 'transcript', transcript, articleId }, { signal: controller.signal })
      if (!controller.signal.aborted) setPreview(result)
    } catch (failure) {
      if (!controller.signal.aborted) setError(failure.message)
    } finally {
      if (request.current === controller) {
        request.current = null
        setLoading(false)
      }
    }
  }

  function apply() {
    if (!editor || !preview) return
    const blocks = textDocument(preview).content
    const applied = editor.isEmpty
      ? editor.commands.setContent({ type: 'doc', content: blocks })
      : editor.commands.insertContentAt(editor.state.doc.content.size, blocks)
    if (applied) setPreview('')
    else setError('The demo draft could not be inserted.')
  }

  return (
    <section aria-labelledby="transcript-title" className="flex min-h-0 flex-col gap-3 rounded-xl bg-panel p-4 shadow-card lg:max-h-[calc(100dvh-var(--article-header-height)-2rem)] lg:overflow-y-auto">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="transcript-title" className="text-lg font-bold">Transcript</h2>
        <Button disabled={!transcript} onClick={() => change('')} className="px-2! py-1!">Clear</Button>
      </div>
      <form onSubmit={generate} className="grid gap-3">
        <textarea aria-labelledby="transcript-title" dir="auto" value={transcript} onChange={(event) => change(event.target.value)}
          placeholder="Paste interview transcripts, notes, or raw text…" className="min-h-48 w-full resize-y rounded-lg bg-surface-low p-3 text-detail lg:min-h-72" />
        <p role="status" className="font-mono text-code text-muted">{countWords(textDocument(transcript))} words</p>
        <Button type="submit" variant="primary" disabled={!transcript.trim() || loading}>{loading ? 'Generating demo…' : 'Generate Article'}</Button>
      </form>
      {error && <p role="alert" className="text-detail text-error">{error}</p>}
      {preview && <div className="space-y-2 rounded-lg bg-lavender/45 p-3 text-detail">
        <p className="font-semibold">Demo draft preview</p>
        <p dir="auto" className="max-h-48 overflow-auto whitespace-pre-wrap wrap-anywhere">{preview}</p>
        <p className="text-muted">Applying adds this draft to the end of the article.</p>
        <div className="flex flex-wrap gap-2">
          <Button variant="primary" disabled={!editor} onClick={apply}>Add Demo to Article</Button>
          <Button onClick={() => setPreview('')}>Dismiss Preview</Button>
        </div>
      </div>}
    </section>
  )
}

