// @vitest-environment jsdom
import { configureStore } from '@reduxjs/toolkit'
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import Sidebar from '../../../components/layout/Sidebar.jsx'
import { articleSaved, articlesSlice, mockArticlePublished } from '../../articles/models/articlesSlice.js'
import ExplorePlatformPage from '../../explore/views/pages/ExplorePlatformPage.jsx'
import JournalistProfilePage from '../../journalists/views/pages/JournalistProfilePage.jsx'
import { journalistsSlice, saveMockJournalist } from '../../journalists/models/journalistsSlice.js'
import { deleteMockJournalist } from '../controllers/journalistDeletion.js'
import { mockJournalists } from '../../journalists/models/mockJournalists.js'
import { currentMockJournalistId } from '../../../app/mockWorkspace.js'
import AdminDashboardPage from '../views/pages/AdminDashboardPage.jsx'
import { createJournalistSchema } from '../models/journalistSchema.js'

const profile = {
  fullName: 'Maya Karim',
  email: 'maya@example.org',
  title: 'Policy Editor',
  organization: 'City Desk',
  bio: 'Reports on urban policy.',
}
let container
let root
let store

beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  container = document.body.appendChild(document.createElement('div'))
  root = createRoot(container)
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true
  }
  HTMLDialogElement.prototype.close = function () {
    this.open = false
  }
  vi.stubGlobal('localStorage', { setItem: vi.fn() })
  vi.stubGlobal('sessionStorage', { setItem: vi.fn() })
})

afterEach(async () => {
  await act(() => root.unmount())
  container.remove()
  vi.unstubAllGlobals()
})

async function render({ journalists = mockJournalists, articles, path = '/admin' } = {}) {
  store = configureStore({
    reducer: { articles: articlesSlice.reducer, journalists: journalistsSlice.reducer },
    preloadedState: { journalists, ...(articles && { articles }) },
  })
  await act(() =>
    root.render(
      <Provider store={store}>
        <MemoryRouter initialEntries={[path]}>
          <Sidebar />
          <Routes>
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="/explore" element={<ExplorePlatformPage />} />
            <Route path="/journalists/:id" element={<JournalistProfilePage />} />
          </Routes>
        </MemoryRouter>
      </Provider>,
    ),
  )
}

const button = (label, scope = container) =>
  [...scope.querySelectorAll('button')].find(
    (item) =>
      (item.getAttribute('aria-label') ??
        [...item.childNodes]
          .filter((node) => node.nodeType === Node.TEXT_NODE || node.getAttribute('aria-hidden') !== 'true')
          .map((node) => node.textContent)
          .join('')
          .trim()) === label,
  )
const click = (element) => act(() => element.click())
const text = () => container.textContent

async function setField(selector, value) {
  const input = container.querySelector(selector)
  await act(() => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, value)
    input.dispatchEvent(new Event('input', { bubbles: true }))
  })
}

it('renders the active admin navigation, metrics and search controls, and updates the published count', async () => {
  await render({ articles: [] })
  expect(container.querySelector('a[href="/admin"]').getAttribute('aria-current')).toBe('page')
  expect(container.querySelector('h1').textContent).toBe('Admin Dashboard')
  expect([...container.querySelectorAll('dd')].map((item) => item.textContent)).toEqual(['1', '0'])
  await act(() => {
    store.dispatch(articleSaved('example', { title: 'Test' }))
    store.dispatch(mockArticlePublished('example'))
  })
  expect([...container.querySelectorAll('dd')].map((item) => item.textContent)).toEqual(['1', '1'])
  expect(button('Delete Eleanor Vance').disabled).toBe(true)
  expect(text()).toContain('currently selected in the mock workspace')
})

it('searches all four fields case-insensitively, resets pagination, and shows empty results', async () => {
  const journalists = Array.from({ length: 10 }, (_, index) => ({
    ...profile,
    id: 'test-' + index,
    fullName: 'Reporter ' + index,
    email: 'reporter' + index + '@example.org',
  }))
  await render({ journalists, articles: [] })
  expect(container.querySelectorAll('tbody tr')).toHaveLength(8)
  await click(button('Next page'))
  expect(container.querySelectorAll('tbody tr')).toHaveLength(2)
  expect(text()).toContain('Page 2 of 2')
  for (const [query, count] of [
    ['  REPORTER 1 ', 1],
    ['REPORTER9@', 1],
    ['POLICY', 10],
    ['CITY DESK', 10],
    ['missing', 0],
  ]) {
    await setField('input[type="search"]', query)
    expect(text()).toContain(count + ' of 10 journalists · Page 1')
  }
  expect(text()).toContain('No matching journalists')
})

it('offers a creation action when the directory is empty', async () => {
  await render({ journalists: [], articles: [] })
  expect(text()).toContain('No journalists yet')
  expect(button('Add Journalist').disabled).toBe(false)
})

it('validates required fields, email and duplicate email for directory fields', () => {
  const existing = [{ ...profile, id: 'existing' }]
  const schema = createJournalistSchema(existing)
  const fields = { ...profile, email: 'new@example.org' }
  expect(schema.safeParse(fields).success).toBe(true)
  const invalid = schema.safeParse({ ...fields, fullName: '', title: '', email: 'wrong' })
  expect(invalid.error.issues.map(({ path }) => path[0])).toEqual(
    expect.arrayContaining(['fullName', 'title', 'email']),
  )
  expect(schema.safeParse({ ...fields, email: ' MAYA@EXAMPLE.ORG ' }).error.issues[0].path).toEqual(['email'])
  expect(createJournalistSchema(existing, 'existing').safeParse(profile).success).toBe(true)
  expect(createJournalistSchema(existing, 'another').safeParse(profile).success).toBe(false)
})

