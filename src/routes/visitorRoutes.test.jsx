// @vitest-environment jsdom
import { configureStore } from '@reduxjs/toolkit'
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { fireEvent, within } from '@testing-library/react'
import { Provider } from 'react-redux'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { articlesSlice, mockArticlePublished } from '../features/articles/models/articlesSlice.js'
import { journalistsSlice, saveMockJournalist } from '../features/journalists/models/journalistsSlice.js'
import { deleteMockJournalist } from '../features/admin/controllers/journalistDeletion.js'
import { personalSaved, professionalSaved, profileSlice } from '../features/profile/models/profileSlice.js'
import i18n from '../i18n/config.js'
import { sourcesSlice } from '../features/sources/models/sourcesSlice.js'
import { router as routes } from './router.jsx'

vi.mock('react-router-dom', async (importOriginal) => ({
  ...(await importOriginal()),
  createBrowserRouter: (config) => config,
}))

let container
let root
let store
let router

beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      disconnect() {}
    },
  )
  vi.stubGlobal('matchMedia', () => ({ addEventListener() {}, removeEventListener() {} }))
  store = configureStore({
    reducer: {
      articles: articlesSlice.reducer,
      journalists: journalistsSlice.reducer,
      profile: profileSlice.reducer,
      sources: sourcesSlice.reducer,
    },
  })
  container = document.body.appendChild(document.createElement('div'))
  root = createRoot(container)
})

afterEach(async () => {
  await act(() => root.unmount())
  router?.dispose()
  container.remove()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  await i18n.changeLanguage('en')
})

async function open(path, routeConfig = routes) {
  router = createMemoryRouter(routeConfig, { initialEntries: ['/visitor/profile'] })
  await act(() =>
    root.render(
      <Provider store={store}>
        <RouterProvider router={router} />
      </Provider>,
    ),
  )
  await act(() => router.navigate(path))
}

const link = (path, scope = container) => scope.querySelector(`a[href="${path}"]`)
const active = () => container.querySelector('nav [aria-current]')

async function clickLink(path, scope, destination = path) {
  await act(async () => {
    const finished = new Promise((resolve) => {
      const unsubscribe = router.subscribe(({ location, navigation }) => {
        if (location.pathname === destination && navigation.state === 'idle') {
          unsubscribe()
          resolve()
        }
      })
    })
    link(path, scope).click()
    await finished
  })
}

it('redirects the visitor homepage and renders the shared sidebar with visitor discovery links', async () => {
  await open('/visitor')
  expect(router.state.location.pathname).toBe('/visitor/explore')
  const sidebar = container.querySelector('aside')
  expect(
    [...sidebar.querySelectorAll('a')].map((item) => [
      item.lastElementChild.lastElementChild.textContent,
      item.pathname,
    ]),
  ).toEqual([
    ['Dashboard', '/dashboard'],
    ['Explore Platform', '/visitor/explore'],
    ['Trending News', '/trending'],
    ['My Articles', '/my-articles'],
    ['AI Article Writer', '/ai-article-writer'],
    ['Trusted & Banned Sources', '/sources'],
    ['Journalist Profile', '/visitor/journalists/journalist-001'],
    ['Admin Dashboard', '/admin'],
    ['Profile Settings', '/visitor/profile'],
    ['Visitor Interface', '/visitor'],
  ])
  expect(sidebar.textContent).not.toContain('Saved Posts')
  expect(sidebar.querySelector('[aria-disabled="true"]').textContent).toContain('Log Out')
  expect(active().pathname).toBe('/visitor/explore')
  await clickLink('/visitor/profile')
  expect(active().pathname).toBe('/visitor/profile')
  expect(container.querySelector('h1').textContent).toBe('Profile Settings')
})

it('renders visitor profile updates in the header without changing journalist records', async () => {
  await open('/visitor/profile')
  const { profile, journalists } = store.getState()
  expect(container.querySelector('header').textContent).toContain(profile.personal.fullName)
  await act(() => {
    store.dispatch(personalSaved({ ...profile.personal, fullName: 'Nour Reader', photo: '/visitor-photo.png' }))
    store.dispatch(professionalSaved({ ...profile.professional, title: 'Researcher' }))
  })
  const header = container.querySelector('header')
  expect(header.textContent).toContain('Nour Reader')
  expect(header.textContent).toContain('Researcher')
  expect(header.querySelector('img').getAttribute('src')).toBe('/visitor-photo.png')
  expect(store.getState().journalists).toBe(journalists)
})

