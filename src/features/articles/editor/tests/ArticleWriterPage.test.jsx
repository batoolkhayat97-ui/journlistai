// @vitest-environment jsdom
import { configureStore } from '@reduxjs/toolkit'
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { journalistsSlice } from '../../../journalists/models/journalistsSlice.js'
import { currentMockJournalistId } from '../../../../app/mockWorkspace.js'
import { sourcesSlice } from '../../../sources/models/sourcesSlice.js'
import { selectPublishedArticles, selectPublishedArticlesByAuthor } from '../../models/articleSelectors.js'
import { articleSaved, articlesSlice } from '../../models/articlesSlice.js'
import { mockArticles } from '../../models/mockArticles.js'
import MyArticlesPage from '../../views/pages/MyArticlesPage.jsx'
import ArticleWriterPage from '../views/pages/ArticleWriterPage.jsx'
import { formatArticleExport } from '../services/articleExport.js'
import { referenceSchema } from '../models/referenceModel.js'
import { articleEditorPath, writerPath } from '../../../../routes/writerPaths.js'

let root
let container
let router
let store

beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      disconnect() {}
    },
  )
  Object.defineProperties(HTMLDialogElement.prototype, {
    showModal: {
      configurable: true,
      value() {
        this.open = true
      },
    },
    close: {
      configurable: true,
      value() {
        this.open = false
      },
    },
  })
  Object.defineProperties(Range.prototype, {
    getClientRects: { configurable: true, value: () => [] },
    getBoundingClientRect: { configurable: true, value: () => new DOMRect() },
  })
  container = document.createElement('div')
  document.body.append(container)
  root = createRoot(container)
  store = configureStore({
    reducer: {
      articles: articlesSlice.reducer,
      journalists: journalistsSlice.reducer,
      sources: sourcesSlice.reducer,
    },
  })
})

