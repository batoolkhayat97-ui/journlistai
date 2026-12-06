import { useTranslation } from 'react-i18next'
import { useEditorState } from '@tiptap/react'
import { Icon } from '../../../../../components/ui/Icon.jsx'

const controls = [
  ['Heading 2', 'H2', 'heading', 'toggleHeading', { level: 2 }],
  ['Heading 3', 'H3', 'heading', 'toggleHeading', { level: 3 }],
  ['Paragraph', 'Body', 'paragraph', 'setParagraph'],
  ['Bold', 'format_bold', 'bold', 'toggleBold'],
  ['Italic', 'format_italic', 'italic', 'toggleItalic'],
  ['Underline', 'format_underlined', 'underline', 'toggleUnderline'],
  ['Blockquote', 'format_quote', 'blockquote', 'toggleBlockquote'],
  ['Bullet list', 'format_list_bulleted', 'bulletList', 'toggleBulletList'],
  ['Undo', 'undo', null, 'undo'],
  ['Redo', 'redo', null, 'redo'],
]

export default function FormattingToolbar({ editor }) {
  const { t } = useTranslation('articles')
  const states = useEditorState({
    editor,
    selector: ({ editor }) =>
      controls.map(([, , mark, command, argument]) => ({
        active: mark ? editor.isActive(mark, argument) : undefined,
        enabled: editor.can()[command](argument),
      })),
  })

  return (
    <div
      role="group"
      aria-label={t('Article formatting')}
      className="sticky top-0 z-10 flex flex-wrap gap-1 rounded-xl bg-panel p-2 shadow-card lg:top-(--article-header-height)"
    >
      {controls.map(([label, icon, , command, argument], index) => (
        <button
          key={label}
          type="button"
          aria-label={t(label)}
          title={t(label)}
          aria-pressed={states[index].active}
          disabled={!states[index].enabled}
          className="rounded-lg px-2 py-1 text-detail hover:bg-surface-low disabled:opacity-40 aria-pressed:bg-lavender aria-pressed:text-primary"
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => editor.chain().focus()[command](argument).run()}
        >
          {index < 3 ? (
            index === 2 ? (
              t('Body')
            ) : (
              icon
            )
          ) : (
            <Icon className={index >= 8 ? 'rtl:-scale-x-100' : ''}>{icon}</Icon>
          )}
        </button>
      ))}
    </div>
  )
}