it('keeps article, author, and Back links in the visitor discovery routes', async () => {
  await open('/visitor/explore')
  const article = store.getState().articles.find(({ status }) => status === 'published')
  const articlePath = '/visitor/articles/' + article.id
  const authorPath = '/visitor/journalists/' + article.authorId
  await clickLink(articlePath)
  expect(container.querySelector('h1').textContent).toBe(article.title)
  expect(link('/visitor/explore', container.querySelector('nav')).classList.contains('bg-primary-light')).toBe(
    true,
  )
  expect(link('/visitor/explore', container.querySelector('main'))).toBeTruthy()
  await clickLink(authorPath, container.querySelector('main'))
  expect(container.querySelector('h1').textContent).toBe('Journalist Profile')
  expect(active().pathname).toBe(authorPath)
  expect(container.querySelector('main').textContent).toContain(store.getState().journalists[0].fullName)
  await clickLink(articlePath)
  expect(link(authorPath, container.querySelector('main')).textContent).toContain('Back')
})

it('falls back to visitor Explore when a detail record or visitor origin is missing', async () => {
  await open('/visitor/articles/missing')
  const main = container.querySelector('main')
  expect(main.textContent).toContain('Article unavailable')
  expect(link('/visitor/explore', main)).toBeTruthy()
  await act(() => router.navigate('/visitor/articles/missing', { state: { articleOrigin: '/explore' } }))
  expect(link('/visitor/explore', main)).toBeTruthy()
  await act(() => router.navigate('/visitor/journalists/missing'))
  expect(main.textContent).toContain('Journalist not found')
  expect(link('/visitor/explore', main)).toBeTruthy()
})

it('reflects mock publishing and admin management through the shared store', async () => {
  await open('/visitor/explore')
  const draft = store.getState().articles.find(({ status }) => status === 'draft')
  const draftPath = '/visitor/articles/' + draft.id
  expect(link(draftPath)).toBeNull()
  await act(() => store.dispatch(mockArticlePublished(draft.id)))
  expect(link(draftPath)).toBeTruthy()

  const journalistsTab = [...container.querySelectorAll('button')].find((item) =>
    item.textContent.includes('Journalists'),
  )
  await act(() => journalistsTab.click())
  let journalistPath
  await act(() => {
    store.dispatch(
      saveMockJournalist(null, {
        fullName: 'Maya Karim',
        email: 'maya@example.org',
        title: 'Policy Editor',
        organization: 'City Desk',
        bio: 'Reports on urban policy.',
      }),
    )
    journalistPath = '/visitor/journalists/' + store.getState().journalists.at(-1).id
  })
  expect(link(journalistPath).getAttribute('aria-label')).toBe('View profile: Maya Karim')
  await clickLink(journalistPath)
  expect(container.querySelector('main').textContent).toContain('Maya Karim')
  expect(container.querySelector('main').textContent).not.toContain('maya@example.org')
  await act(() => store.dispatch(deleteMockJournalist(journalistPath.split('/').at(-1))))
  expect(container.querySelector('main').textContent).toContain('Journalist not found')
})

it('opens Visitor, admin, and workspace pages from the shared sidebar without signing in', async () => {
  await open('/my-articles')
  expect(active().pathname).toBe('/my-articles')
  expect(link('/visitor').textContent).toContain('Visitor Interface')
  await clickLink('/visitor', container.querySelector('nav'), '/visitor/explore')
  expect(active().pathname).toBe('/visitor/explore')
  await clickLink('/admin')
  expect(container.querySelector('h1').textContent).toBe('Admin Dashboard')
  expect(active().pathname).toBe('/admin')
  expect(link('/explore')).toBeTruthy()
  await clickLink('/my-articles')
  expect(active().pathname).toBe('/my-articles')
})

it.each([
  ['/missing-page', '/'],
  ['/visitor/missing-page', '/visitor/explore'],
])('offers recovery from %s', async (path, recoveryPath) => {
  await open(path)
  const main = container.querySelector('main')
  expect(main.querySelector('h1').textContent).toBe('Page not found')
  expect(link(recoveryPath, main)).toBeTruthy()
})

