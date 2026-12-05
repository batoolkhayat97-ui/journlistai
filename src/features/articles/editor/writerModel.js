import { articleCategories } from '../articleCategories.js'

export const articleBodyPlaceholder = 'Start writing your article here...'
export const writerPath = '/ai-article-writer'
export const articleEditorPath = (id) => id ? writerPath + '/' + encodeURIComponent(id) : writerPath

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
  return { type: 'doc', content: text.split(/\r?\n/).map((line) => ({
    type: 'paragraph', ...(line ? { content: [{ type: 'text', text: line }] } : {}),
  })) }
}

export function bodyText(node) {
  if (node.type === 'text') return node.text
  if (node.type === 'hardBreak') return '\n'
  const separator = ['paragraph', 'heading'].includes(node.type) ? '' : '\n'
  return (node.content ?? []).map(bodyText).join(separator)
}

export function countWords(body) {
  const segments = new Intl.Segmenter(undefined, { granularity: 'word' }).segment(bodyText(body))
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
  return JSON.stringify(current) !== JSON.stringify(saved)
}

