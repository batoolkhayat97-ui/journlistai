export const initialFilters = { search: '', category: '', sort: 'latest' }

export function publishedArticleFiltersReducer(filters, action) {
  if (action.type === 'reset') return initialFilters

  return { ...filters, [action.field]: action.value }
}

export function filterPublishedArticles(articles, filters) {
  const search = filters.search.trim().toLocaleLowerCase()

  return articles
    .filter(
      (article) =>
        (!filters.category || article.category === filters.category) &&
        `${article.title} ${article.summary}`.toLocaleLowerCase().includes(search),
    )
    .sort((first, second) =>
      filters.sort === 'oldest'
        ? first.publishedAt.localeCompare(second.publishedAt)
        : second.publishedAt.localeCompare(first.publishedAt),
    )
}