it.each([
  ['/login', 'auth:welcomeBack'],
  ['/register', 'auth:createYourAccount'],
  ['/admin', 'admin:adminDashboard'],
  ['/news-unused', 'common:pageNotFound'],
  ['/trending', 'news:trendingNews'],
  ['/profile', 'profile:profileSettings'],
  ['/visitor/profile', 'profile:profileSettings'],
  ['/explore', 'explore:explorePlatform'],
  ['/visitor/explore', 'explore:explorePlatform'],
  ['/sources', 'sources:sourceManagement'],
  ['/my-articles', 'articles:My Articles'],
  ['/visitor/articles/missing', 'articles:Article unavailable'],
  ['/ai-article-writer/missing', 'articles:Article not found'],
])('renders the localized heading at %s after a live language change', async (path, key) => {
  const [namespace, headingKey] = key.split(':')
  const title = () => i18n.t(headingKey, { ns: namespace })
  await open(path)
  expect(container.querySelector('h1').textContent).toBe(title())
  await act(() => i18n.changeLanguage('ar'))
  const heading = container.querySelector('h1').textContent
  expect(heading).toBe(title())
  expect(heading).toMatch(/\p{Script=Arabic}/u)
  expect(document.documentElement.dir).toBe('rtl')
  expect(router.state.location.pathname).toBe(path)
})

it.each([
  ['/', 'landing', 'intelligentJournalism'],
  ['/dashboard', 'dashboard', 'welcome'],
  ['/ai-article-writer', 'common', 'aiArticleWriter'],
  ['/journalists/journalist-001', 'journalists', 'journalistProfile'],
  ['/visitor/journalists/journalist-001', 'journalists', 'journalistProfile'],
])('localizes the main heading at %s', async (path, ns, key) => {
  await open(path)
  const english = container.querySelector('h1').textContent
  await act(() => i18n.changeLanguage('ar'))
  const name = store.getState().journalists[0].fullName
  expect(container.querySelector('h1').textContent).toContain(i18n.t(key, { ns, name }))
  expect(container.querySelector('h1').textContent).not.toBe(english)
})

it.each(['', '/visitor'])(
  'keeps published article data intact while translating the surrounding interface',
  async (prefix) => {
    const article = store.getState().articles.find(({ status }) => status === 'published')
    await open(prefix + '/articles/' + article.id)
    const before = container.querySelector('main').textContent
    expect(container.querySelector('h1').textContent).toBe(article.title)
    await act(() => i18n.changeLanguage('ar'))
    expect(container.querySelector('h1').textContent).toBe(article.title)
    expect(container.querySelector('main').textContent).not.toBe(before)
  },
)

it.each(['/', '/dashboard'])('provides a localized skip link before navigation at %s', async (path) => {
  await open(path)
  const skip = container.querySelector('a')
  const main = container.querySelector('main')
  expect(skip.textContent).toBe('Skip to main content')
  expect(skip.hash).toBe('#' + main.id)
  expect(main.tabIndex).toBe(-1)
  fireEvent.click(skip)
  expect(document.activeElement).toBe(main)
  await act(() => i18n.changeLanguage('ar'))
  expect(skip.textContent).toBe(i18n.t('skipToContent'))
})

it.each(['lazy import', 'route render'])('offers localized home recovery after a failed %s', async (failure) => {
  const problem = new Error('Injected route failure')
  function BrokenRoute() {
    throw problem
  }
  // React reports the deliberate render exception even though the route boundary handles it.
  const reportError = console.error
  vi.spyOn(console, 'error').mockImplementation((...args) => {
    if (!args.some((value) => value === problem || String(value).includes(problem.message))) reportError(...args)
  })
  const brokenRoute =
    failure === 'lazy import'
      ? {
          path: '/broken',
          lazy: async () => {
            throw problem
          },
        }
      : { path: '/broken', Component: BrokenRoute }
  const [publicGroup, ...otherRoutes] = routes
  await act(() => i18n.changeLanguage('ar'))
  await open('/broken', [{ ...publicGroup, children: [...publicGroup.children, brokenRoute] }, ...otherRoutes])
  const main = container.querySelector('main')
  expect(main.querySelector('h1').textContent).toBe(i18n.t('routeErrorTitle'))
  expect(main.textContent).not.toContain(problem.message)
  await clickLink('/', main)
  expect(router.state.location.pathname).toBe('/')
})

it('finds published records by their displayed Arabic category in Explore', async () => {
  await open('/explore')
  const article = store
    .getState()
    .articles.find(({ status, category }) => status === 'published' && category === 'energy')
  const outside = store
    .getState()
    .articles.find(({ status, category }) => status === 'published' && category !== 'energy')
  await act(() => i18n.changeLanguage('ar'))
  fireEvent.change(within(container.querySelector('main')).getByRole('searchbox'), {
    target: { value: i18n.t('Energy & Climate', { ns: 'articles' }) },
  })
  expect(container.textContent).toContain(article.title)
  expect(container.textContent).not.toContain(outside.title)
})
