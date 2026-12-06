import { useTranslation } from 'react-i18next'
import { EditorContent, useEditorState } from '@tiptap/react'
import { Button } from '../../../../../components/ui/Button.jsx'
import { FormInput } from '../../../../../components/ui/FormInput.jsx'
import { articleCategories } from '../../../models/articleCategories.js'
import FormattingToolbar from './FormattingToolbar.jsx'
import { articleBodyPlaceholder } from '../../models/writerModel.js'

export default function ArticleEditor({ editor, draft, change, legend, onHeadlineAnalysis, children }) {
  const { t } = useTranslation('articles')
  const isEmpty = useEditorState({ editor, selector: ({ editor }) => editor?.isEmpty ?? true })

  return (
    <section aria-label={t('Article editor')} className="min-w-0 space-y-3">
      {editor && <FormattingToolbar editor={editor} />}
      {legend}
      {children}
      <div className="space-y-3 rounded-xl bg-panel p-4 shadow-card sm:p-8 xl:p-10">
        <FormInput
          label={t('Article title')}
          value={draft.title}
          placeholder={t('Untitled article')}
          onChange={(event) => change('title', event.target.value)}
          inputClassName="px-0! py-1! text-3xl! leading-tight font-bold tracking-tight shadow-none! sm:text-4xl!"
          dir="auto"
          labelAside={
            <Button
              className="bg-lavender/50! px-2! py-1! text-label! text-violet-ink"
              onClick={onHeadlineAnalysis}
            >
              {t('Headline Attractiveness · Not Analyzed')}
            </Button>
          }
        />
        <FormInput
          label={t('Summary')}
          multiline
          rows={2}
          placeholder={t('Write an article summary')}
          value={draft.summary}
          onChange={(event) => change('summary', event.target.value)}
          inputClassName="px-0! py-1! italic shadow-none!"
          dir="auto"
        />
        <label className="flex flex-wrap items-center gap-2 text-label font-semibold">
          {t('Category')}
          <select
            className="max-w-full rounded-lg bg-surface-low p-2 text-detail"
            value={draft.category}
            onChange={(event) => change('category', event.target.value)}
          >
            <option value="">{t('Choose a category')}</option>
            {Object.entries(articleCategories).map(([value, { label }]) => (
              <option key={value} value={value}>
                {t(label)}
              </option>
            ))}
          </select>
        </label>
        <div className="border-t border-surface-mid pt-4">
          <p id="article-body-label" className="mb-2 text-label font-semibold">
            {t('Article body')}
          </p>
          <div className="relative rounded-lg focus-within:ring-2 focus-within:ring-primary/70">
            {isEmpty && (
              <p
                aria-hidden="true"
                className="pointer-events-none absolute start-3 end-3 top-3 text-base leading-relaxed text-muted"
              >
                {t(articleBodyPlaceholder)}
              </p>
            )}
            <EditorContent editor={editor} />
          </div>
        </div>
      </div>
    </section>
  )
}
