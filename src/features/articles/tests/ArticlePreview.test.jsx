import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import ArticlePreview from '../views/components/ArticlePreview.jsx'

const article = { title: 'An editorial article', summary: 'The saved summary', category: 'policy' }
const text = (value) => ({ type: 'text', text: value })
const paragraph = (...content) => ({ type: 'paragraph', content })

it('renders structured article content and safely displays citation references', () => {
  const body = {
    type: 'doc',
    content: [
      { type: 'heading', attrs: { level: 2 }, content: [text('Background')] },
      { type: 'heading', attrs: { level: 3 }, content: [text('Details')] },
      paragraph(
        { ...text('Styled text'), marks: [{ type: 'bold' }, { type: 'italic' }, { type: 'underline' }] },
        { type: 'citation', attrs: { referenceId: 'report', number: 99 } },
        { type: 'hardBreak' },
        text('<img src=x onerror=alert(1)>'),
      ),
      { type: 'blockquote', content: [paragraph(text('Quoted text'))] },
      { type: 'bulletList', content: [{ type: 'listItem', content: [paragraph(text('List item'))] }] },
    ],
  }
  const references = [
    {
      id: 'report',
      number: 1,
      title: 'Report',
      url: 'https://example.com/report',
      author: 'A. Writer',
      locator: 'Page 2',
    },
    { id: 'invalid', number: 2, title: 'Invalid source', url: 'javascript:alert(1)' },
  ]
  const markup = renderToStaticMarkup(
    <ArticlePreview article={{ ...article, body, references }} author="Journalist" />,
  )

  expect(markup).toContain('<h2>Background</h2><h3>Details</h3>')
  expect(markup).toContain('<u><em><strong>Styled text</strong></em></u>')
  expect(markup).toContain('aria-label="Citation 1">[1]</sup><br/>')
  expect(markup).toContain('&lt;img src=x onerror=alert(1)&gt;')
  expect(markup).toContain('<blockquote><p>Quoted text</p></blockquote>')
  expect(markup).toContain('<ul><li><p>List item</p></li></ul>')
  expect(markup).toContain('href="https://example.com/report"')
  expect(markup).toContain('A. Writer · Page 2')
  expect(markup).toContain('<bdi>Invalid source</bdi>')
  expect(markup).not.toContain('javascript:')
})

it.each([undefined, { type: 'doc', content: [{ type: 'paragraph' }] }])(
  'preserves the summary-only preview for legacy mock articles (%j)',
  (body) => {
    const markup = renderToStaticMarkup(<ArticlePreview article={{ ...article, body }} author="Journalist" />)
    expect(markup).toContain('The saved summary')
    expect(markup).not.toContain('article-prose')
    expect(markup).not.toContain('References')
  },
)
