import { journalistsSlice } from '../models/journalistsSlice.js'
import { configureStore } from '@reduxjs/toolkit'
import { Provider } from 'react-redux'
import { articlesSlice, mockArticlePublished } from '../../articles/models/articlesSlice.js'
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import JournalistProfilePage from '../views/pages/JournalistProfilePage.jsx'
import PublishedArticles from '../views/components/PublishedArticles.jsx'

function createArticleStore() {
  return configureStore({ reducer: { articles: articlesSlice.reducer, journalists: journalistsSlice.reducer } })
}

function renderJournalist(id, store = createArticleStore()) {
  return renderToStaticMarkup(
    <Provider store={store}>
      <MemoryRouter initialEntries={[`/journalists/${id}`]}>
        <Routes>
          <Route path="/journalists/:id" element={<JournalistProfilePage />} />
        </Routes>
      </MemoryRouter>
    </Provider>,
  )
}

describe('Journalist Profile', () => {
  it('renders the read-only journalist and their articles by stable ID without visitor account state', () => {
    const markup = renderJournalist('journalist-001')

    expect(markup).toContain('Eleanor Vance')
    expect(markup).toContain('6 Published Articles')
    expect(markup).toContain('Offshore Wind Grid Interconnects')
    expect(markup).toContain('Search published articles')
    expect(markup).not.toContain('Edit Profile')
    expect(markup).not.toContain('href="/profile')
  })

  it('shows a newly published draft from the same shared workspace state', () => {
    const store = createArticleStore()
    const id = 'journalist-001'
    const draft = store.getState().articles.find(({ status }) => status === 'draft')
    expect(renderJournalist(id, store)).not.toContain(draft.title)
    store.dispatch(mockArticlePublished(draft.id))
    const markup = renderJournalist(id, store)
    expect(markup).toContain('7 Published Articles')
    expect(markup).toContain(draft.title)
  })

  it.each(['unknown', 'eleanorvance', 'constructor'])('shows a missing profile for %s', (id) => {
    const markup = renderJournalist(id)

    expect(markup).toContain('Journalist not found')
    expect(markup).not.toContain('Published Articles')
  })

  it('shows an empty feed when the journalist has zero published articles', () => {
    const markup = renderToStaticMarkup(
      <PublishedArticles articles={[]} author="Eleanor Vance" initials="EV" title="Editor" />,
    )

    expect(markup).toContain('0 Articles')
    expect(markup).toContain('No published articles yet')
  })
})

it.each(['data:text/html,test', 'https://user:secret@example.org'])('omits unsafe public links', (website) => {
  const store = createArticleStore()
  store.dispatch(journalistsSlice.actions.journalistSaved({ id: 'journalist-001', website }))
  expect(renderJournalist('journalist-001', store)).not.toContain(website)
})
