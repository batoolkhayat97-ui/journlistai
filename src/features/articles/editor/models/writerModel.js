import { articleCategories } from '../../models/articleCategories.js'

export const articleBodyPlaceholder = 'Start writing your article here...'

export function articleDraft(article) {
  return {
    title: article?.title ?? '',
    summary: article?.summary ?? '',
    category: article?.category ?? '',
    body: article?.body ?? { type: 'doc', content: [{ type: 'paragraph' }] },
    references: article?.references ?? [],
  }
}

export function textDocument(text) {
  return {
    type: 'doc',
    content: text.split(/\r?\n/).map((line) => ({
      type: 'paragraph',
      ...(line ? { content: [{ type: 'text', text: line }] } : {}),
    })),
  }
}

export function bodyText(node) {
  if (node.type === 'text') return node.text
  if (node.type === 'hardBreak') return '\n'
  const separator = ['paragraph', 'heading'].includes(node.type) ? '' : '\n'
  return (node.content ?? []).map(bodyText).join(separator)
}

const wordSegmenter = new Intl.Segmenter(undefined, { granularity: 'word' })

export function countWords(body) {
  const segments = wordSegmenter.segment(bodyText(body))
  return Array.from(segments).filter(({ isWordLike }) => isWordLike).length
}

export function validateArticle(draft, publishing, article) {
  if (!/[\p{L}\p{N}]/u.test(draft.title)) return 'Enter a meaningful article title.'
  if (draft.category && !Object.hasOwn(articleCategories, draft.category)) return 'Choose a supported category.'
  if (!draft.category && publishing) return 'Choose a category before publishing.'
  if (!draft.category && article?.status === 'published') return 'Choose a category for this published article.'
  if (!bodyText(draft.body).trim()) {
    if (publishing) return 'Write article content before publishing.'
    if (article?.status === 'published' && article.body && bodyText(article.body).trim()) {
      return 'Keep article content in this published article before saving.'
    }
  }
  return ''
}

export function draftsDiffer(current, saved) {
  return (
    current.title !== saved.title ||
    current.summary !== saved.summary ||
    current.category !== saved.category ||
    (current.body !== saved.body && JSON.stringify(current.body) !== JSON.stringify(saved.body)) ||
    (current.references !== saved.references &&
      JSON.stringify(current.references) !== JSON.stringify(saved.references))
  )
}
