import { journalistsSlice } from '../../journalists/models/journalistsSlice.js'
import { configureStore } from '@reduxjs/toolkit'
import { renderToStaticMarkup } from 'react-dom/server'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { expect, it, vi } from 'vitest'
import Sidebar from '../../../components/layout/Sidebar.jsx'
import ArticlePreview from '../../articles/views/components/ArticlePreview.jsx'
import { articlesSlice, mockArticlePublished } from '../../articles/models/articlesSlice.js'
import { selectPublishedArticles } from '../../articles/models/articleSelectors.js'
import ExploreArticleResults from '../views/components/ExploreArticleResults.jsx'
import ExplorePlatformPage from '../views/pages/ExplorePlatformPage.jsx'
import JournalistDirectory from '../views/components/JournalistDirectory.jsx'
import { countPublishedArticlesByAuthor } from '../../articles/models/articleSelectors.js'
import { findMockJournalist, mockJournalists } from '../../journalists/models/mockJournalists.js'

vi.mock('../../journalists/models/mockJournalists.js', async (importOriginal) => {
  const actual = await importOriginal()
  const records = [
    ...actual.mockJournalists,
    { id: 'journalist-002', fullName: 'Maya Karim', title: 'Policy Editor', bio: 'Reports on urban policy.' },
  ]
  return {
    ...actual,
    mockJournalists: records,
    findMockJournalist: (id) => records.find((record) => record.id === id),
  }
})

function render(element, records) {
  const store = configureStore({
    reducer: { articles: articlesSlice.reducer, journalists: journalistsSlice.reducer },
    preloadedState: records && { articles: records },
  })

  return {
    store,
    markup: () =>
      renderToStaticMarkup(
        <Provider store={store}>
          <MemoryRouter initialEntries={['/explore']}>{element}</MemoryRouter>
        </Provider>,
      ),
  }
}

it('links Explore directly below Dashboard and marks it as the active workspace route', () => {
  const markup = render(<Sidebar />).markup()
  expect(markup).toMatch(
    /Dashboard<\/span><\/span><\/a><a[^>]*aria-current="page"[^>]*href="\/explore"[^>]*>.*?>explore<.*?Explore Platform/,
  )
  expect(markup).toContain('Journalist Profile')
  expect(markup).toContain('Profile Settings')
})

it('counts and renders published articles from multiple journalists while excluding unpublished records', () => {
  const { store } = render(<ExplorePlatformPage />)
  const [article] = selectPublishedArticles(store.getState())
  const records = [
    article,
    {
      ...article,
      id: 'second',
      authorId: 'journalist-002',
      title: 'Urban policy review',
      publishedAt: '2025-11-01',
    },
    { ...article, id: 'draft', title: 'Hidden draft', status: 'draft' },
    { ...article, id: 'unpublished', title: 'Hidden article', publishedAt: null },
  ]
  const markup = render(<ExplorePlatformPage />, records).markup()
  expect(markup).toMatch(/>2<\/p><p[^>]*>Published Articles/)
  expect(markup).toMatch(/>2<\/p><p[^>]*>Journalists/)
  expect(markup).toContain('2 articles found')
  expect(markup).toContain('Urban policy review')
  expect(markup).toContain('Maya Karim')
  expect(markup).toContain('Eleanor Vance')
  expect(markup).not.toContain('Hidden')
  expect(markup.match(/<h2[^>]*>Urban policy review<\/h2>/g)).toHaveLength(1)
  expect(markup).not.toMatch(/<h3[^>]*>Urban policy review/)
  expect(markup).toContain('href="/journalists/journalist-002"')
})

it('shows newly published drafts as featured and updates directory counts from shared Redux state', () => {
  const { store, markup } = render(<ExplorePlatformPage />)
  const draft = store.getState().articles.find(({ status }) => status === 'draft')
  const before = selectPublishedArticles(store.getState()).length
  expect(markup()).not.toContain(draft.title)
  store.dispatch(mockArticlePublished(draft.id))
  expect(markup()).toContain(`${before + 1} articles found`)
  expect(markup()).toMatch(new RegExp(`<h2[^>]*>${draft.title}</h2>`))
  const articleCounts = countPublishedArticlesByAuthor(selectPublishedArticles(store.getState()))
  const directory = render(
    <JournalistDirectory journalists={mockJournalists} articleCounts={articleCounts} hasJournalists />,
  ).markup()
  expect(directory).toContain(`${before + 1} published articles`)
  expect(directory).toContain('0 published articles')
  expect(directory).toContain('href="/journalists/journalist-001"')
})

it('renders the selected article and its author in the shared preview', () => {
  const { store } = render(<ExplorePlatformPage />)
  const [lead, selected] = selectPublishedArticles(store.getState())
  const author = findMockJournalist(selected.authorId).fullName
  const markup = render(<ArticlePreview article={selected} author={author} />).markup()
  expect(markup).toContain('aria-labelledby="published-preview-title"')
  expect(markup).toContain(selected.title)
  expect(markup).toContain(author)
  expect(markup).not.toContain(lead.title)
})

it('distinguishes empty collections from searches with no matches', () => {
  expect(render(<ExplorePlatformPage />, []).markup()).toContain('No published articles yet')
  expect(render(<ExploreArticleResults articles={[]} hasPublishedArticles />).markup()).toContain(
    'No matching articles',
  )
  expect(render(<JournalistDirectory journalists={[]} />).markup()).toContain('No journalists available')
  expect(render(<JournalistDirectory journalists={[]} hasJournalists />).markup()).toContain(
    'No matching journalists',
  )
})
