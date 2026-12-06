// @vitest-environment jsdom
import { configureStore } from '@reduxjs/toolkit'
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import DashboardPage from '../../dashboard/views/pages/DashboardPage.jsx'
import ExplorePlatformPage from '../../explore/views/pages/ExplorePlatformPage.jsx'
import JournalistProfilePage from '../../journalists/views/pages/JournalistProfilePage.jsx'
import { journalistsSlice } from '../../journalists/models/journalistsSlice.js'
import { currentMockJournalistId } from '../../../app/mockWorkspace.js'
import ArticleDetailsPage from '../views/pages/ArticleDetailsPage.jsx'
import MyArticlesPage from '../views/pages/MyArticlesPage.jsx'
import { articleDetailsRoute } from '../controllers/articleDetailsRoute.js'
import { articleSaved, articlesSlice } from '../models/articlesSlice.js'

const authorId = currentMockJournalistId
const published = {
  id: 'published',
  authorId,
  title: 'Published dispatch',
  status: 'published',
  category: 'policy',
  summary: 'The saved summary',
  createdAt: '2025-11-01',
  publishedAt: '2025-11-01',
  updatedAt: '2025-11-01',
}
const draft = { ...published, id: 'draft', title: 'Private draft', status: 'draft', updatedAt: '2025-11-02' }
const paragraph = (...content) => ({ type: 'paragraph', content })
const text = (value) => ({ type: 'text', text: value })
const body = {
  type: 'doc',
  content: [
    { type: 'heading', attrs: { level: 2 }, content: [text('Background')] },
    { type: 'heading', attrs: { level: 3 }, content: [text('Findings')] },
    paragraph(
      { ...text('<em>Literal text</em>'), marks: [{ type: 'bold' }, { type: 'italic' }, { type: 'underline' }] },
      { type: 'citation', attrs: { referenceId: 'report/1', number: 44 } },
      { type: 'citation', attrs: { referenceId: 'missing', number: 45 } },
    ),
    { type: 'blockquote', content: [paragraph(text('Quotation'))] },
    { type: 'bulletList', content: [{ type: 'listItem', content: [paragraph(text('Item'))] }] },
  ],
}
const references = [
  {
    id: 'report/1',
    number: 1,
    title: 'Report',
    url: 'https://example.com/report',
    author: 'A. Writer',
    locator: 'Page 2',
  },
  { id: 'unsafe', number: 2, title: 'Unsafe URL', url: 'javascript:alert(1)' },
]

let root
let container
let router

beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  container = document.createElement('div')
  document.body.append(container)
  root = createRoot(container)
  HTMLDialogElement.prototype.close = function () {
    this.open = false
  }
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true
  }
})

