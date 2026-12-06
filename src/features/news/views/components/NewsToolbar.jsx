import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { Button } from '../../../../components/ui/Button.jsx'
import { Icon } from '../../../../components/ui/Icon.jsx'
import CategoryFilter from './CategoryFilter.jsx'
import { categories } from '../../models/filterNews.js'

const selectStyle = 'min-w-0 rounded-xl bg-surface-low px-3 py-2 text-detail text-ink'

export function NewsSearch({ query, onChange, onRefresh, refreshing }) {
  const { t } = useTranslation('news')
  return (
    <div className="flex w-full items-center gap-4 xl:w-96 xl:shrink-0">
      <label className="relative min-w-0 flex-1">
        <span className="sr-only">{t('searchTrendingNews')}</span>
        <Icon className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-xl text-muted">
          search
        </Icon>
        <input
          type="search"
          value={query}
          onChange={(event) => onChange(event.target.value)}
          placeholder={t('searchTrendingNewsText')}
          className="h-11 w-full rounded-xl bg-panel ps-10 pe-3 text-detail shadow-xs"
        />
      </label>
      <button
        type="button"
        aria-label={t('refreshDemoNews')}
        title={t('refreshDemoNews')}
        onClick={onRefresh}
        disabled={refreshing}
        className="grid size-11 shrink-0 place-items-center rounded-xl bg-panel text-muted shadow-xs hover:text-primary disabled:opacity-60"
      >
        <Icon className={`text-xl ${refreshing ? 'motion-safe:animate-spin' : ''}`}>sync</Icon>
      </button>
    </div>
  )
}

export default function NewsToolbar({ filters, publishers, refreshed, onChange, onReset }) {
  const { t } = useTranslation('news')
  const [filtersOpen, setFiltersOpen] = useState(false)
  const { category, publisher, sort } = filters

  return (
    <section aria-label={t('trendingNewsControls')} className="rounded-2xl bg-panel/80 p-2 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <CategoryFilter value={category} onChange={(value) => onChange('category', value)} />
        <div className="ms-auto flex flex-wrap items-center gap-2">
          <span className="hidden items-center gap-2 rounded-lg bg-surface-low px-3 py-1.5 font-mono text-code text-muted sm:inline-flex">
            <span className="size-1.5 rounded-full bg-secondary" />
            {refreshed ? t('demoFeedRefreshed') : t('demoFeed')}
          </span>
          <label className="flex items-center rounded-xl bg-surface-low ps-3">
            <span className="sr-only">{t('sortArticles')}</span>
            <Icon className="text-lg text-muted">sort</Icon>
            <select
              className={selectStyle}
              value={sort}
              onChange={(event) => onChange('sort', event.target.value)}
            >
              <option value="trending">{t('mostTrending')}</option>
              <option value="newest">{t('newest')}</option>
            </select>
          </label>
          <Button
            aria-expanded={filtersOpen}
            aria-controls="news-refine"
            onClick={() => setFiltersOpen(!filtersOpen)}
          >
            <Icon className="text-lg">tune</Icon> {t('filter')}
          </Button>
        </div>
      </div>
      <div id="news-refine" hidden={!filtersOpen} className="mt-2 border-t border-surface-mid px-2 py-3">
        <div className="flex flex-wrap items-end gap-3">
          <label className="grid gap-1 text-label">
            {t('category')}
            <select
              className={selectStyle}
              value={category}
              onChange={(event) => onChange('category', event.target.value)}
            >
              {categories.map((value) => (
                <option key={value} value={value}>
                  {t(value)}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1 text-label">
            {t('publisher')}
            <select
              className={selectStyle}
              value={publisher}
              onChange={(event) => onChange('publisher', event.target.value)}
            >
              <option value="">{t('allPublishers')}</option>
              {publishers.map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
          </label>
          <Button onClick={onReset}>{t('resetFilters')}</Button>
        </div>
      </div>
    </section>
  )
}
