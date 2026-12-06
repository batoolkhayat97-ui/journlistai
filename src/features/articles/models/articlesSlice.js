import { createSlice } from '@reduxjs/toolkit'
import { currentMockJournalistId } from '../../../app/mockWorkspace.js'
import { mockArticles } from './mockArticles.js'

export const articlesSlice = createSlice({
  name: 'articles',
  initialState: mockArticles,
  reducers: {
    articleSaved: {
      prepare(id, draft) {
        return { payload: { id, draft, updatedAt: new Date().toISOString() } }
      },
      reducer(articles, { payload: { id, draft, updatedAt } }) {
        const { title, summary, category, body, references } = draft
        const changes = { title, summary, category, body, references, updatedAt }
        const article = articles.find((item) => item.id === id)
        if (article) Object.assign(article, changes)
        else
          articles.push({
            ...changes,
            id,
            authorId: currentMockJournalistId,
            status: 'draft',
            createdAt: updatedAt,
          })
      },
    },
    mockArticlePublished: {
      prepare(id) {
        return { payload: { id, publishedAt: new Date().toISOString() } }
      },
      reducer(articles, { payload: { id, publishedAt } }) {
        const article = articles.find((item) => item.id === id)
        if (article?.status !== 'draft') return
        article.status = 'published'
        article.updatedAt = publishedAt
        article.publishedAt = publishedAt
      },
    },
  },
})

export const { articleSaved, mockArticlePublished } = articlesSlice.actions
