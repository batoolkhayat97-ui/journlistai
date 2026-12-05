import { Extension } from '@tiptap/core'
import { Plugin, PluginKey } from '@tiptap/pm/state'
import { Decoration, DecorationSet } from '@tiptap/pm/view'

export const classifications = {
  objective: { label: 'Objective', style: 'bg-green-100', explanation: 'Demo fixture showing a neutral statement.' },
  mixed: { label: 'Mixed', style: 'bg-amber-100', explanation: 'Demo fixture combining an event with an attributed opinion.' },
  subjective: { label: 'Subjective', style: 'bg-red-100', explanation: 'Demo fixture showing an evaluative judgment.' },
}

export const subjectivityFixture = {
  objective: 'The council met on Tuesday.',
  mixed: 'The council met on Tuesday in what critics called a rushed session.',
  subjective: 'The council made a terrible decision.',
}

const analysisKey = new PluginKey('articleSubjectivity')

export function createDemoAnalysis(articleId, contentRevision, doc) {
  const sentences = []
  doc.descendants((node, pos) => {
    if (!node.isTextblock || node.childCount !== 1 || !node.firstChild.isText) return
    const classification = Object.keys(subjectivityFixture).find((key) => subjectivityFixture[key] === node.textContent)
    if (!classification) return
    const from = pos + 1
    sentences.push({ id: classification + '-' + from, from, to: from + node.content.size, classification, explanation: classifications[classification].explanation })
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
    return [new Plugin({
      key: analysisKey,
      state: {
        init: () => ({ revision: 0, decorations: DecorationSet.empty }),
        apply(transaction, previous) {
          if (transaction.docChanged) return { revision: previous.revision + 1, decorations: DecorationSet.empty }
          const result = transaction.getMeta(analysisKey)
          if (result === undefined) return previous
          if (result?.articleId !== articleId || result?.contentRevision !== previous.revision) {
            return { ...previous, decorations: DecorationSet.empty }
          }
          const decorations = DecorationSet.create(transaction.doc, result.sentences.map(({ id, from, to, classification, explanation }) =>
            Decoration.inline(from, to, {
              class: classifications[classification].style + ' subjectivity-range rounded-xs',
              'data-analysis-id': id, 'data-analysis-detail': classifications[classification].label + ' · ' + explanation,
              tabindex: '0', 'aria-description': explanation, title: classifications[classification].label + ' · ' + explanation,
            }),
          ))
          return { ...previous, decorations }
        },
      },
      props: { decorations: (state) => analysisKey.getState(state).decorations },
    })]
  },
})

