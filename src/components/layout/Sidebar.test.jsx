import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { findMockJournalist } from '../../features/journalists/models/mockJournalists.js'
import Sidebar from './Sidebar.jsx'

function renderSidebar(path) {
  return renderToStaticMarkup(
    <MemoryRouter initialEntries={[path]}>
      <Sidebar />
    </MemoryRouter>,
  )
}

describe('Profile navigation', () => {
  const journalistPath = '/journalists/journalist-001'

  it.each([journalistPath, '/profile'])('shows both profile links with only %s active', (path) => {
    const markup = renderSidebar(path)
    const links = markup.match(/<a\b.*?<\/a>/g)
    const journalist = links.find((link) => link.includes('<span>Journalist Profile</span>'))
    const settings = links.find((link) => link.includes('<span>Profile Settings</span>'))

    expect(findMockJournalist('journalist-001')).toBeDefined()
    expect(journalist).toContain(`href="${journalistPath}"`)
    expect(journalist).toContain('>badge</span>')
    expect(settings).toContain('href="/profile"')
    expect(settings).toContain('>settings</span>')

    const [active, inactive] = path === journalistPath ? [journalist, settings] : [settings, journalist]
    expect(active).toContain('aria-current="page"')
    expect(active).toContain('bg-primary-light')
    expect(inactive).not.toContain('aria-current="page"')
    expect(inactive).not.toContain('bg-primary-light')
  })
})

it('opens My Articles as the active workspace destination', () => {
  const markup = renderSidebar('/my-articles')
  expect(markup).toMatch(/<a[^>]*aria-current="page"[^>]*href="\/my-articles"[^>]*>.*?My Articles/)
})
