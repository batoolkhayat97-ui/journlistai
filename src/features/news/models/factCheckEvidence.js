import { normalizeWebsite } from '../../../utils/normalizeWebsite.js'
import { isBannedDomain } from '../../sources/models/sourceSelectors.js'

export function getVisibleEvidence(sources, records) {
  return sources.flatMap((source) => {
    const address =
      typeof source.url === 'string' && /^https?:\/\//i.test(source.url) ? normalizeWebsite(source.url) : null
    const domains = [address?.domain, normalizeWebsite(source.domain ?? '')?.domain]
    if (domains.some((domain) => isBannedDomain(records, domain))) return []
    return [{ ...source, url: address?.website }]
  })
}
