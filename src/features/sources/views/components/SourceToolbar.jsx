import { useTranslation } from 'react-i18next'
import { Icon } from '../../../../components/ui/Icon.jsx'
import { categoryLabels, sortLabels } from '../../models/sourceOptions.js'

const quickCategories = ['', 'wire', 'official', 'academic']
const selectStyle = 'min-w-0 max-w-full rounded-lg bg-surface-low px-2 py-2 text-detail'

export default function SourceToolbar({ filters, onChange }) {
  const { t } = useTranslation('sources')
  return (
    <div
      role="search"
      aria-label={t('sourceDirectoryFilters')}
      className="flex flex-wrap items-center gap-x-4 gap-y-3 px-4 py-5 sm:px-6"
    >
      <label className="relative min-w-36 flex-1">
        <span className="sr-only">{t('searchSources')}</span>
        <Icon className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-lg">search</Icon>
        <input
          type="search"
          placeholder={t('searchSources')}
          dir="auto"
          value={filters.query}
          onChange={(event) => onChange('query', event.target.value)}
          className="h-10 w-full rounded-xl bg-surface-low ps-9 pe-3 text-detail"
        />
      </label>
      <div className="flex flex-wrap items-center gap-2">
        {quickCategories.map((value) => (
          <button
            type="button"
            key={value}
            aria-pressed={filters.category === value}
            onClick={() => onChange('category', value)}
            className={`rounded-lg px-2.5 py-1.5 text-label ${filters.category === value ? 'bg-surface-high font-semibold' : 'bg-surface-low hover:bg-surface-mid'}`}
          >
            {categoryLabels[value] ? t(categoryLabels[value]) : t('allCategories')}
          </button>
        ))}
        <label className="min-w-0">
          <span className="sr-only">{t('moreSourceCategories')}</span>
          <select
            className={selectStyle}
            value={quickCategories.includes(filters.category) ? '' : filters.category}
            onChange={(event) => onChange('category', event.target.value)}
          >
            <option value="">{t('moreCategories')}</option>
            {Object.entries(categoryLabels)
              .filter(([value]) => !quickCategories.includes(value))
              .map(([value, label]) => (
                <option key={value} value={value}>
                  {t(label)}
                </option>
              ))}
          </select>
        </label>
      </div>
      <label className="flex min-w-0 items-center gap-2">
        <span className="font-mono text-code text-muted">{t('sort')}</span>
        <select
          className={selectStyle}
          value={filters.sort}
          onChange={(event) => onChange('sort', event.target.value)}
        >
          {Object.entries(sortLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {t(label)}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}
