import { Node } from '@tiptap/core'
import { Plugin } from '@tiptap/pm/state'

function removeMarkers(transaction, matches) {
  const ranges = []
  transaction.doc.descendants((node, position) => {
    if (node.type.name === 'citation' && matches(node.attrs.referenceId))
      ranges.push([position, position + node.nodeSize])
  })
  for (const [from, to] of ranges.reverse()) transaction.delete(from, to)
  if (ranges.length) return transaction.setMeta('addToHistory', false)
}

export function removeReferenceMarkers(editor, referenceId) {
  const transaction = removeMarkers(editor.state.tr, (id) => id === referenceId)
  if (transaction) editor.view.dispatch(transaction)
}

export const Citation = Node.create({
  name: 'citation',
  inline: true,
  group: 'inline',
  atom: true,
  selectable: false,
  addOptions: () => ({ getReference: () => undefined }),
  addAttributes: () => ({
    referenceId: { default: null, parseHTML: (element) => element.dataset.citation },
    number: { default: 0, parseHTML: (element) => Number(element.dataset.number) },
  }),
  parseHTML: () => [{ tag: 'sup[data-citation]' }],
  renderHTML: ({ node }) => [
    'sup',
    {
      'data-citation': node.attrs.referenceId,
      'data-number': node.attrs.number,
      class: 'rounded bg-mint px-1 text-mint-ink',
    },
    '[' + node.attrs.number + ']',
  ],
  addProseMirrorPlugins() {
    return [
      new Plugin({
        appendTransaction: (transactions, _, state) =>
          transactions.some(({ docChanged }) => docChanged)
            ? removeMarkers(state.tr, (id) => !this.options.getReference(id))
            : undefined,
      }),
    ]
  },
})
