// @vitest-environment jsdom
import { journalistsSlice } from '../../journalists/models/journalistsSlice.js'
import { configureStore } from '@reduxjs/toolkit'
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import AppLayout from '../../../components/layout/AppLayout.jsx'
import Sidebar from '../../../components/layout/Sidebar.jsx'
import { router as routes } from '../../../routes/router.jsx'
import { articlesSlice, mockArticlePublished } from '../../articles/models/articlesSlice.js'
import { mockArticles } from '../../articles/models/mockArticles.js'
import { demoNewsServices, getDemoNews, requestDemoFactCheck } from '../../news/services/mockNewsService.js'
import DashboardPage from '../views/pages/DashboardPage.jsx'

import { sourcesSlice } from '../../sources/models/sourcesSlice.js'

vi.mock('react-router-dom', async (importOriginal) => ({
  ...(await importOriginal()),
  createBrowserRouter: (routeConfig) => routeConfig,
}))

beforeEach(() => {
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true
  }
  HTMLDialogElement.prototype.close = function () {
    this.open = false
    this.dispatchEvent(new Event('close'))
  }
})

afterEach(() => {
  cleanup()
  delete HTMLDialogElement.prototype.showModal
  delete HTMLDialogElement.prototype.close
  vi.clearAllMocks()
})

function makeStore(articles = mockArticles) {
  return configureStore({
    reducer: {
      articles: articlesSlice.reducer,
      journalists: journalistsSlice.reducer,
      sources: sourcesSlice.reducer,
    },
    preloadedState: { articles },
  })
}

function dashboard(store, newsServices) {
  return (
    <MemoryRouter initialEntries={['/dashboard']}>
      <Provider store={store}>
        <DashboardPage newsServices={newsServices} />
      </Provider>
    </MemoryRouter>
  )
}

function renderDashboard(store = makeStore(), newsServices) {
  return renderToStaticMarkup(dashboard(store, newsServices))
}

it('registers Dashboard under the workspace layout and marks its sidebar link active', async () => {
  const workspace = routes.find(({ Component }) => Component === AppLayout)
  expect((await workspace.children.find(({ path }) => path === '/dashboard').lazy()).Component).toBe(DashboardPage)
  const markup = renderToStaticMarkup(
    <MemoryRouter initialEntries={['/dashboard']}>
      <Sidebar />
    </MemoryRouter>,
  )
  expect(markup).toMatch(/aria-current="page"[^>]*href="\/dashboard"[^>]*>.*?Dashboard/)
  expect(markup).toContain('Journalist Profile')
  expect(markup).toContain('Profile Settings')
})

it('links the available actions to registered routes including both writer actions', () => {
  const markup = renderDashboard()
  const registered = routes.find(({ Component }) => Component === AppLayout).children.map(({ path }) => path)
  expect(registered).toEqual(expect.arrayContaining(['/trending', '/sources', '/my-articles']))
  expect(markup).toMatch(/href="\/trending"[^>]*>Browse Feeds/)
  expect(markup).toMatch(/href="\/trending"[^>]*>Open Fact-Check/)
  expect(markup).toMatch(/href="\/sources"[^>]*>Manage Directory/)
  expect(registered).toEqual(expect.arrayContaining(['/ai-article-writer', '/ai-article-writer/:articleId']))
  expect(markup).toMatch(/href="\/ai-article-writer"[^>]*>Launch Assistant/)
  expect(markup).toMatch(/href="\/ai-article-writer"[^>]*>.*?Create New Article/)
  expect(markup).toContain('href="/ai-article-writer/mock-draft-grid-storage"')
})

it('shows five owned articles in latest-updated order with counts from shared state', () => {
  const foreign = {
    ...mockArticles[0],
    id: 'foreign',
    title: 'Foreign article',
    authorId: 'other',
    updatedAt: '2027-01-01',
  }
  const store = makeStore([foreign, ...mockArticles])
  const markup = renderDashboard(store)
  const latest = [...mockArticles].sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt)).slice(0, 5)
  expect([...markup.matchAll(/<h3[^>]*>(.*?)<\/h3>/g)].slice(0, 5).map((match) => match[1])).toEqual(
    latest.map(({ title }) => title),
  )
  expect(markup).not.toContain('Foreign article')
  expect(markup).toMatch(/All Articles<span[^>]*>9</)
  expect(markup).toMatch(/Drafts<span[^>]*>3</)
  expect(markup).toMatch(/Published<span[^>]*>6</)
})

it('filters drafts, closes the preview, and reflects publication through the shared store', () => {
  const store = makeStore()
  const drafts = mockArticles.filter(({ status }) => status === 'draft')
  render(dashboard(store))
  fireEvent.click(screen.getByRole('button', { name: /Drafts/ }))
  for (const draft of drafts) expect(screen.getByRole('heading', { name: draft.title })).toBeTruthy()
  const published = mockArticles.find(({ status }) => status === 'published')
  expect(screen.queryByRole('heading', { name: published.title })).toBeNull()

  fireEvent.click(screen.getByRole('button', { name: 'View article: ' + drafts[0].title }))
  const preview = screen.getByRole('dialog', { name: drafts[0].title })
  expect(within(preview).getByRole('heading', { name: drafts[0].title })).toBeTruthy()
  fireEvent.click(preview)
  expect(screen.queryByRole('dialog')).toBeNull()

  act(() => store.dispatch(mockArticlePublished(drafts[0].id)))
  expect(screen.queryByRole('heading', { name: drafts[0].title })).toBeNull()
  expect(screen.getByRole('button', { name: /Drafts.*2/ })).toBeTruthy()
  expect(screen.getByRole('button', { name: /Published.*7/ })).toBeTruthy()
})

it('limits the news feed and fact-checks the selected record after a category change', async () => {
  const article = getDemoNews().find(({ category }) => category === 'Sports')
  const checkArticle = vi.fn(requestDemoFactCheck)
  const newsServices = { readInitialFeed: getDemoNews, checkArticle }
  render(dashboard(makeStore(), newsServices))
  expect(screen.getAllByRole('button', { name: /Fact-Check \(demo\) for/ })).toHaveLength(4)
  fireEvent.click(screen.getByRole('button', { name: 'Sports' }))
  expect(screen.getByRole('button', { name: 'Sports' }).getAttribute('aria-pressed')).toBe('true')
  expect(screen.getAllByRole('button', { name: /Fact-Check \(demo\) for/ })).toHaveLength(1)
  fireEvent.click(screen.getByRole('button', { name: `Fact-Check (demo) for ${article.headline}` }))
  const dialog = screen.getByRole('dialog', { name: 'Fact-Check Results' })
  expect(within(dialog).getByRole('heading', { name: article.headline })).toBeTruthy()
  expect(checkArticle).toHaveBeenCalledExactlyOnceWith(article.id)
  expect(await within(dialog).findByText('Not Verified')).toBeTruthy()
})

it('shows real empty states for articles and news', () => {
  const markup = renderDashboard(makeStore([]), { ...demoNewsServices, readInitialFeed: () => [] })
  expect(markup).toContain('No articles yet')
  expect(markup).toContain('No trending news in this category.')
  expect(markup).not.toContain('Fact-Check (demo) for')
})
