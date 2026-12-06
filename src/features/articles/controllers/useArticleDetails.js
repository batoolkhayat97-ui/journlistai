import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useLocation, useParams } from 'react-router-dom'
import { journalistPath, useDiscoveryPrefix } from '../../../routes/discoveryPaths.js'
import { selectPublicJournalistById } from '../../journalists/models/journalistsSlice.js'
import { referenceAnchor } from './articleDetailsRoute.js'
import { selectPublishedArticleById } from '../models/articleSelectors.js'

export function useArticleDetails() {
  const { articleId } = useParams()
  const { hash, state } = useLocation()
  const prefix = useDiscoveryPrefix()
  const article = useSelector((root) => selectPublishedArticleById(root, articleId))
  const journalist = useSelector((state) => selectPublicJournalistById(state, article?.authorId))
  const journalistTo = journalist && prefix + journalistPath(journalist.id)

  useEffect(() => {
    const reference = article?.references?.find(({ id }) => hash === '#' + encodeURIComponent(referenceAnchor(id)))
    if (!reference) return

    const target = document.getElementById(referenceAnchor(reference.id))
    target?.focus({ preventScroll: true })
    target?.scrollIntoView?.()
  }, [article, hash])

  return { state, prefix, article, journalist, journalistTo }
}
