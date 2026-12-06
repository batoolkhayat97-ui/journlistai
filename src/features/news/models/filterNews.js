export const categories = ['All', 'Politics', 'Technology', 'Economy', 'Health', 'Sports']

export const defaultNewsFilters = {
  query: '',
  category: 'All',
  publisher: '',
  sort: 'trending',
}

export function filterNews(articles, filters = defaultNewsFilters) {
  const { query, category, publisher, sort } = filters
  const search = query.trim().toLowerCase()

  return articles
    .filter(
      (article) =>
        (category === 'All' || article.category === category) &&
        (!publisher || article.publisher === publisher) &&
        [article.headline, article.summary, article.publisher].some((value) =>
          value.toLowerCase().includes(search),
        ),
    )
    .sort((first, second) =>
      sort === 'newest'
        ? Date.parse(second.publishedAt) - Date.parse(first.publishedAt)
        : first.trendRank - second.trendRank,
    )
}
