import { createBrowserRouter, replace } from 'react-router-dom'
import AppLayout from '../components/layout/AppLayout.jsx'
import PublicLayout from '../components/layout/PublicLayout.jsx'
import VisitorLayout from '../components/layout/VisitorLayout.jsx'
import { articleDetailsRoute } from '../features/articles/controllers/articleDetailsRoute.js'
import { writerPath } from './writerPaths.js'
import { explorePath, journalistRoute, visitorPrefix } from './discoveryPaths.js'
import RouteErrorPage from './RouteErrorPage.jsx'
import RouteLoading from './RouteLoading.jsx'
import NotFoundPage from './NotFoundPage.jsx'

const publicRoutes = [
  {
    path: '/',
    lazy: async () => ({ Component: (await import('../features/landing/views/pages/LandingPage.jsx')).default }),
  },
  {
    path: '/login',
    lazy: async () => ({ Component: (await import('../features/auth/views/pages/LoginPage.jsx')).default }),
  },
  {
    path: '/register',
    lazy: async () => ({ Component: (await import('../features/auth/views/pages/RegisterPage.jsx')).default }),
  },
]

const profile = {
  path: '/profile',
  lazy: async () => ({ Component: (await import('../features/profile/views/pages/ProfilePage.jsx')).default }),
}
const explore = {
  path: explorePath,
  lazy: async () => ({
    Component: (await import('../features/explore/views/pages/ExplorePlatformPage.jsx')).default,
  }),
}
const articleDetails = {
  path: articleDetailsRoute,
  lazy: async () => ({
    Component: (await import('../features/articles/views/pages/ArticleDetailsPage.jsx')).default,
  }),
}
const journalistProfile = {
  path: journalistRoute,
  lazy: async () => ({
    Component: (await import('../features/journalists/views/pages/JournalistProfilePage.jsx')).default,
  }),
}

export const router = createBrowserRouter([
  {
    HydrateFallback: RouteLoading,
    ErrorBoundary: RouteErrorPage,
    element: <PublicLayout loginTo={publicRoutes.find(({ path }) => path === '/login')?.path} />,
    children: [...publicRoutes, { path: '*', Component: NotFoundPage }],
  },
  {
    path: visitorPrefix,
    HydrateFallback: RouteLoading,
    ErrorBoundary: RouteErrorPage,
    Component: VisitorLayout,
    children: [
      { index: true, loader: () => replace(visitorPrefix + explorePath) },
      ...[explore, articleDetails, journalistProfile, profile].map((route) => ({
        ...route,
        path: visitorPrefix + route.path,
      })),
      {
        path: '*',
        element: <NotFoundPage recoveryPath={visitorPrefix + explorePath} recoveryLabel="goToExplore" />,
      },
    ],
  },
  {
    HydrateFallback: RouteLoading,
    ErrorBoundary: RouteErrorPage,
    Component: AppLayout,
    children: [
      ...[writerPath, writerPath + '/:articleId'].map((path) => ({
        path,
        handle: { fullWidth: true },
        lazy: async () => ({
          Component: (await import('../features/articles/editor/views/pages/ArticleWriterPage.jsx')).default,
        }),
      })),
      {
        path: '/admin',
        lazy: async () => ({
          Component: (await import('../features/admin/views/pages/AdminDashboardPage.jsx')).default,
        }),
      },
      profile,
      explore,
      {
        path: '/dashboard',
        lazy: async () => ({
          Component: (await import('../features/dashboard/views/pages/DashboardPage.jsx')).default,
        }),
      },
      articleDetails,
      {
        path: '/my-articles',
        lazy: async () => ({
          Component: (await import('../features/articles/views/pages/MyArticlesPage.jsx')).default,
        }),
      },
      journalistProfile,
      {
        path: '/sources',
        lazy: async () => ({
          Component: (await import('../features/sources/views/pages/SourceManagementPage.jsx')).default,
        }),
      },
      {
        path: '/trending',
        lazy: async () => ({
          Component: (await import('../features/news/views/pages/TrendingNewsPage.jsx')).default,
        }),
      },
    ],
  },
])