afterEach(async () => {
  await act(async () => root.unmount())
  router?.dispose()
  container.remove()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

async function open(path, services) {
  const Writer = services ? () => <ArticleWriterPage services={services} /> : ArticleWriterPage
  router = createMemoryRouter(
    [
      { path: writerPath, Component: Writer },
      { path: writerPath + '/:articleId', Component: Writer },
      { path: '/my-articles', Component: MyArticlesPage },
    ],
    { initialEntries: [path] },
  )
  await act(async () =>
    root.render(
      <Provider store={store}>
        <RouterProvider router={router} />
      </Provider>,
    ),
  )
}

function control(tag, text) {
  const match = Array.from(container.querySelectorAll(tag)).find((element) => element.textContent.trim() === text)
  expect(match, text).toBeDefined()
  return match
}

const editor = () => container.querySelector('.tiptap').editor

async function click(tag, text) {
  const element = control(tag, text)
  await act(async () => element.click())
}

async function field(label, value) {
  const fieldLabel = Array.from(container.querySelectorAll('label')).find(
    (element) => element.firstChild?.textContent.trim() === label,
  )
  const input = fieldLabel.control ?? fieldLabel.querySelector('select')
  await setField(input, value)
}

async function setField(input, value) {
  await act(async () => {
    Object.getOwnPropertyDescriptor(Object.getPrototypeOf(input), 'value').set.call(input, value)
    input.dispatchEvent(new Event(input.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }))
  })
}

describe('Article Writer workspace', () => {
  it('previews a transcript and adds the demo only on explicit acceptance', async () => {
    await open(writerPath)
    const transcript = container.querySelector('textarea[aria-labelledby="transcript-title"]')
    const generate = control('button', 'Generate Article')
    expect(generate.disabled).toBe(true)
    await setField(transcript, '   ')
    expect(generate.disabled).toBe(true)
    await setField(transcript, 'First interview notes')
    expect(transcript.closest('form').textContent).toContain('3 words')
    await act(async () => editor().commands.insertContent('Existing body'))
    await click('button', 'Generate Article')
    expect(container.textContent).toContain('Generating demo')
    await act(async () => new Promise((resolve) => setTimeout(resolve, 400)))
    expect(container.textContent).toContain('Demo draft preview')
    expect(editor().getText()).toBe('Existing body')
    await click('button', 'Add Demo to Article')
    expect(editor().getText()).toBe('Existing body\n\nFirst interview notes')
    await click('button', 'Clear')
    expect(transcript.value).toBe('')
    expect(generate.disabled).toBe(true)
  })

  it('opens the source drawer and reports unavailable article analyses', async () => {
    await open(writerPath)
    expect(container.querySelector('#editor-sources-title')).toBeNull()
    await click('button', 'Trusted & Banned Sources')
    expect(container.querySelector('dialog[open]').textContent).toContain('Source Governance')
    await click('button', 'Close Sources')
    expect(container.querySelector('dialog[open]')).toBeNull()
    for (const label of ['Headline Attractiveness · Not Analyzed', 'Fact Check', 'Plagiarism']) {
      await click('button', label)
      expect(container.querySelector('dialog[open]').textContent).toContain(
        'Article analysis requires a backend connection.',
      )
      await click('button', 'Close')
    }
  })

  it('toggles demo decorations without changing article content or undo history', async () => {
    await open(writerPath)
    const toggle = 'Highlight Subjectivity'
    await click('button', toggle)
    expect(control('button', toggle).getAttribute('aria-pressed')).toBe('true')
    expect(container.querySelector('[aria-label="Subjectivity analysis"]').textContent).toContain('Not Analyzed')
    await act(async () => editor().commands.insertContent('The council met on Tuesday.'))
    expect(container.querySelector('.subjectivity-range').title).toContain('Objective')
    const content = editor().getJSON()
    await click('button', toggle)
    expect(container.querySelector('.subjectivity-range')).toBeNull()
    expect(editor().getJSON()).toEqual(content)
    await act(async () => editor().commands.undo())
    expect(editor().getText()).toBe('')
    await act(async () => editor().commands.redo())
    await click('button', toggle)
    await act(async () => editor().commands.insertContent(' Additional text.'))
    expect(container.querySelector('.subjectivity-range')).toBeNull()
  })

  it('shows a body placeholder only while the editor is empty', async () => {
    await open(writerPath)
    const placeholder = 'Start writing your article here...'
    expect(container.textContent).toContain(placeholder)
    expect(container.querySelector('.tiptap').getAttribute('aria-placeholder')).toBe(placeholder)
    await act(async () => editor().commands.insertContent('Article text'))
    expect(container.textContent).not.toContain(placeholder)
    await act(async () => editor().commands.clearContent())
    expect(container.textContent).toContain(placeholder)
  })

  it('protects the saved body of a published article while allowing legacy summary-only edits', async () => {
    const [existing, legacy] = mockArticles.filter(({ status }) => status === 'published')
    const body = {
      type: 'doc',
      content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Previously published text' }] }],
    }
    store.dispatch(articleSaved(existing.id, { ...existing, body }))
    const before = store.getState().articles.find(({ id }) => id === existing.id)

    await open(articleEditorPath(existing.id))
    expect(editor().getText()).toBe('Previously published text')
    await act(async () => editor().commands.clearContent())
    await click('button', 'Save Changes')
    expect(container.querySelector('[role=alert]').textContent).toContain('Keep article content')
    expect(store.getState().articles.find(({ id }) => id === existing.id)).toBe(before)
    await act(async () => editor().commands.insertContent('Replacement published text'))
    await click('button', 'Save Changes')
    expect(store.getState().articles.find(({ id }) => id === existing.id)).toMatchObject({
      id: existing.id,
      authorId: existing.authorId,
      status: 'published',
      publishedAt: existing.publishedAt,
    })

    await act(async () => router.navigate(articleEditorPath(legacy.id)))
    await field('Article title', 'Updated legacy headline')
    await click('button', 'Save Changes')
    const savedLegacy = store.getState().articles.find(({ id }) => id === legacy.id)
    expect(savedLegacy).toMatchObject({
      title: 'Updated legacy headline',
      summary: legacy.summary,
      status: 'published',
      publishedAt: legacy.publishedAt,
      body: { type: 'doc', content: [{ type: 'paragraph' }] },
    })
  })

  it('creates a title-only draft, replaces the create URL and saves again without adding another record', async () => {
    await open(writerPath)
    expect(editor().getText()).toBe('')
    expect(container.querySelector('input[placeholder="Untitled article"]').value).toBe('')
    await click('button', 'Save Draft')
    expect(container.querySelector('[role=alert]').textContent).toContain('meaningful')
    await field('Article title', '  A new local draft  ')
    await click('button', 'Save Draft')
    const created = store.getState().articles.at(-1)
    expect(created).toMatchObject({
      title: 'A new local draft',
      category: '',
      status: 'draft',
      authorId: currentMockJournalistId,
    })
    expect(router.state.location.pathname).toBe(articleEditorPath(created.id))
    expect(container.textContent).toContain('Article saved for this session.')
    await click('button', 'Save Draft')
    expect(store.getState().articles).toHaveLength(mockArticles.length + 1)
    expect(store.getState().articles.slice(0, -1)).toEqual(mockArticles)
    await click('a', 'Back to My Articles')
    expect(container.textContent).toContain('A new local draft')
    expect(container.querySelector('a[href="' + articleEditorPath(created.id) + '"]')).toBeTruthy()
    await click('button', 'Export Article')
    expect(container.querySelector('dialog[open]').textContent).toContain('Plain Text')
  })

  it('loads the selected record, saves a formatted body, and preserves published metadata', async () => {
    const original = mockArticles.find(({ status }) => status === 'published')
    await open(articleEditorPath(original.id))
    expect(container.querySelector('input[placeholder="Untitled article"]').value).toBe(original.title)
    expect(editor().getText()).toBe('')
    await act(async () => editor().commands.insertContent('Two words'))
    await click('button[aria-label="Heading 2"]', 'H2')
    expect(container.querySelector('.tiptap h2').textContent).toBe('Two words')
    expect(container.textContent).toContain('2 words')
    await click('button', 'Save Changes')
    const saved = store.getState().articles.find(({ id }) => id === original.id)
    expect(saved).toMatchObject({ ...original, updatedAt: expect.any(String) })
    expect(saved.body.content[0]).toMatchObject({ type: 'heading', attrs: { level: 2 } })
    expect(store.getState().articles.filter(({ id }) => id !== original.id)).toEqual(
      mockArticles.filter(({ id }) => id !== original.id),
    )
    await act(async () => router.navigate(articleEditorPath('missing')))
    expect(container.textContent).toContain('Article not found')
    expect(container.querySelector('.tiptap')).toBeNull()
  })

  it('blocks leaving until the editor changes are saved or explicitly discarded', async () => {
    await open(writerPath)
    await field('Article title', 'Unsaved headline')
    expect(container.textContent).toContain('Unsaved changes')
    await click('a', 'Back to My Articles')
    expect(container.querySelector('dialog[open]').textContent).toContain('Leave with unsaved changes?')
    await click('button', 'Cancel')
    expect(router.state.location.pathname).toBe(writerPath)
    expect(container.querySelector('input[placeholder="Untitled article"]').value).toBe('Unsaved headline')
    await click('a', 'Back to My Articles')
    await click('button', 'Discard and Leave')
    expect(router.state.location.pathname).toBe('/my-articles')
    expect(store.getState().articles).toHaveLength(mockArticles.length)
  })

  it('blocks invalid publication and publishes the latest editor content through the shared selectors', async () => {
    await open(writerPath)
    await field('Article title', 'Latest published headline')
    await click('button', 'Publish')
    expect(container.querySelector('[role=alert]').textContent).toContain('category')
    await field('Category', 'policy')
    await click('button', 'Publish')
    expect(container.querySelector('[role=alert]').textContent).toContain('article content')
    await act(async () => editor().commands.insertContent('Current editor body'))
    await click('button', 'Publish')
    await click('button', 'Simulate Publishing')
    const published = store.getState().articles.at(-1)
    expect(published).toMatchObject({
      status: 'published',
      title: 'Latest published headline',
      publishedAt: expect.any(String),
    })
    expect(selectPublishedArticles(store.getState())).toContain(published)
    expect(selectPublishedArticlesByAuthor(store.getState(), currentMockJournalistId)).toContain(published)
    expect(formatArticleExport(published, 'txt')).toContain('Current editor body')
    expect(control('button', 'Publish').disabled).toBe(true)
  })

  it('adds, edits and removes a reference without losing the association during unrelated edits', async () => {
    await open(writerPath)
    await field('Article title', 'Citation test')
    await act(async () => editor().commands.setContent('<p>First paragraph</p><p>Second paragraph</p>'))
    await click('summary', 'References and Citations (0)')
    await click('button', 'Add Reference')
    await field('Reference title', 'Source title')
    await field('Reference URL', 'https://example.com/report')
    await click('button', 'Save Reference')
    await act(async () => editor().commands.setTextSelection(6))
    await click('button', 'Cite')
    expect(container.querySelector('.tiptap sup').textContent).toBe('[1]')
    const referenceId = container.querySelector('.tiptap sup').dataset.citation
    await click('button', 'Edit')
    await field('Reference title', 'Updated source title')
    await click('button', 'Save Reference')
    await act(async () => editor().commands.insertContentAt(editor().state.doc.content.size - 1, ' added'))
    expect(container.querySelector('.tiptap sup').dataset.citation).toBe(referenceId)
    await click('button', 'Save Draft')
    const draft = store.getState().articles.at(-1)
    expect(draft.references[0]).toMatchObject({ id: referenceId, title: 'Updated source title' })
    expect(formatArticleExport(draft, 'md')).toContain('[Updated source title](<https://example.com/report>)')
    expect(formatArticleExport(draft, 'md')).toContain('First[1] paragraph')
    await click('button', 'Remove')
    await click('button', 'Remove Reference')
    expect(container.querySelector('.tiptap sup')).toBeNull()
    expect(container.textContent).toContain('References (0)')
  })

  it('accepts and dismisses demo suggestions and rejects a stale selection', async () => {
    await open(writerPath)
    await act(async () =>
      editor().commands.setContent({
        type: 'doc',
        content: ['First  sentence.', 'Second paragraph.'].map((text) => ({
          type: 'paragraph',
          content: [{ type: 'text', text }],
        })),
      }),
    )
    await act(async () => editor().commands.setTextSelection({ from: 1, to: 17 }))
    await click('button', 'Rewrite for clarity')
    expect(container.textContent).toContain('Preparing demo suggestion')
    await act(async () => new Promise((resolve) => setTimeout(resolve, 400)))
    await click('button', 'Apply to Article')
    expect(editor().getText()).toBe('First sentence.\n\nSecond paragraph.')
    expect(container.textContent).toContain('Suggestion applied.')

    await setField(
      container.querySelector('textarea[aria-label="Message to AI Assistant"]'),
      'Help me start a lead',
    )
    await act(async () =>
      container.querySelector('textarea[aria-label="Message to AI Assistant"]').form.requestSubmit(),
    )
    await act(async () => new Promise((resolve) => setTimeout(resolve, 400)))
    expect(container.textContent).toContain('Help me start a lead')
    await click('button', 'Regenerate')
    await act(async () => new Promise((resolve) => setTimeout(resolve, 400)))
    await act(async () => editor().commands.insertContent('Changed. '))
    await click('button', 'Apply to Article')
    expect(container.textContent).toContain('The article or selection changed.')
    expect(editor().getText()).not.toContain('Describe what happened')
    await click('button', 'Dismiss suggestion')
    expect(container.textContent).toContain('Suggestion dismissed.')
  })
})

it('rejects banned subdomains in manually entered references', () => {
  const schema = referenceSchema([{ policy: 'banned', domain: 'example.com' }])
  const values = { title: 'Report', author: '', locator: '' }
  expect(schema.safeParse({ ...values, url: 'https://reports.example.com/a' }).success).toBe(false)
  expect(schema.safeParse({ ...values, url: 'file:///example.com' }).success).toBe(false)
  expect(schema.safeParse({ ...values, url: 'https://otherexample.com/a' }).success).toBe(true)
})

it('escapes literal block syntax while preserving intentional Markdown formatting', () => {
  const paragraph = (text) => ({ type: 'paragraph', content: [{ type: 'text', text }] })
  const body = {
    type: 'doc',
    content: [
      paragraph('# Literal heading'),
      paragraph('1. Literal numbered line'),
      paragraph('- Literal bullet'),
      paragraph('---'),
      paragraph('==='),
      paragraph('    Indented prose'),
      { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'Real heading' }] },
      { type: 'bulletList', content: [{ type: 'listItem', content: [paragraph('Real list item')] }] },
      { type: 'paragraph', content: [{ type: 'text', text: 'Bold prose', marks: [{ type: 'bold' }] }] },
    ],
  }
  const article = { title: 'Export', body }
  const markdown = formatArticleExport(article, 'md')
  for (const literal of [
    '\\# Literal heading',
    '1\\. Literal numbered line',
    '\\- Literal bullet',
    '\\-\\-\\-',
    '\\=\\=\\=',
    '&#32;&#32;&#32;&#32;Indented prose',
  ]) {
    expect(markdown).toContain(literal)
  }
  expect(markdown).toContain('## Real heading\n\n- Real list item\n\n**Bold prose**')
  expect(formatArticleExport(article, 'txt')).toContain('1. Literal numbered line')
})

