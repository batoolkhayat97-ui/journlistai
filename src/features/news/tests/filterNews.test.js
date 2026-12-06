import { describe, expect, it } from 'vitest'
import { defaultNewsFilters, filterNews } from '../models/filterNews.js'
import { mockArticles } from '../models/mockNews.js'

const ids = (filters) => filterNews(mockArticles, { ...defaultNewsFilters, ...filters }).map(({ id }) => id)

describe('filterNews', () => {
  it.each([
    ['Politics', ['renewable-grid-pact']],
    ['Technology', ['quantum-benchmarks']],
    ['Economy', ['central-bank-outlook', 'maritime-emissions']],
    ['Health', ['mrna-clinical-trial']],
    ['Sports', ['sports-investment-rules']],
  ])('filters by %s', (category, expected) => {
    expect(ids({ category })).toEqual(expected)
  })

  it.each([
    ['  QUANTUM COMPUTING ', 'quantum-benchmarks'],
    ['battery STORAGE', 'renewable-grid-pact'],
    ['reuters WIRE', 'central-bank-outlook'],
  ])('matches headline, summary, and publisher case-insensitively (%s)', (query, expected) => {
    expect(ids({ query })).toEqual([expected])
  })

  it('combines search, category, publisher, and ordering', () => {
    const filters = { query: 'fuel telemetry', category: 'Economy', publisher: 'Financial Times', sort: 'newest' }
    expect(ids(filters)).toEqual(['maritime-emissions'])
    expect(ids({ ...filters, publisher: 'Reuters Wire' })).toEqual([])
    expect(ids({ ...filters, category: 'Politics' })).toEqual([])
  })

  it('sorts by rank or timestamp without changing the source order', () => {
    const [first, second] = mockArticles
    const newer = { ...second, publishedAt: '2027-01-01T00:00:00Z' }
    const input = [newer, first]

    expect(filterNews(input)).toEqual([first, newer])
    expect(filterNews([first, newer], { ...defaultNewsFilters, sort: 'newest' })).toEqual([newer, first])
    expect(input).toEqual([newer, first])
  })

  it('returns no results when nothing matches', () => {
    expect(ids({ query: 'unmatched story' })).toEqual([])
  })
})
