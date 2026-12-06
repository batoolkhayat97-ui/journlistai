import { useTranslation } from 'react-i18next'
import { useEffect, useRef, useState } from 'react'
import { useEditorState } from '@tiptap/react'
import { applySuggestion, captureSelection } from './suggestionSelection.js'
import { eligibleTrustedSources, referenceAddress } from '../models/referenceModel.js'
import { isBannedDomain } from '../../../sources/models/sourceSelectors.js'

/**
 * The suggestion capability receives the article context and returns proposed text.
 * The editor applies it only after the controller checks the original selection.
 * @typedef {{articleId: string, title: string, content: object, selectedText: string, prompt: string, mode: string, writingExample: string, sourcePolicy: {trusted: object[], banned: object[]}, references: object[]}} SuggestionRequest
 * @typedef {(request: SuggestionRequest, options: {signal: AbortSignal}) => Promise<string>} RequestSuggestion
 */
export function useAssistant({ editor, articleId, draft, sources, onHeadline, requestSuggestion }) {
  const { t } = useTranslation('articles')
  const [prompt, setPrompt] = useState('')
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)
  const [feedback, setFeedback] = useState(null)
  const pending = useRef(null)
  const selectedText = useEditorState({
    editor,
    selector: ({ editor }) => (editor ? captureSelection(editor).text : ''),
  })

  useEffect(
    () => () => {
      pending.current?.abort()
      pending.current = null
    },
    [],
  )

  async function send(text, mode, regenerateId) {
    if (!editor || pending.current || !text.trim()) return
    const signalOwner = new AbortController()
    pending.current = signalOwner
    const selection = captureSelection(editor)
    const request = {
      writingExample: t('[Describe what happened and attribute each claim to its source.]'),
      articleId,
      title: draft.title,
      content: editor.getJSON(),
      selectedText: selection.text,
      prompt: text,
      mode,
      sourcePolicy: {
        trusted: eligibleTrustedSources(sources),
        banned: sources.filter(({ policy }) => policy === 'banned'),
      },
      references: draft.references.filter(({ url }) => {
        const address = referenceAddress(url)
        return address && !isBannedDomain(sources, address.domain)
      }),
    }

    setFeedback(null)
    setLoading(true)
    if (!regenerateId) setMessages((items) => [...items, { id: crypto.randomUUID(), role: 'user', text }])
    try {
      const suggestion = await requestSuggestion(request, { signal: signalOwner.signal })
      if (pending.current !== signalOwner) return
      const message = {
        id: regenerateId ?? crypto.randomUUID(),
        role: 'assistant',
        text: suggestion,
        selection,
        originalTitle: draft.title,
        prompt: text,
        mode,
      }
      setMessages((items) =>
        regenerateId
          ? items.map((item) => (item.id === regenerateId && !item.status ? message : item))
          : [...items, message],
      )
    } catch (error) {
      if (pending.current === signalOwner)
        setFeedback({ text: error instanceof Error ? error.message : 'demoAssistantFailure', error: true })
    } finally {
      if (pending.current === signalOwner) {
        pending.current = null
        setLoading(false)
      }
    }
  }

  function finish(id, status) {
    setFeedback(null)
    setMessages((items) => items.map((item) => (item.id === id ? { ...item, selection: null, status } : item)))
  }

  function accept(message) {
    const error =
      message.mode === 'headline'
        ? draft.title !== message.originalTitle
          ? 'The headline changed. Regenerate the suggestion for the current headline.'
          : ''
        : applySuggestion(editor, message.selection, message.text)
    if (error) setFeedback({ text: error, error: true })
    else {
      if (message.mode === 'headline') onHeadline(message.text)
      finish(message.id, 'Suggestion applied.')
    }
  }

  async function copy(message) {
    try {
      await navigator.clipboard.writeText(message.text)
      setFeedback({ text: 'Suggestion copied.' })
    } catch {
      setFeedback({ text: 'Clipboard unavailable. Select the suggestion text to copy it.', error: true })
    }
  }

  function submit(event) {
    event.preventDefault()
    if (!prompt.trim() || pending.current || !editor) return
    send(prompt.trim(), 'chat')
    setPrompt('')
  }

  return { prompt, setPrompt, messages, loading, feedback, selectedText, send, finish, accept, copy, submit }
}
