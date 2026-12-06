import { domainMatches } from '../../../utils/normalizeWebsite.js'
import { createSelector } from '@reduxjs/toolkit'
import { categoryLabels } from './sourceOptions.js'

export const selectSourceRecords = (state) => state.sources.records

export const selectSourceCounts = createSelector([selectSourceRecords], (records) => {
  const counts = { trusted: 0, banned: 0 }
  for (const { policy } of records) counts[policy] += 1
  return counts
})

const comparators = {
  recent: (a, b) => b.addedAt.localeCompare(a.addedAt),
  alphabetical: (a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }),
  citations: (a, b) => b.citations - a.citations,
}

export const sourcesPerPage = 6

export function getSourcePage(records, { policy, query, category, sort, page }, categoryName = (label) => label) {
  const search = query.trim().toLowerCase()
  const matching = records
    .filter(
      (source) =>
        source.policy === policy &&
        (!category || source.category === category) &&
        [
          source.name,
          source.domain,
          categoryLabels[source.category],
          categoryName(categoryLabels[source.category]),
        ].some((value) => value.toLowerCase().includes(search)),
    )
    .sort(comparators[sort])

  const pageCount = Math.max(1, Math.ceil(matching.length / sourcesPerPage))
  const currentPage = Math.max(1, Math.min(page, pageCount))
  const offset = (currentPage - 1) * sourcesPerPage
  return {
    entries: matching.slice(offset, offset + sourcesPerPage),
    total: matching.length,
    pageCount,
    currentPage,
    first: matching.length ? offset + 1 : 0,
    last: Math.min(offset + sourcesPerPage, matching.length),
  }
}

export function isBannedDomain(records, domain) {
  return records.some((record) => record.policy === 'banned' && domainMatches(domain, record.domain))
}