it('creates a directory record without collecting credentials and updates the public profile and Explore', async () => {
  const existing = { ...mockJournalists[0], email: 'editor@example.org' }
  await render({ journalists: [existing] })
  await click(button('Add Journalist'))
  expect(text()).toContain('No real authentication account is created.')
  expect(
    container.querySelector('dialog form input[type="password"], dialog form input[autocomplete="new-password"]'),
  ).toBeNull()
  for (const [name, value] of Object.entries({
    fullName: profile.fullName,
    email: existing.email.toUpperCase(),
    title: profile.title,
  }))
    await setField(`input[name="${name}"]`, value)
  await click(button('Add Journalist', container.querySelector('dialog')))
  expect(text()).toContain('This email is already used by another journalist.')
  expect(store.getState().journalists).toHaveLength(1)
  await setField('input[name="email"]', profile.email)
  await click(button('Add Journalist', container.querySelector('dialog')))
  expect(text()).toContain('Journalist added.')
  expect(text()).toContain('2 of 2 journalists')
  const created = store.getState().journalists.at(-1)
  expect(created.id).toMatch(/^journalist-/)
  expect(created.id).not.toBe(currentMockJournalistId)
  expect(Object.keys(created)).not.toContain('password')
  expect(localStorage.setItem).not.toHaveBeenCalled()
  expect(sessionStorage.setItem).not.toHaveBeenCalled()
  await click(button('Add Journalist'))
  expect(container.querySelector('input[name="fullName"]').value).toBe('')
  await click(button('Cancel', container.querySelector('dialog')))
  await click(container.querySelector(`a[href="/journalists/${created.id}"]`))
  expect(text()).toContain(profile.fullName)
  expect(text()).toContain('0 Published Articles')
  expect(text()).not.toContain(profile.email)
  await click(container.querySelector('a[href="/explore"]'))
  await click([...container.querySelectorAll('button')].find((item) => item.textContent.startsWith('Journalists')))
  expect(text()).toContain(profile.fullName)
  expect(text()).not.toContain(profile.email)
})

it('loads the selected record into edit, preserves its ID and all articles, and updates both public pages', async () => {
  await render()
  const originalArticles = store.getState().articles
  const another = { ...profile, id: 'another' }
  await act(() => store.dispatch(saveMockJournalist(undefined, another)))
  const second = store.getState().journalists.at(-1)
  await click(button('Edit Eleanor Vance'))
  const dialog = container.querySelector('dialog')
  expect(dialog.querySelector('input[name="fullName"]').value).toBe('Eleanor Vance')
  expect(dialog.querySelector('input[name="password"]')).toBeNull()
  await setField('input[name="fullName"]', 'Eleanor Vale')
  await setField('input[name="email"]', 'eleanor@example.org')
  await click(button('Save Changes', dialog))
  expect(text()).toContain('Journalist updated.')
  expect(store.getState().journalists[0]).toMatchObject({ id: currentMockJournalistId, fullName: 'Eleanor Vale' })
  expect(store.getState().journalists[1]).toBe(second)
  expect(store.getState().articles).toBe(originalArticles)
  await click(container.querySelector('tbody a'))
  expect(text()).toContain('Eleanor Vale')
  expect(text()).not.toContain('eleanor@example.org')
  await click(container.querySelector('a[href="/explore"]'))
  expect(text()).toContain('Eleanor Vale')
})

it('cancels deletion, deletes only the selected eligible record, and preserves articles and protected records', async () => {
  const eligible = { ...profile, id: 'eligible' }
  const author = { ...profile, fullName: 'Amir Khan', email: 'amir@example.org', id: 'author' }
  await render({
    journalists: [...mockJournalists, eligible, author],
    articles: [{ id: 'draft', authorId: author.id, status: 'draft' }],
  })
  const before = store.getState()
  expect(button('Delete Amir Khan').disabled).toBe(true)
  expect(text()).toContain('This journalist has associated articles.')
  for (const id of [author.id, currentMockJournalistId, 'unknown']) {
    expect(store.dispatch(deleteMockJournalist(id)).error).toBeTruthy()
  }
  await click(button('Delete Maya Karim'))
  const dialog = container.querySelector('dialog')
  expect(dialog.textContent).toContain('Maya Karim')
  await click(button('Cancel', dialog))
  expect(store.getState()).toBe(before)
  await click(button('Delete Maya Karim'))
  await click(button('Delete Journalist', container.querySelector('dialog')))
  expect(text()).toContain('Journalist deleted.')
  expect(store.getState().journalists).toEqual([...mockJournalists, author])
  expect(store.getState().articles).toBe(before.articles)
  expect(text()).toContain('2 of 2 journalists')
})

it('rejects duplicate saves at dispatch time and generates distinct stable IDs', async () => {
  await render()
  await act(() => {
    expect(store.dispatch(saveMockJournalist(undefined, profile)).success).toBe(true)
    expect(
      store.dispatch(saveMockJournalist(undefined, { ...profile, email: 'MAYA@example.org' })).error,
    ).toBeTruthy()
    expect(store.dispatch(saveMockJournalist(currentMockJournalistId, profile)).error).toBeTruthy()
    expect(store.dispatch(saveMockJournalist('unknown', profile)).error).toBeTruthy()
    expect(store.dispatch(saveMockJournalist(undefined, { ...profile, email: 'other@example.org' })).success).toBe(
      true,
    )
  })
  const ids = store.getState().journalists.map(({ id }) => id)
  expect(ids).toHaveLength(3)
  expect(new Set(ids).size).toBe(3)
  await act(() => store.dispatch(saveMockJournalist(ids[1], { ...profile, title: 'Senior Editor' })))
  expect(store.getState().journalists.map(({ id }) => id)).toEqual(ids)
})
