import { useState } from 'react'
import { useSelector } from 'react-redux'
import { currentMockJournalistId } from '../../../app/mockWorkspace.js'
import { selectArticlesByAuthor } from '../../articles/models/articleSelectors.js'
import {
  getArticleCounts,
  getArticleEmptyMessage,
  getArticleResults,
  initialArticleView,
} from '../../articles/models/articleWorkspace.js'
import { selectPublicJournalistById } from '../../journalists/models/journalistsSlice.js'
import useNewsDialogs from '../../news/controllers/useNewsDialogs.js'
import { defaultNewsFilters, filterNews } from '../../news/models/filterNews.js'

function useDashboardArticles() {
  const records = useSelector((state) => selectArticlesByAuthor(state, currentMockJournalistId))
  const [status, setStatus] = useState(initialArticleView.status)
  const [preview, openPreview] = useState(null)
  const counts = getArticleCounts(records)
  const recent = getArticleResults(records, { ...initialArticleView, status }).articles.slice(0, 5)

  return {
    counts,
    recent,
    status,
    setStatus,
    preview,
    openPreview,
    emptyMessage: getArticleEmptyMessage(counts, status),
    closePreview: () => openPreview(null),
  }
}

function useDashboardNews({ readInitialFeed, checkArticle }) {
  const [articles] = useState(readInitialFeed)
  const [category, setCategory] = useState(defaultNewsFilters.category)
  const dialogs = useNewsDialogs(articles, checkArticle)
  const trending = filterNews(articles, { ...defaultNewsFilters, category }).slice(0, 4)

  return { category, setCategory, trending, dialogs }
}

export function useDashboard(newsServices) {
  const journalist = useSelector((state) => selectPublicJournalistById(state, currentMockJournalistId))
  const articles = useDashboardArticles()
  const news = useDashboardNews(newsServices)

  return { journalist, articles, news }
}
