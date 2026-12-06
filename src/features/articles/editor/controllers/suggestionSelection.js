export function captureSelection(editor) {
  const {
    doc,
    selection: { from, to, $from, $to },
  } = editor.state
  let containsInlineContent = false
  doc.nodesBetween(from, to, (node) => {
    if (node.isInline && !node.isText) containsInlineContent = true
  })
  return {
    doc,
    from,
    to,
    text: doc.textBetween(from, to, ' ', ' '),
    canApply: $from.sameParent($to) && $from.parent.isTextblock && !containsInlineContent,
  }
}

export function applySuggestion(editor, selection, text) {
  if (
    editor.isDestroyed ||
    editor.state.doc !== selection.doc ||
    editor.state.selection.from !== selection.from ||
    editor.state.selection.to !== selection.to
  ) {
    return 'The article or selection changed. Regenerate the suggestion for the current text.'
  }
  if (!selection.canApply)
    return 'Select text within one paragraph without citation markers, or place the cursor where you want to insert.'
  editor.view.dispatch(editor.state.tr.insertText(text, selection.from, selection.to).scrollIntoView())
  editor.commands.focus()
  return ''
}
