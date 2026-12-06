import { useTranslation } from 'react-i18next'
import { Button } from '../../../../components/ui/Button.jsx'
import { Icon } from '../../../../components/ui/Icon.jsx'
import { articleCategories } from '../../models/articleCategories.js'
import { articleStatuses } from '../../models/articleWorkspace.js'

const fieldClass = 'h-11 w-full rounded-xl bg-surface-low text-detail text-ink focus:ring-2 focus:ring-primary/30'

function ArticleFilterSelect({ label, value, onChange, children }) {
  return (
    <div className="relative min-w-0">
      <select
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`${fieldClass} cursor-pointer appearance-none ps-3 pe-8`}
      >
        {children}
      </select>
      <Icon className="pointer-events-none absolute end-2.5 top-3 text-lg text-muted">expand_more</Icon>
    </div>
  )
}

export default function ArticleFilterToolbar({ view, onChange, onReset }) {
  const { t } = useTranslation('articles')
  return (
    <div
      role="group"
      aria-label={t('Article filters')}
      className="grid items-center gap-4 rounded-2xl bg-panel p-4 shadow-card xl:grid-cols-2"
    >
      <label className="relative min-w-0">
        <span className="sr-only">{t('Search articles')}</span>
        <Icon className="pointer-events-none absolute start-3.5 top-3 text-lg text-muted">search</Icon>
        <input
          type="search"
          value={view.search}
          onChange={(event) => onChange('search', event.target.value)}
          placeholder={t('Search articles by title, summary, or category...')}
          className={`${fieldClass} ps-10 pe-3 placeholder:text-muted`}
        />
      </label>
      <div className="grid grid-cols-1 gap-2 min-[400px]:grid-cols-2">
        <ArticleFilterSelect
          label={t('Status')}
          value={view.status}
          onChange={(value) => onChange('status', value)}
        >
          <option value="all">{t('Status All')}</option>
          <option value="draft">{t(articleStatuses.draft)}</option>
          <option value="published">{t(articleStatuses.published)}</option>
        </ArticleFilterSelect>
        <ArticleFilterSelect
          label={t('Category')}
          value={view.category}
          onChange={(value) => onChange('category', value)}
        >
          <option value="">{t('Category All')}</option>
          {Object.entries(articleCategories).map(([key, { label }]) => (
            <option key={key} value={key}>
              {t(label)}
            </option>
          ))}
        </ArticleFilterSelect>
        <ArticleFilterSelect
          label={t('Sort articles')}
          value={view.sort}
          onChange={(value) => onChange('sort', value)}
        >
          <option value="updated">{t('Sort Last Updated')}</option>
          <option value="newest">{t('Created Newest')}</option>
          <option value="oldest">{t('Created Oldest')}</option>
        </ArticleFilterSelect>
        <Button className="justify-self-start bg-transparent! text-muted hover:bg-surface-low!" onClick={onReset}>
          <Icon className="text-base">close</Icon> {t('Clear Filters')}
        </Button>
      </div>
    </div>
  )
}
