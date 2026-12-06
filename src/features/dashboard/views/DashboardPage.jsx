import { demoNewsServices } from '../../news/services/mockNewsService.js'
import { useDashboard } from '../controllers/useDashboard.js'
import { useTranslation } from 'react-i18next'
import { quickActions } from './dashboardActions.js'
import DashboardArticles from './DashboardArticles.jsx'
import DashboardTrendingNews from './DashboardTrendingNews.jsx'
import QuickActionCard from './QuickActionCard.jsx'
import WelcomeBanner from './WelcomeBanner.jsx'

export default function DashboardPage({ newsServices = demoNewsServices }) {
  const { t } = useTranslation('dashboard')
  const { journalist, articles, news } = useDashboard(newsServices)

  return (
    <div className="mx-auto max-w-[1440px] space-y-8 py-8 sm:space-y-10 sm:py-10">
      <WelcomeBanner name={journalist?.fullName} />
      <section aria-label={t('quickActions')} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {quickActions.map((action) => (
          <QuickActionCard key={action.title} {...action} />
        ))}
      </section>
      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <DashboardArticles author={journalist?.fullName} {...articles} />
        <DashboardTrendingNews {...news} />
      </div>
    </div>
  )
}
