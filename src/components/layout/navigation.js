import { writerPath } from '../../routes/writerPaths.js'
import { currentMockJournalistId } from '../../app/mockWorkspace.js'
import { articleDetailsRoute } from '../../features/articles/controllers/articleDetailsRoute.js'
import { explorePath, journalistPath, journalistRoute, visitorPrefix } from '../../routes/discoveryPaths.js'

export const workspaceNavigation = [
  { label: 'dashboard', icon: 'space_dashboard', to: '/dashboard' },
  {
    label: 'explorePlatform',
    icon: 'explore',
    to: explorePath,
    useDiscoveryPath: true,
    visitorDetailRoute: articleDetailsRoute,
  },
  { label: 'trendingNews', icon: 'trending_up', to: '/trending' },
  { label: 'myArticles', icon: 'article', to: '/my-articles' },
  { label: 'aiArticleWriter', icon: 'edit_note', to: writerPath },
  { label: 'trustedBannedSources', icon: 'verified_user', to: '/sources' },
  {
    label: 'journalistProfile',
    icon: 'badge',
    to: journalistPath(currentMockJournalistId),
    useDiscoveryPath: true,
    visitorDetailRoute: journalistRoute,
  },
  { label: 'adminDashboard', icon: 'admin_panel_settings', to: '/admin' },
  { label: 'profileSettings', icon: 'settings', to: '/profile', useDiscoveryPath: true },
  { label: 'visitorInterface', icon: 'visibility', to: visitorPrefix, end: true },
]

export const sessionNavigation = { label: 'logOut', icon: 'logout' }
