import { useEffect, useRef, useState } from 'react'
import { useEditorState } from '@tiptap/react'
import { Button } from '../../../components/ui/Button.jsx'
import { Icon } from '../../../components/ui/Icon.jsx'
import ChatMessage from './ChatMessage.jsx'
import { requestDemoSuggestion } from './mockWriterService.js'
import { applySuggestion, captureSelection } from './suggestionSelection.js'
import { eligibleTrustedSources, isBannedDomain, referenceAddress } from './referenceModel.js'

const quickPrompts = [
  ['Make lead punchier', 'rewrite'],
  ['Reduce opinion', 'neutral'],
  ['Rewrite for clarity', 'rewrite'],
  ['Improve headline', 'headline'],
]

export default function AIAssistantPanel({ editor, articleId, draft, sources, onHeadline }) {
  const [prompt, setPrompt] = useState('')
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)
  const [feedback, setFeedback] = useState(null)
  const pending = useRef(null)
  const selectedText = useEditorState({ editor, selector: ({ editor }) => editor ? captureSelection(editor).text : '' })

  useEffect(() => () => {
    pending.current?.abort()
    pending.current = null
  }, [])

  async function send(text, mode, regenerateId) {
    if (!editor || pending.current || !text.trim()) return
    const signalOwner = new AbortController()
    pending.current = signalOwner
    const selection = captureSelection(editor)
    const request = {
      articleId, title: draft.title, content: editor.getJSON(), selectedText: selection.text, prompt: text, mode,
      sourcePolicy: { trusted: eligibleTrustedSources(sources), banned: sources.filter(({ policy }) => policy === 'banned') },
      references: draft.references.filter(({ url }) => {
        const address = referenceAddress(url)
        return address && !isBannedDomain(sources, address.domain)
      }),
    }

    setFeedback(null)
    setLoading(true)
    if (!regenerateId) setMessages((items) => [...items, { id: crypto.randomUUID(), role: 'user', text }])
    try {
      const suggestion = await requestDemoSuggestion(request, { signal: signalOwner.signal })
      if (pending.current !== signalOwner) return
      const message = { id: regenerateId ?? crypto.randomUUID(), role: 'assistant', text: suggestion, selection, originalTitle: draft.title, prompt: text, mode }
      setMessages((items) => regenerateId ? items.map((item) => item.id === regenerateId && !item.status ? message : item) : [...items, message])
    } catch (error) {
      if (pending.current === signalOwner) setFeedback({ text: error.message, error: true })
    } finally {
      if (pending.current === signalOwner) {
        pending.current = null
        setLoading(false)
      }
    }
  }

  function finish(id, status) {
    setFeedback(null)
    setMessages((items) => items.map((item) => item.id === id ? { ...item, selection: null, status } : item))
  }

  return (
    <section aria-labelledby="assistant-title" className="flex min-h-0 flex-col gap-3 rounded-xl bg-panel p-4 shadow-card lg:max-h-[calc(100dvh-var(--article-header-height)-2rem)] lg:overflow-y-auto">
      <h2 id="assistant-title" className="flex items-center gap-2 text-lg font-bold"><Icon className="text-primary">auto_awesome</Icon> AI Assistant</h2>
      <p className="text-detail text-muted">Local demo. Suggestions are editable examples.</p>
      {selectedText && <p className="rounded-lg bg-lavender/50 p-2 text-label">Selected text <span className="line-clamp-3 wrap-anywhere" dir="auto">{selectedText}</span></p>}
      <p className="rounded-lg bg-surface-low p-2 text-label text-muted">Analysis feedback · Not Analyzed</p>
      <ol aria-label="Conversation" aria-live="polite" className="max-h-112 space-y-2 overflow-auto">
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} loading={loading}
            onAccept={() => {
              const error = message.mode === 'headline'
                ? (draft.title !== message.originalTitle ? 'The headline changed. Regenerate the suggestion for the current headline.' : '')
                : applySuggestion(editor, message.selection, message.text)
              if (error) setFeedback({ text: error, error: true })
              else {
                if (message.mode === 'headline') onHeadline(message.text)
                finish(message.id, 'Suggestion applied.')
              }
            }}
            onCopy={async () => {
              try {
                await navigator.clipboard.writeText(message.text)
                setFeedback({ text: 'Suggestion copied.' })
              } catch {
                setFeedback({ text: 'Clipboard unavailable. Select the suggestion text to copy it.', error: true })
              }
            }}
            onDismiss={() => finish(message.id, 'Suggestion dismissed.')}
            onRegenerate={() => send(message.prompt, message.mode, message.id)} />
        ))}
      </ol>
      {!messages.length && <p className="rounded-lg bg-surface-low p-3 text-detail text-muted">Ask for a writing demo, or select a sentence to try a clarity rewrite.</p>}
      {loading && <p role="status" className="text-detail text-muted">Preparing demo suggestion…</p>}
      {feedback && <p role={feedback.error ? 'alert' : 'status'} className={feedback.error ? 'text-detail text-error' : 'text-detail text-primary'}>{feedback.text}</p>}
      <div className="flex flex-wrap gap-1">
        <Button className="px-2! py-1!" disabled={loading || !editor} onClick={() => send('Start a writing demo', 'write')}>AI writing</Button>
        {quickPrompts.map(([label, mode]) => (
          <Button key={label} className="px-2! py-1!" disabled={loading || !editor || (mode === 'headline' ? !draft.title.trim() : !selectedText)}
            onClick={() => send(label, mode)}>{label}</Button>
        ))}
      </div>
      <form className="space-y-2 rounded-xl bg-surface-low p-2" onSubmit={(event) => {
        event.preventDefault()
        if (!prompt.trim() || pending.current || !editor) return
        send(prompt.trim(), 'chat')
        setPrompt('')
      }}>
        <textarea aria-label="Message to AI Assistant" dir="auto" rows={3} value={prompt} onChange={(event) => setPrompt(event.target.value)} placeholder="Write a message…" className="w-full rounded-lg bg-panel p-2 text-detail" />
        <div className="flex justify-end"><Button type="submit" variant="primary" disabled={loading || !prompt.trim() || !editor}>Send <Icon>arrow_upward</Icon></Button></div>
      </form>
    </section>
  )
}

