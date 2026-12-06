import { useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import { explorePath, useDiscoveryPrefix } from '../../../routes/discoveryPaths.js'
import { selectPublishedArticlesByAuthor } from '../../articles/models/articleSelectors.js'
import { selectPublicJournalistById } from '../models/journalistsSlice.js'

export function useJournalistProfile() {
  const { id } = useParams()
  const prefix = useDiscoveryPrefix()
  const journalist = useSelector((state) => selectPublicJournalistById(state, id))
  const publishedArticles = useSelector((state) => selectPublishedArticlesByAuthor(state, id))

  return {
    journalist,
    publishedArticles,
    backTo: prefix ? prefix + explorePath : '/trending',
    backLabel: prefix ? 'backToExplorePlatform' : 'backToTrendingNews',
  }
}
