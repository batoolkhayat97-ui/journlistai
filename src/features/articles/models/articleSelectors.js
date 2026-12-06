import { createSelector } from '@reduxjs/toolkit'

const isPublished = (article) =>
  article?.status === 'published' && Number.isFinite(Date.parse(article.publishedAt))

export const selectPublishedArticles = createSelector([(state) => state.articles], (articles) =>
  articles.filter(isPublished),
)

export const selectArticlesByAuthor = createSelector(
  [(state) => state.articles, (_, authorId) => authorId],
  (articles, authorId) => articles.filter((article) => article.authorId === authorId),
)

export const selectPublishedArticlesByAuthor = createSelector(
  [selectPublishedArticles, (_, authorId) => authorId],
  (articles, authorId) => articles.filter((article) => article.authorId === authorId),
)

export function countPublishedArticlesByAuthor(articles) {
  const counts = new Map()
  for (const { authorId } of articles) counts.set(authorId, (counts.get(authorId) ?? 0) + 1)
  return counts
}

export const selectPublishedArticleCounts = createSelector(
  [selectPublishedArticles],
  countPublishedArticlesByAuthor,
)

export const selectArticleAuthorIds = createSelector(
  [(state) => state.articles],
  (articles) => new Set(articles.map(({ authorId }) => authorId)),
)

export const selectArticleById = (state, id) => state.articles.find((article) => article.id === id)

export function selectPublishedArticleById(state, id) {
  const article = selectArticleById(state, id)
  return isPublished(article) ? article : undefined
}

export const selectPublishedArticleCount = (state) => selectPublishedArticles(state).length
