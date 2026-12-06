import { useExploreDirectory } from '../../controllers/useExploreDirectory.js'
import { useTranslation } from 'react-i18next'
import ExploreArticleResults from '../components/ExploreArticleResults.jsx'
import ExploreFilterToolbar from '../components/ExploreFilterToolbar.jsx'
import ExploreHeader from '../components/ExploreHeader.jsx'
import JournalistDirectory from '../components/JournalistDirectory.jsx'

export default function ExplorePlatformPage() {
  const { t } = useTranslation('explore')
  const {
    publishedArticles,
    records,
    authors,
    mode,
    setMode,
    articlesMode,
    counts,
    query,
    search,
    filters,
    dispatch,
    resultCount,
    articles,
    journalists,
    articleCounts,
  } = useExploreDirectory()

  return (
    <div className="mx-auto grid max-w-7xl gap-6 py-6 sm:gap-8 sm:py-8">
      <ExploreHeader articleCount={publishedArticles.length} journalistCount={records.length} />
      <ExploreFilterToolbar
        mode={mode}
        onModeChange={setMode}
        counts={counts}
        query={query}
        onSearch={search}
        filters={filters}
        dispatch={dispatch}
      />
      <section aria-label={articlesMode ? t('articleResults') : t('journalistResults')} className="grid gap-6">
        <p aria-live="polite" className="font-mono text-code text-muted">
          {t(mode + 'Found', { count: resultCount })}
        </p>
        {articlesMode ? (
          <ExploreArticleResults
            articles={articles}
            authors={authors}
            hasPublishedArticles={publishedArticles.length > 0}
          />
        ) : (
          <JournalistDirectory
            journalists={journalists}
            articleCounts={articleCounts}
            hasJournalists={records.length > 0}
          />
        )}
      </section>
    </div>
  )
}