it('substitutes writer capabilities and ignores a canceled transcript result', async () => {
  const pending = Promise.withResolvers()
  const generateDraft = vi
    .fn()
    .mockReturnValueOnce(pending.promise)
    .mockResolvedValueOnce('Replacement transcript draft')
  const requestSuggestion = vi.fn().mockResolvedValue('Replacement assistant suggestion')
  await open(writerPath, { generateDraft, requestSuggestion })

  const transcript = container.querySelector('textarea[aria-labelledby="transcript-title"]')
  const generateButton = control('button', 'Generate Article')
  await setField(transcript, 'First transcript')
  await act(() => generateButton.click())
  const [{ transcript: first, articleId }, { signal }] = generateDraft.mock.calls[0]
  expect(first).toBe('First transcript')
  expect(articleId).toEqual(expect.any(String))
  await setField(transcript, 'Updated transcript')
  expect(signal.aborted).toBe(true)
  await act(async () => pending.resolve('Stale draft'))
  expect(container.textContent).not.toContain('Stale draft')
  await act(async () => generateButton.click())
  expect(container.textContent).toContain('Replacement transcript draft')
  expect(editor().getText()).toBe('')

  const prompt = container.querySelector('textarea[aria-label="Message to AI Assistant"]')
  await setField(prompt, 'Suggest a lead')
  await act(async () => prompt.form.requestSubmit())
  expect(requestSuggestion).toHaveBeenCalledExactlyOnceWith(
    expect.objectContaining({ articleId, mode: 'chat', prompt: 'Suggest a lead' }),
    { signal: expect.any(AbortSignal) },
  )
  expect(container.textContent).toContain('Replacement assistant suggestion')
  await click('button', 'Apply to Article')
  expect(editor().getText()).toBe('Replacement assistant suggestion')
})
