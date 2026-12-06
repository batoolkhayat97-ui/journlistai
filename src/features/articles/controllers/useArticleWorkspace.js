import { useTranslation } from 'react-i18next'
import { useReducer, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { articleDraft, validateArticle } from '../editor/models/writerModel.js'
import { selectPublicJournalistById } from '../../journalists/models/journalistsSlice.js'
import { currentMockJournalistId } from '../../../app/mockWorkspace.js'
import { mockArticlePublished } from '../models/articlesSlice.js'
import { selectArticlesByAuthor } from '../models/articleSelectors.js'
import {
  articleViewReducer,
  getArticleCounts,
  getArticleResults,
  initialArticleView,
} from '../models/articleWorkspace.js'

export function useArticleWorkspace() {
  const { t } = useTranslation('articles')
  const journalist = useSelector((state) => selectPublicJournalistById(state, currentMockJournalistId))
  const articles = useSelector((state) => selectArticlesByAuthor(state, currentMockJournalistId))
  const dispatch = useDispatch()
  const [view, updateView] = useReducer(articleViewReducer, initialArticleView)
  const [preview, setPreview] = useState(null)
  const [exportArticle, setExportArticle] = useState(null)
  const [publication, setPublication] = useState(null)
  const counts = getArticleCounts(articles)
  const results = getArticleResults(articles, view, t)

  function updateFilter(field, value) {
    updateView({ type: 'filter', field, value })
  }

  function publish(id) {
    if (publication?.id === id && !validateArticle(articleDraft(publication), true))
      dispatch(mockArticlePublished(id))
    setPublication(null)
  }

  return {
    journalist,
    view,
    updateView,
    preview,
    setPreview,
    exportArticle,
    setExportArticle,
    publication,
    setPublication,
    counts,
    results,
    updateFilter,
    publish,
  }
}
