import { Extension } from '@tiptap/core'
import { Plugin, PluginKey } from '@tiptap/pm/state'
import { Decoration, DecorationSet } from '@tiptap/pm/view'

import { classifications, classifyDemoSentence, subjectivityFixture } from '../models/subjectivity.js'

const analysisKey = new PluginKey('articleSubjectivity')

export function createDemoAnalysis(articleId, contentRevision, doc, translate = (key) => key) {
  const translatedExamples = Object.fromEntries(
    Object.entries(subjectivityFixture).map(([key, example]) => [key, translate(example, { lng: 'ar' })]),
  )
  const sentences = []
  doc.descendants((node, pos) => {
    if (!node.isTextblock || node.childCount !== 1 || !node.firstChild.isText) return
    const classification = classifyDemoSentence(node.textContent, translatedExamples)
    if (!classification) return
    const from = pos + 1
    sentences.push({
      id: classification + '-' + from,
      from,
      to: from + node.content.size,
      classification,
      label: translate(classifications[classification].label),
      explanation: translate(classifications[classification].explanation),
    })
  })
  return { articleId, contentRevision, sentences }
}

export const subjectivityRevision = (editor) => analysisKey.getState(editor.state).revision

export function showSubjectivity(editor, result) {
  editor.view.dispatch(editor.state.tr.setMeta(analysisKey, result).setMeta('addToHistory', false))
}

export const Subjectivity = Extension.create({
  name: 'articleSubjectivity',
  addOptions: () => ({ articleId: null }),
  addProseMirrorPlugins() {
    const articleId = this.options.articleId
    return [
      new Plugin({
        key: analysisKey,
        state: {
          init: () => ({ revision: 0, decorations: DecorationSet.empty }),
          apply(transaction, previous) {
            if (transaction.docChanged)
              return { revision: previous.revision + 1, decorations: DecorationSet.empty }
            const result = transaction.getMeta(analysisKey)
            if (result === undefined) return previous
            if (result?.articleId !== articleId || result?.contentRevision !== previous.revision) {
              return { ...previous, decorations: DecorationSet.empty }
            }
            const decorations = DecorationSet.create(
              transaction.doc,
              result.sentences.map(({ id, from, to, classification, label, explanation }) =>
                Decoration.inline(from, to, {
                  class: `subjectivity-${classification} subjectivity-range rounded-xs`,
                  'data-analysis-id': id,
                  'data-analysis-detail': label + ' · ' + explanation,
                  tabindex: '0',
                  'aria-description': explanation,
                  title: label + ' · ' + explanation,
                }),
              ),
            )
            return { ...previous, decorations }
          },
        },
        props: { decorations: (state) => analysisKey.getState(state).decorations },
      }),
    ]
  },
})
