import { renderToStaticMarkup } from 'react-dom/server'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { expect, it, vi } from 'vitest'
import AppLayout from '../../../components/layout/AppLayout.jsx'
import PublicLayout from '../../../components/layout/PublicLayout.jsx'
import { router as routes } from '../../../routes/router.jsx'
import LandingPage from '../views/pages/LandingPage.jsx'

vi.mock('react-router-dom', async (importOriginal) => ({
  ...(await importOriginal()),
  createBrowserRouter: (routeConfig) => routeConfig,
}))

const publicLayout = routes.find(({ element }) => element?.type === PublicLayout)

async function renderPublicRoute(path) {
  const match = publicLayout.children.find((route) => route.path === path)
  const resolvedRoute = { path, ...(await match.lazy()) }
  const memoryRouter = createMemoryRouter([{ ...publicLayout, children: [resolvedRoute] }], {
    initialEntries: [path],
  })
  return renderToStaticMarkup(<RouterProvider router={memoryRouter} />)
}

it('renders the landing page within a single public header and footer', async () => {
  const landingRoute = publicLayout.children.find(({ path }) => path === '/')
  expect((await landingRoute.lazy()).Component).toBe(LandingPage)
  const markup = await renderPublicRoute('/')
  expect(markup.match(/<header[^>]+sticky/g)).toHaveLength(1)
  expect(markup.match(/<footer/g)).toHaveLength(1)
  expect(markup).toContain('Intelligent Journalism.')
  expect(markup).toContain('Powered by AI.')
  expect(markup).not.toContain('Workspace navigation')
  expect(markup).toMatch(/href="\/register"[^>]*>Get Started/)
  expect(markup).toMatch(/href="\/login"[^>]*>.*?Log In/)
})

it.each(['/', '/login', '/register'])('links to home and landing sections from %s', async (path) => {
  const markup = await renderPublicRoute(path)
  expect(markup).toMatch(/href="\/"[^>]*>Home/)
  for (const [anchor, label] of [
    ['features', 'Features'],
    ['how-it-works', 'How It Works'],
    ['about-us', 'About Us'],
  ]) {
    expect(markup).toMatch(new RegExp(`href="/#${anchor}"[^>]*>${label}`))
  }
  expect(markup).toContain('Privacy Policy (unavailable)')
})

it('provides all workflow panels, section targets, and required feature headings', async () => {
  const markup = await renderPublicRoute('/')
  const hashes = [...markup.matchAll(/href="\/#([^"]+)"/g)].map(([, hash]) => hash)
  for (const hash of new Set(hashes)) expect(markup).toContain(`id="${hash}"`)
  for (const title of [
    'AI Writing Assistant',
    'Article Editor',
    'Fact-Checking',
    'Trusted Sources',
    'Citations and References',
    'How Journalist AI Works',
    'AI-Assisted Article Creation',
    'Intelligent Fact-Checking',
    'Trending News Discovery',
    'Trusted and Banned Sources',
    'Article Management',
    'Citation Management',
    'Article and Journalist Search',
    'Journalists decide what gets published',
  ])
    expect(markup).toContain(`>${title}</`)
  expect(markup).toContain('Illustrative Previews')
  expect(markup).toContain('Planned Features')
})

it('preserves the registered workspace routes under AppLayout', () => {
  const workspace = routes.find(({ Component }) => Component === AppLayout)
  expect(workspace.children.map(({ path }) => path)).toEqual([
    '/ai-article-writer',
    '/ai-article-writer/:articleId',
    '/admin',
    '/profile',
    '/explore',
    '/dashboard',
    '/articles/:articleId',
    '/my-articles',
    '/journalists/:id',
    '/sources',
    '/trending',
  ])
})
