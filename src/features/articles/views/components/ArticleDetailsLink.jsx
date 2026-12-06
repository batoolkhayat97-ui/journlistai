import { Link, useLocation } from 'react-router-dom'
import { useDiscoveryPrefix } from '../../../../routes/discoveryPaths.js'
import { articleDetailsPath } from '../../controllers/articleDetailsRoute.js'

export default function ArticleDetailsLink({ articleId, ...props }) {
  const { pathname, search } = useLocation()
  const prefix = useDiscoveryPrefix()
  return (
    <Link {...props} to={prefix + articleDetailsPath(articleId)} state={{ articleOrigin: pathname + search }} />
  )
}
