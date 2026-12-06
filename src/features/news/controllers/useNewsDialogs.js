import { useRef, useState } from 'react'

// FR10: Keep the selected article and its request lifecycle local to the feed.
// checkArticle(id) resolves to a completed result for that ID or rejects on failure.
// Pending and error states belong to this controller.
export default function useNewsDialogs(articles, checkArticle) {
  const [dialog, setDialog] = useState(null)
  const pendingRequests = useRef(new Map())

  function showDetails(article) {
    setDialog({ article })
  }

  function close() {
    setDialog(null)
  }

  async function factCheck(articleId) {
    const article = articles.find(({ id }) => id === articleId)
    if (!article) return

    const selection = { article, result: { articleId, status: 'loading', simulated: true } }
    setDialog(selection)

    const requests = pendingRequests.current
    let request = requests.get(articleId)
    let result
    try {
      if (!request) {
        request = checkArticle(articleId)
        requests.set(articleId, request)
      }
      result = await request
    } catch {
      result = { articleId, status: 'error', simulated: true }
    } finally {
      if (requests.get(articleId) === request) requests.delete(articleId)
    }
    setDialog((current) => (current === selection ? { article, result } : current))
  }

  return { dialog, showDetails, close, factCheck }
}