afterEach(() => {
  act(() => root.unmount())
  router?.dispose()
  container.remove()
  delete HTMLDialogElement.prototype.close
  delete HTMLDialogElement.prototype.showModal
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

function render(path, articles = [published, draft], journalists) {
  const store = configureStore({
    reducer: { articles: articlesSlice.reducer, journalists: journalistsSlice.reducer },
    preloadedState: { articles, journalists },
  })
  router = createMemoryRouter(
    [
      { path: articleDetailsRoute, Component: ArticleDetailsPage },
      { path: '/explore', Component: ExplorePlatformPage },
      { path: '/journalists/:id', Component: JournalistProfilePage },
      { path: '/my-articles', Component: MyArticlesPage },
      { path: '/dashboard', Component: DashboardPage },
    ],
    { initialEntries: [path] },
  )
  act(() =>
    root.render(
      <Provider store={store}>
        <RouterProvider router={router} />
      </Provider>,
    ),
  )
  return store
}

function click(element) {
  expect(element).not.toBeNull()
  act(() => element.click())
}

it('loads the selected article and renders formatted content with safe, linked citations and sources', () => {
  render('/articles/published', [{ ...published, body, references }, draft])
  expect(container.querySelector('h1').textContent).toBe(published.title)
  expect(container.querySelector('time').dateTime).toBe(published.publishedAt)
  expect(container.querySelector('.article-prose h2').textContent).toBe('Background')
  expect(container.querySelector('.article-prose h3').textContent).toBe('Findings')
  expect(container.querySelector('u em strong').textContent).toBe('<em>Literal text</em>')
  expect(container.querySelector('blockquote p').textContent).toBe('Quotation')
  expect(container.querySelector('.article-prose ul li').textContent).toBe('Item')
  const citation = container.querySelector('a[aria-label="Citation 1"]')
  const target = document.getElementById(decodeURIComponent(citation.hash.slice(1)))
  click(citation)
  expect(router.state.location.hash).toBe(citation.hash)
  expect(document.activeElement).toBe(target)
  expect(target.textContent).toContain('A. Writer · Page 2')
  expect(target.querySelector('a').href).toBe(references[0].url)
  expect(target.querySelector('a').rel).toBe('noopener noreferrer')
  expect(container.querySelectorAll('sup')).toHaveLength(1)
  expect(container.querySelector('a[href^="javascript:"]')).toBeNull()
  expect(container.textContent).not.toContain(draft.title)
})

it.each(['unknown', 'draft'])('shows an unavailable state for %s and falls back to Explore', (id) => {
  render('/articles/' + id)
  expect(container.querySelector('h1').textContent).toBe('Article unavailable')
  expect(container.textContent).not.toContain(draft.title)
  click(container.querySelector('a[href="/explore"]'))
  expect(router.state.location.pathname).toBe('/explore')
})

it('preserves a legacy summary and handles a missing author, cover and references', () => {
  render('/articles/published', [published], [])
  expect(container.textContent).toContain(published.summary)
  expect(container.textContent).toContain('Full article content is unavailable.')
  expect(container.textContent).toContain('Unknown journalist')
  expect(container.querySelector('img, a[href^="/journalists/"]')).toBeNull()
  expect(container.textContent).not.toContain('References and Sources')
})

it('reflects Redux edits and journalist updates while mounted and links to the author profile', () => {
  const store = render('/articles/published')
  act(() => {
    store.dispatch(articleSaved(published.id, { ...published, title: 'Updated dispatch', body, references }))
    store.dispatch(
      journalistsSlice.actions.journalistSaved({ id: authorId, fullName: 'Updated Author', title: 'Editor' }),
    )
  })
  expect(container.querySelector('h1').textContent).toBe('Updated dispatch')
  expect(container.textContent).toContain('Background')
  expect(container.textContent).toContain('Updated Author')
  const profile = [...container.querySelectorAll('a')].find((link) =>
    link.textContent.includes('View Journalist Profile'),
  )
  click(profile)
  expect(router.state.location.pathname).toBe('/journalists/' + authorId)
  expect(container.textContent).toContain('Updated Author')
})

it.each(['/explore', '/journalists/' + authorId, '/my-articles', '/dashboard'])(
  'opens the selected article from %s and returns to that page',
  (path) => {
    render(path)
    click(container.querySelector('a[href="/articles/published"]'))
    expect(router.state.location.pathname).toBe('/articles/published')
    expect(container.querySelector('h1').textContent).toBe(published.title)
    click(container.querySelector('a[href="' + path + '"]'))
    expect(router.state.location.pathname).toBe(path)
  },
)

it.each(['/dashboard', '/my-articles'])('keeps draft edit links and preview dialogs on %s', (path) => {
  render(path)
  expect(container.querySelector('a[href="/ai-article-writer/draft"]')).not.toBeNull()
  expect(container.querySelector('a[href="/articles/draft"]')).toBeNull()
  const button = [...container.querySelectorAll('button')].find(
    (item) => item.textContent === (path === '/dashboard' ? 'View' : 'View Article'),
  )
  click(button)
  expect(container.querySelector('dialog[open]').textContent).toContain(draft.title)
  expect(router.state.location.pathname).toBe(path)
})

it.each([true, false])(
  'reports the clipboard result when copying the current URL (success: %s)',
  async (success) => {
    const writeText = vi.fn()
    if (success) writeText.mockResolvedValue()
    else writeText.mockRejectedValue(new Error('Clipboard unavailable'))
    const clipboard = vi.spyOn(window, 'navigator', 'get').mockReturnValue({ clipboard: { writeText } })
    render('/articles/published')
    const button = [...container.querySelectorAll('button')].find((item) =>
      item.textContent.includes('Copy Article Link'),
    )
    await act(async () => button.click())
    expect(writeText).toHaveBeenCalledWith(window.location.href)
    expect(container.querySelector('[role="status"]').textContent).toBe(
      success ? 'Article link copied.' : 'Could not copy the article link.',
    )
    clipboard.mockRestore()
  },
)
