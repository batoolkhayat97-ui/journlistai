import { useTranslation } from 'react-i18next'
import { Button } from '../../../../../components/ui/Button.jsx'
import { Icon } from '../../../../../components/ui/Icon.jsx'
import ChatMessage from './ChatMessage.jsx'
import { useAssistant } from '../../controllers/useAssistant.js'

const quickPrompts = [
  ['Make lead punchier', 'rewrite'],
  ['Reduce opinion', 'neutral'],
  ['Rewrite for clarity', 'rewrite'],
  ['Improve headline', 'headline'],
]

export default function AIAssistantPanel({ editor, articleId, draft, sources, onHeadline, requestSuggestion }) {
  const { t } = useTranslation('articles')
  const { prompt, setPrompt, messages, loading, feedback, selectedText, send, finish, accept, copy, submit } =
    useAssistant({ editor, articleId, draft, sources, onHeadline, requestSuggestion })

  return (
    <section
      aria-labelledby="assistant-title"
      className="flex min-h-0 flex-col gap-3 rounded-xl bg-panel p-4 shadow-card lg:max-h-[calc(100dvh-var(--article-header-height)-2rem)] lg:overflow-y-auto"
    >
      <h2 id="assistant-title" className="flex items-center gap-2 text-lg font-bold">
        <Icon className="text-primary">auto_awesome</Icon> {t('AI Assistant')}
      </h2>
      <p className="text-detail text-muted">{t('Local demo. Suggestions are editable examples.')}</p>
      {selectedText && (
        <p className="rounded-lg bg-lavender/50 p-2 text-label">
          {t('Selected text')}{' '}
          <span className="line-clamp-3 wrap-anywhere" dir="auto">
            {selectedText}
          </span>
        </p>
      )}
      <p className="rounded-lg bg-surface-low p-2 text-label text-muted">
        {t('Analysis feedback · Not Analyzed')}
      </p>
      <ol aria-label={t('Conversation')} aria-live="polite" className="max-h-112 space-y-2 overflow-auto">
        {messages.map((message) => (
          <ChatMessage
            key={message.id}
            message={message}
            loading={loading}
            onAccept={() => accept(message)}
            onCopy={() => copy(message)}
            onDismiss={() => finish(message.id, 'Suggestion dismissed.')}
            onRegenerate={() => send(message.prompt, message.mode, message.id)}
          />
        ))}
      </ol>
      {!messages.length && (
        <p className="rounded-lg bg-surface-low p-3 text-detail text-muted">
          {t('Ask for a writing demo, or select a sentence to try a clarity rewrite.')}
        </p>
      )}
      {loading && (
        <p role="status" className="text-detail text-muted">
          {t('Preparing demo suggestion…')}
        </p>
      )}
      {feedback && (
        <p
          role={feedback.error ? 'alert' : 'status'}
          className={feedback.error ? 'text-detail text-error' : 'text-detail text-primary'}
        >
          {t(feedback.text, { defaultValue: t('demoAssistantFailure') })}
        </p>
      )}
      <div className="flex flex-wrap gap-1">
        <Button
          className="px-2! py-1!"
          disabled={loading || !editor}
          onClick={() => send(t('Start a writing demo'), 'write')}
        >
          {t('AI writing')}
        </Button>
        {quickPrompts.map(([label, mode]) => (
          <Button
            key={label}
            className="px-2! py-1!"
            disabled={loading || !editor || (mode === 'headline' ? !draft.title.trim() : !selectedText)}
            onClick={() => send(t(label), mode)}
          >
            {t(label)}
          </Button>
        ))}
      </div>
      <form className="space-y-2 rounded-xl bg-surface-low p-2" onSubmit={submit}>
        <textarea
          aria-label={t('Message to AI Assistant')}
          dir="auto"
          rows={3}
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          placeholder={t('Write a message…')}
          className="w-full rounded-lg bg-panel p-2 text-detail"
        />
        <div className="flex justify-end">
          <Button type="submit" variant="primary" disabled={loading || !prompt.trim() || !editor}>
            {t('Send')} <Icon>arrow_upward</Icon>
          </Button>
        </div>
      </form>
    </section>
  )
}
