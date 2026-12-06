import { useState, useRef } from 'react'
import { defaultNewsFilters, filterNews } from '../models/filterNews.js'
import useNewsDialogs from './useNewsDialogs.js'

// The initial feed is a synchronous snapshot of news records. Manual refresh
// resolves to a replacement snapshot or rejects, leaving the current feed intact.
export function useTrendingNews({ readInitialFeed, refreshFeed, checkArticle }) {
  const pending = useRef(false)
  const [articles, setArticles] = useState(readInitialFeed)
  const [filters, setFilters] = useState(defaultNewsFilters)
  const newsDialogs = useNewsDialogs(articles, checkArticle)
  const [refreshing, setRefreshing] = useState(false)
  const [refreshed, setRefreshed] = useState(false)
  const [notice, setNotice] = useState(null)
  const filteredArticles = filterNews(articles, filters)
  const publishers = [...new Set(articles.map((article) => article.publisher))].sort()

  function changeFilter(field, value) {
    setFilters((current) => ({ ...current, [field]: value }))
  }

  function resetFilters() {
    setFilters(defaultNewsFilters)
  }

  async function refresh() {
    if (pending.current) return
    pending.current = true
    setRefreshing(true)
    try {
      setArticles(await refreshFeed())
      setRefreshed(true)
      setNotice('refreshSuccess')
    } catch {
      setNotice('refreshFailure')
    } finally {
      pending.current = false
      setRefreshing(false)
    }
  }

  return {
    filters,
    publishers,
    refreshing,
    refreshed,
    notice,
    filteredArticles,
    newsDialogs,
    changeFilter,
    resetFilters,
    refresh,
    dismissNotice: () => setNotice(null),
  }
}
