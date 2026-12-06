import { useTranslation } from 'react-i18next'
import { Button } from '../../../../components/ui/Button.jsx'
import FeaturedNewsCard from './FeaturedNewsCard.jsx'
import IngestionMonitor from './IngestionMonitor.jsx'
import NewsCard from './NewsCard.jsx'

export default function NewsGrid({ articles, onDetails, onFactCheck, onReset }) {
  const { t } = useTranslation('news')
  const featured = articles[0]?.variant === 'featured' ? articles[0] : null
  const gridArticles = featured ? articles.slice(1) : articles

  return (
    <section aria-label={t('demoNewsFeed')} className="grid gap-6">
      {featured && <FeaturedNewsCard article={featured} onDetails={onDetails} onFactCheck={onFactCheck} />}
      {!articles.length && (
        <div className="rounded-3xl bg-panel p-8 text-center shadow-xs">
          <h2 className="text-xl font-semibold">{t('noMatchingArticles')}</h2>
          <p className="mb-4 text-muted">{t('tryAnotherSearchOrResetYour')}</p>
          <Button onClick={onReset}>{t('resetFilters')}</Button>
        </div>
      )}
      <div className="grid gap-6 sm:grid-cols-2 wide:grid-cols-3">
        {gridArticles.map((article) => (
          <NewsCard key={article.id} article={article} onDetails={onDetails} onFactCheck={onFactCheck} />
        ))}
        <IngestionMonitor />
      </div>
    </section>
  )
}
