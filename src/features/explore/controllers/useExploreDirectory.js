import { useTranslation } from 'react-i18next'
import { useReducer, useState } from 'react'
import { useSelector } from 'react-redux'
import { selectPublishedArticleCounts, selectPublishedArticles } from '../../articles/models/articleSelectors.js'
import { selectPublicJournalists } from '../../journalists/models/journalistsSlice.js'
import {
  articleFiltersReducer,
  filterExploreArticles,
  filterJournalists,
  initialArticleFilters,
} from '../models/exploreFilters.js'

export function useExploreDirectory() {
  const { t } = useTranslation('articles')
  // FR11: The shared article slice updates this feed as soon as a draft is published.
  const publishedArticles = useSelector(selectPublishedArticles)
  const articleCounts = useSelector(selectPublishedArticleCounts)
  const [mode, setMode] = useState('articles')
  const [filters, dispatch] = useReducer(articleFiltersReducer, initialArticleFilters)
  const [journalistQuery, setJournalistQuery] = useState('')
  const articlesMode = mode === 'articles'
  const records = useSelector(selectPublicJournalists)
  const authors = new Map(records.map((record) => [record.id, record]))
  const articles = filterExploreArticles(publishedArticles, filters, (id) => authors.get(id), undefined, t)
  const journalists = filterJournalists(records, journalistQuery)
  const counts = { articles: articles.length, journalists: journalists.length }
  const resultCount = counts[mode]

  function search(query) {
    if (articlesMode) dispatch({ type: 'update', field: 'search', value: query })
    else setJournalistQuery(query)
  }
  return {
    publishedArticles,
    records,
    authors,
    mode,
    setMode,
    articlesMode,
    counts,
    query: articlesMode ? filters.search : journalistQuery,
    search,
    filters,
    dispatch,
    resultCount,
    articles,
    journalists,
    articleCounts,
  }
}
