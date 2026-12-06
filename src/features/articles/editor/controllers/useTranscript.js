import { useEffect, useRef, useState } from 'react'
import { textDocument } from '../models/writerModel.js'

/**
 * Draft generation returns plain text and rejects on failure.
 * @param {(input: {transcript: string, articleId: string}, options: {signal: AbortSignal}) => Promise<string>} generateDraft
 */
export function useTranscript(editor, articleId, generateDraft) {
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
      const result = await generateDraft({ transcript, articleId }, { signal: controller.signal })
      if (!controller.signal.aborted) setPreview(result)
    } catch (failure) {
      if (!controller.signal.aborted)
        setError(failure instanceof Error ? failure.message : 'demoTranscriptFailure')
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

  return { transcript, preview, setPreview, error, loading, change, generate, apply }
}
