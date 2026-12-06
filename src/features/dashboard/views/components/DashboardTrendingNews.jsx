import { CategoryFilter, NewsDialogs } from '../../../news/widgets.js'
import { useTranslation } from 'react-i18next'
import { Button } from '../../../../components/ui/Button.jsx'
import DashboardSection from './DashboardSection.jsx'

const publicationFormat = { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }

function DashboardNewsCard({ article, onDetails, onFactCheck }) {
  const { t, i18n } = useTranslation('dashboard')
  return (
    <li className="space-y-2 rounded-xl bg-surface-low p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-md bg-lavender px-2 py-1 text-label font-semibold text-violet-ink">
          {t(article.categoryLabel, { ns: 'news' })}
        </span>
        {article.publishedAt && (
          <time className="font-mono text-code text-muted" dateTime={article.publishedAt}>
            {new Intl.DateTimeFormat(i18n.language, publicationFormat).format(new Date(article.publishedAt))} UTC
          </time>
        )}
      </div>
      <h3 className="leading-snug font-semibold wrap-anywhere" dir="auto">
        {article.headline}
      </h3>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-code text-muted">{article.publisher}</span>
        <div className="flex flex-wrap gap-1.5">
          <Button
            className="bg-panel! px-2! py-1!"
            onClick={() => onDetails(article)}
            aria-label={t('news:detailsFor', { label: t('viewDetails'), headline: article.headline })}
          >
            {t('viewDetails')}
          </Button>
          <Button
            className="bg-secondary! px-2! py-1! text-white hover:bg-mint-ink!"
            onClick={() => onFactCheck(article.id)}
            aria-label={t('news:factCheckFor', { headline: article.headline })}
          >
            {t('factCheck')}
          </Button>
        </div>
      </div>
    </li>
  )
}

export default function DashboardTrendingNews({ category, setCategory, trending, dialogs }) {
  const { t } = useTranslation('dashboard')

  return (
    <DashboardSection title={t('trendingNews')} to="/trending" linkLabel={t('viewAllTrendingNews')}>
      <CategoryFilter value={category} onChange={setCategory} />
      <p className="text-label text-muted">{t('factCheckRequestsAreSimulated')}</p>
      {trending.length ? (
        <ul aria-label={t('trendingStories')} className="space-y-2">
          {trending.map((article) => (
            <DashboardNewsCard
              key={article.id}
              article={article}
              onDetails={dialogs.showDetails}
              onFactCheck={dialogs.factCheck}
            />
          ))}
        </ul>
      ) : (
        <p className="rounded-lg bg-surface-low px-3 py-8 text-center text-muted">
          {t('noTrendingNewsInThisCategory')}
        </p>
      )}
      <NewsDialogs {...dialogs} />
    </DashboardSection>
  )
}
