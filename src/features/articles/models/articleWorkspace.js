import { articleCategories } from './articleCategories.js'

export const articleStatuses = { all: 'All Articles', draft: 'Drafts', published: 'Published' }
export const initialArticleView = { search: '', status: 'all', category: '', sort: 'updated', page: 1 }
const pageSize = 6

export function articleViewReducer(view, action) {
  switch (action.type) {
    case 'reset':
      return initialArticleView
    case 'page':
      return { ...view, page: action.page }
    default:
      return { ...view, [action.field]: action.value, page: 1 }
  }
}

export function getArticleCounts(articles) {
  const draft = articles.filter((article) => article.status === 'draft').length
  return { all: articles.length, draft, published: articles.length - draft }
}

export function getArticleResults(articles, view, categoryName = (label) => label) {
  const search = view.search.trim().toLocaleLowerCase()
  const dateField = view.sort === 'updated' ? 'updatedAt' : 'createdAt'
  const direction = view.sort === 'oldest' ? 1 : -1
  const matching = articles
    .filter(
      (article) =>
        (view.status === 'all' || article.status === view.status) &&
        (!view.category || article.category === view.category) &&
        [
          article.title,
          article.summary,
          categoryName(articleCategories[article.category]?.label ?? 'Uncategorized'),
        ].some((value) => value.toLocaleLowerCase().includes(search)),
    )
    .sort((first, second) => direction * (Date.parse(first[dateField]) - Date.parse(second[dateField])))

  const total = matching.length
  const pageCount = Math.max(1, Math.ceil(total / pageSize))
  const page = Math.min(view.page, pageCount)
  const offset = (page - 1) * pageSize
  return {
    articles: matching.slice(offset, offset + pageSize),
    total,
    page,
    pageCount,
    first: total ? offset + 1 : 0,
    last: Math.min(offset + pageSize, total),
  }
}

export function getArticleEmptyMessage(counts, status) {
  if (!counts.all) return 'No articles yet'
  if (!counts[status]) return status === 'draft' ? 'No drafts yet' : 'No published articles yet'
  return 'No matching articles found'
}
