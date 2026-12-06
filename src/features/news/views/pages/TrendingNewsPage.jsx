import { demoNewsServices } from '../../services/mockNewsService.js'
import { useTrendingNews } from '../../controllers/useTrendingNews.js'
import { useTranslation } from 'react-i18next'
import { Icon } from '../../../../components/ui/Icon.jsx'
import NewsDialogs from '../components/NewsDialogs.jsx'
import NewsGrid from '../components/NewsGrid.jsx'
import NewsToolbar, { NewsSearch } from '../components/NewsToolbar.jsx'

export default function TrendingNewsPage({ services = demoNewsServices }) {
  const { t } = useTranslation('news')
  const {
    filters,
    publishers,
    refreshing,
    refreshed,
    notice,
    filteredArticles,
    newsDialogs,
    changeFilter,
    resetFilters,
    refresh,
    dismissNotice,
  } = useTrendingNews(services)

  return (
    <div className="mx-auto flex max-w-[1280px] flex-col gap-8 py-8 sm:gap-10 sm:py-10">
      <header className="flex flex-col justify-between gap-6 xl:flex-row xl:items-center">
        <div className="max-w-xl">
          <p className="mb-1 flex items-center gap-1 font-mono text-code font-medium tracking-wide text-primary uppercase">
            <span className="size-2 rounded-full bg-primary" /> {t('globalWireDemo')}
          </p>
          <h1 className="mb-2 text-[32px] leading-tight font-bold tracking-tight sm:text-[44px]">
            {t('trendingNews')}
          </h1>
          <p className="text-muted">{t('exploreSampleStoriesFromAcrossThe')}</p>
        </div>
        <NewsSearch
          query={filters.query}
          onChange={(value) => changeFilter('query', value)}
          onRefresh={refresh}
          refreshing={refreshing}
        />
      </header>

      <NewsToolbar
        filters={filters}
        publishers={publishers}
        refreshed={refreshed}
        onChange={changeFilter}
        onReset={resetFilters}
      />
      {/* FR3 and FR4: Render the demo feed using the selected filters and sort. */}
      <NewsGrid
        articles={filteredArticles}
        onDetails={newsDialogs.showDetails}
        onFactCheck={newsDialogs.factCheck}
        onReset={resetFilters}
      />
      <NewsDialogs {...newsDialogs} />

      <div role="status" className="fixed inset-x-4 bottom-4 z-40 sm:start-auto sm:end-6">
        {notice && (
          <div className="flex w-fit items-center gap-3 rounded-xl bg-ink px-4 py-3 text-detail text-white shadow-lg">
            <span className="break-words">{t(notice)}</span>
            <button
              type="button"
              aria-label={t('dismissMessage')}
              onClick={dismissNotice}
              className="grid size-8 shrink-0 place-items-center rounded-lg hover:bg-white/15"
            >
              <Icon className="text-lg">close</Icon>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
