import { getInitials } from '../../../../utils/getInitials.js'
import { useTranslation } from 'react-i18next'
import { PublishedArticleCard } from '../../../articles/widgets.js'
import { journalistPath, useDiscoveryPrefix } from '../../../../routes/discoveryPaths.js'

function ExploreArticleCard({ article, journalist, featured }) {
  const { t } = useTranslation('explore')
  const prefix = useDiscoveryPrefix()
  const author = journalist?.fullName ?? t('unknownJournalist')
  const initials = getInitials(author)

  return (
    <PublishedArticleCard
      article={article}
      author={author}
      initials={initials}
      title={journalist?.title}
      authorTo={journalist && prefix + journalistPath(journalist.id)}
      featured={featured}
    />
  )
}

export default function ExploreArticleResults({ articles, authors, hasPublishedArticles }) {
  const { t } = useTranslation('explore')
  const [featured, ...remaining] = articles

  if (!featured) {
    return (
      <div className="rounded-2xl bg-panel p-8 text-center shadow-shell">
        <h2 className="font-bold">
          {hasPublishedArticles ? t('noMatchingArticles') : t('noPublishedArticlesYet')}
        </h2>
        {hasPublishedArticles && <p className="mt-1 text-muted">{t('tryAnotherSearchOrResetThe')}</p>}
      </div>
    )
  }

  return (
    <>
      <ExploreArticleCard
        key={featured.id}
        article={featured}
        journalist={authors.get(featured.authorId)}
        featured
      />
      {remaining.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {remaining.map((article) => (
            <ExploreArticleCard key={article.id} article={article} journalist={authors.get(article.authorId)} />
          ))}
        </div>
      )}
    </>
  )
}
