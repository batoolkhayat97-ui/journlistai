// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import i18n from '../../../i18n/config.js'
import { demoNewsServices } from '../services/mockNewsService.js'
import TrendingNewsPage from '../views/pages/TrendingNewsPage.jsx'

afterEach(() => {
  cleanup()
  vi.resetAllMocks()
})

const t = i18n.getFixedT('en', 'news')

it('shows refresh pending, recovery feedback and a dismiss action', async () => {
  const refreshFeed = vi.fn()
  const services = { ...demoNewsServices, refreshFeed }
  let finish
  refreshFeed.mockReturnValueOnce(
    new Promise((resolve) => {
      finish = resolve
    }),
  )
  render(
    <MemoryRouter>
      <TrendingNewsPage services={services} />
    </MemoryRouter>,
  )
  const refresh = screen.getByRole('button', { name: /refresh/i })
  fireEvent.click(refresh)
  expect(refresh.disabled).toBe(true)
  fireEvent.click(refresh)
  expect(refreshFeed).toHaveBeenCalledOnce()

  await act(async () => finish([]))
  expect(refresh.disabled).toBe(false)
  expect(screen.getByText(t('refreshSuccess'))).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: t('dismissMessage') }))
  expect(screen.queryByText(t('refreshSuccess'))).toBeNull()

  refreshFeed.mockRejectedValueOnce(new Error('Mock refresh failed'))
  fireEvent.click(refresh)
  expect(await screen.findByText(t('refreshFailure'))).toBeTruthy()
  expect(refresh.disabled).toBe(false)
})
