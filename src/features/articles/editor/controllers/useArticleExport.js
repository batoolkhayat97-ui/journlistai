import { useState } from 'react'
import { downloadArticle } from '../services/articleExport.js'

export function useArticleExport(article, referencesLabel) {
  const [hasError, setHasError] = useState(false)

  function download(format) {
    try {
      downloadArticle(article, format, referencesLabel)
      setHasError(false)
    } catch {
      setHasError(true)
    }
  }

  return { download, hasError }
}
