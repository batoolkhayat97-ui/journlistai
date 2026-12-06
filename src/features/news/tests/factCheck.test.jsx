// @vitest-environment jsdom
import { configureStore } from '@reduxjs/toolkit'
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { articlesSlice } from '../../articles/models/articlesSlice.js'
import DashboardPage from '../../dashboard/views/pages/DashboardPage.jsx'
import { journalistsSlice } from '../../journalists/models/journalistsSlice.js'
import { sourcesSlice } from '../../sources/models/sourcesSlice.js'
import { demoNewsServices, getDemoNews, requestDemoFactCheck } from '../services/mockNewsService.js'
import NewsDialogs from '../views/components/NewsDialogs.jsx'
import TrendingNewsPage from '../views/pages/TrendingNewsPage.jsx'

const [featured, regular] = getDemoNews()
const request = vi.fn(requestDemoFactCheck)
const services = { ...demoNewsServices, checkArticle: request }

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
  vi.resetAllMocks()
})

function renderPage(element, records = []) {
  const store = configureStore({
    reducer: {
      articles: articlesSlice.reducer,
      journalists: journalistsSlice.reducer,
      sources: sourcesSlice.reducer,
    },
    preloadedState: { sources: { records } },
  })
  render(
    <MemoryRouter>
      <Provider store={store}>{element}</Provider>
    </MemoryRouter>,
  )
}

const modal = () => screen.getByRole('dialog', { name: 'Fact-Check Results' })
const check = (article) =>
  fireEvent.click(screen.getByRole('button', { name: `Fact-Check (demo) for ${article.headline}` }))
const dismiss = () => fireEvent.click(modal())
const resultFor = (article, verdict) => ({
  articleId: article.id,
  status: 'completed',
  simulated: true,
  verdict,
  reliabilityScore: null,
})

it.each([
  ['featured news card', <TrendingNewsPage services={services} />, featured],
  ['regular news card', <TrendingNewsPage services={services} />, regular],
  ['Dashboard card', <DashboardPage newsServices={services} />, regular],
])('checks the selected story from the %s', async (_, page, article) => {
  renderPage(page)
  check(article)
  expect(request).toHaveBeenCalledExactlyOnceWith(article.id)
  expect(within(modal()).getByText('Checking…')).toBeTruthy()
  expect(within(modal()).getByRole('heading', { name: article.headline })).toBeTruthy()
  expect(within(modal()).getByText(article.publisher)).toBeTruthy()
  expect(modal().querySelector('time').dateTime).toBe(article.publishedAt)
  expect(await within(modal()).findByText('Not Verified')).toBeTruthy()
  expect(within(modal()).getByText('N/A')).toBeTruthy()
  expect(within(modal()).getByText('No actual AI verification has been performed.')).toBeTruthy()
  expect(within(modal()).getByText(/No verification evidence is available/)).toBeTruthy()
  expect(within(modal()).queryByRole('link', { name: 'View Source' })).toBeNull()
})

it('shows failure and supports a fresh retry after dismissal', async () => {
  request.mockRejectedValueOnce(new Error('Simulation failed'))
  renderPage(<TrendingNewsPage services={services} />)
  check(featured)
  await within(modal()).findByRole('alert')
  expect(within(modal()).getByRole('alert').textContent).toContain('Request failed')
  dismiss()
  expect(screen.queryByRole('dialog')).toBeNull()

  check(featured)
  expect(within(modal()).getByText('Checking…')).toBeTruthy()
  expect(await within(modal()).findByText('Not Verified')).toBeTruthy()
  expect(request).toHaveBeenCalledTimes(2)
})

it('reuses an in-flight request and ignores a result after opening another story', async () => {
  const slow = Promise.withResolvers()
  const fast = Promise.withResolvers()
  request.mockReturnValueOnce(slow.promise).mockReturnValueOnce(fast.promise)
  renderPage(<TrendingNewsPage services={services} />)
  check(featured)
  dismiss()
  check(featured)
  expect(request).toHaveBeenCalledExactlyOnceWith(featured.id)
  dismiss()

  check(regular)
  await act(async () => fast.resolve(resultFor(regular, 'Current result')))
  expect(within(modal()).getByText('Current result')).toBeTruthy()
  await act(async () => slow.resolve(resultFor(featured, 'Outdated result')))
  expect(within(modal()).queryByText('Outdated result')).toBeNull()
  expect(within(modal()).getByRole('heading', { name: regular.headline })).toBeTruthy()
})

it('opens the same story preview and reuses the pending request from that preview', async () => {
  const pending = Promise.withResolvers()
  request.mockReturnValueOnce(pending.promise)
  renderPage(<DashboardPage newsServices={services} />)
  check(regular)
  fireEvent.click(within(modal()).getByRole('button', { name: 'View Full Article' }))
  const details = screen.getByRole('dialog', { name: regular.headline })
  expect(within(details).getByText(regular.summary)).toBeTruthy()
  fireEvent.click(within(details).getByRole('button', { name: /Fact-Check/ }))
  expect(request).toHaveBeenCalledExactlyOnceWith(regular.id)
  dismiss()
  await act(async () => pending.resolve(resultFor(regular, 'Late response')))
  expect(screen.queryByRole('dialog')).toBeNull()
})

it('renders supplied evidence and excludes banned domains and invalid links', () => {
  renderPage(
    <NewsDialogs
      dialog={{
        article: featured,
        result: {
          articleId: featured.id,
          status: 'completed',
          verdict: 'Inconclusive',
          reliabilityScore: 0,
          simulated: false,
          evidenceSources: [
            { id: 'a', name: 'Linked evidence', url: 'https://evidence.example.org/report' },
            { id: 'b', name: 'Unlinked evidence', url: 'javascript:example()' },
            { id: 'c', name: 'Banned evidence', url: 'https://wire.blocked.example.org/report' },
          ],
        },
      }}
    />,
    [
      { domain: 'blocked.example.org', policy: 'banned' },
      { domain: 'trusted.example.org', name: 'Directory membership alone', policy: 'trusted' },
    ],
  )
  const content = within(modal())
  expect(content.getByText('0%')).toBeTruthy()
  expect(content.getByText('Linked evidence')).toBeTruthy()
  expect(content.getByText('Unlinked evidence')).toBeTruthy()
  expect(content.getByRole('link', { name: 'View Source' }).href).toBe('https://evidence.example.org/report')
  expect(content.queryByText('Banned evidence')).toBeNull()
  expect(content.queryByText('Directory membership alone')).toBeNull()
})
