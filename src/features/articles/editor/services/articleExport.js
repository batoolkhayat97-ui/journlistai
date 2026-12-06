import { downloadBlob } from '../../../../utils/downloadBlob.js'
import { articleDraft } from '../models/writerModel.js'
import { referenceAddress } from '../models/referenceModel.js'

function escapeMarkdown(text) {
  return text.replace(/[\\*_~#[\]<>\x60+=.!|:&-]/g, '\\$&')
}

function escapeLineIndent(text) {
  return text.replace(/^[ \t]+/gm, (indent) => indent.replaceAll(' ', '&#32;').replaceAll('\t', '&#9;'))
}

function renderNode(node, markdown, references) {
  if (node.type === 'text') {
    if (!markdown) return node.text
    return (node.marks ?? []).reduce((text, { type }) => {
      if (type === 'bold') return '**' + text + '**'
      if (type === 'italic') return '*' + text + '*'
      if (type === 'underline') return '<u>' + text + '</u>'
      return text
    }, escapeMarkdown(node.text))
  }
  if (node.type === 'citation') {
    const number = references.get(node.attrs.referenceId)
    return number ? '[' + number + ']' : ''
  }
  if (node.type === 'hardBreak') return markdown ? '  \n' : '\n'

  const parts = (node.content ?? []).map((child) => renderNode(child, markdown, references))
  switch (node.type) {
    case 'heading':
      return (markdown ? '#'.repeat(node.attrs.level) + ' ' : '') + parts.join('')
    case 'paragraph':
      return markdown ? escapeLineIndent(parts.join('')) : parts.join('')
    case 'blockquote':
      return parts
        .join('\n\n')
        .split('\n')
        .map((line) => '> ' + line)
        .join('\n')
    case 'bulletList':
      return parts.map((item) => '- ' + item.replace(/\n/g, '\n  ')).join('\n')
    default:
      return parts.join('\n\n')
  }
}

export function formatArticleExport(article, format, referencesLabel = 'References') {
  const { title, summary, body, references } = articleDraft(article)
  const markdown = format === 'md'
  const heading = title ? (markdown ? '# ' + escapeMarkdown(title) : title) : ''
  const bodyContent = renderNode(body, markdown, new Map(references.map(({ id, number }) => [id, number])))
  const referenceLines = references.map(({ number, title, url, author, locator }) => {
    const address = referenceAddress(url)?.website
    const name = markdown
      ? address
        ? '[' + escapeMarkdown(title) + '](<' + address + '>)'
        : escapeMarkdown(title)
      : [title, address].filter(Boolean).join(' — ')
    const details = [author, locator].filter(Boolean).map((text) => (markdown ? escapeMarkdown(text) : text))
    return '[' + number + '] ' + [name, ...details].join(' — ')
  })
  const referenceSection = referenceLines.length
    ? [markdown ? '## ' + referencesLabel : referencesLabel, referenceLines.join('\n')].join('\n\n')
    : ''
  return (
    [heading, markdown ? escapeLineIndent(escapeMarkdown(summary)) : summary, bodyContent, referenceSection]
      .filter(Boolean)
      .join('\n\n') + '\n'
  )
}

export function articleFilename(title, format) {
  const stem = title
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
  return 'article' + (stem ? '-' + stem : '') + '.' + format
}

export function downloadArticle(article, format, referencesLabel) {
  const blob = new Blob([formatArticleExport(article, format, referencesLabel)], {
    type: (format === 'md' ? 'text/markdown' : 'text/plain') + ';charset=utf-8',
  })
  downloadBlob(blob, articleFilename(article.title, format))
}
