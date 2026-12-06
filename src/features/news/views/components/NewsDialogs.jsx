import { useFactCheckEvidence } from '../../controllers/useFactCheckEvidence.js'
import NewsDetailsDialog from './NewsDetailsDialog.jsx'
import FactCheckModal from './FactCheckModal.jsx'

function FactCheckDialog({ article, result, onClose, onViewArticle }) {
  const evidence = useFactCheckEvidence(result.evidenceSources)
  return (
    <FactCheckModal
      article={article}
      result={result}
      evidence={evidence}
      onClose={onClose}
      onViewArticle={onViewArticle}
    />
  )
}

export default function NewsDialogs({ dialog, showDetails, close, factCheck }) {
  if (!dialog) return null

  const { article, result } = dialog
  return result ? (
    <FactCheckDialog
      article={article}
      result={result}
      onClose={close}
      onViewArticle={() => showDetails(article)}
    />
  ) : (
    <NewsDetailsDialog article={article} onClose={close} onFactCheck={factCheck} />
  )
}
