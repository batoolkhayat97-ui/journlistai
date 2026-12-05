import { Button } from '../../../components/ui/Button.jsx'

export default function ChatMessage({ message, onAccept, onDismiss, onCopy, onRegenerate, loading }) {
  if (message.role === 'user') {
    return <li className="ms-4 rounded-xl bg-surface-high p-3 text-detail whitespace-pre-wrap wrap-anywhere"><p dir="auto">{message.text}</p></li>
  }
  return (
    <li className="me-2 space-y-2 rounded-xl bg-lavender/45 p-3 text-detail">
      <p className="font-bold text-violet-ink">{message.mode === 'neutral' ? 'Suggested neutral rewrite · Demo' : message.mode === 'headline' ? 'Suggested headline · Demo' : 'Demo suggestion'}</p>
      <p className="rounded-lg bg-panel p-2 whitespace-pre-wrap wrap-anywhere" dir="auto">{message.text}</p>
      {message.status ? <p role="status">{message.status}</p> : (
        <div className="flex flex-wrap gap-1">
          <Button className="px-2! py-1!" variant="primary" disabled={loading} onClick={onAccept}>Apply to Article</Button>
          <Button className="px-2! py-1!" onClick={onCopy}>Copy suggestion</Button>
          <Button className="px-2! py-1!" disabled={loading} onClick={onDismiss}>Dismiss suggestion</Button>
          <Button className="px-2! py-1!" disabled={loading} onClick={onRegenerate}>Regenerate</Button>
        </div>
      )}
    </li>
  )
}

