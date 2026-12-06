import { matchPath } from 'react-router-dom'
import { explorePath, journalistRoute } from '../../../routes/discoveryPaths.js'

export const articleDetailsRoute = '/articles/:articleId'
export const articleDetailsPath = (id) => '/articles/' + encodeURIComponent(id)

const discoveryOrigins = [explorePath, journalistRoute]
const workspaceOrigins = [...discoveryOrigins, '/dashboard', '/my-articles']

export function articleBackPath(origin, prefix = '') {
  if (typeof origin === 'string' && !/[\\#\p{Cc}]/u.test(origin)) {
    const [pathname] = origin.split('?')
    const origins = prefix ? discoveryOrigins : workspaceOrigins
    if (origins.some((pattern) => matchPath(prefix + pattern, pathname))) return origin
  }
  return prefix + explorePath
}

export const referenceAnchor = (id) => 'article-reference-' + id
