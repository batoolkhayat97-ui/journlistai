import { describe, expect, it } from 'vitest'
import { mockPublishedArticles } from '../../articles/models/mockPublishedArticles.js'
import {
  filterPublishedArticles,
  initialFilters,
  publishedArticleFiltersReducer,
} from '../models/publishedArticleFilters.js'

function dates(filters) {
  return filterPublishedArticles(mockPublishedArticles, { ...initialFilters, ...filters }).map(
    ({ publishedAt }) => publishedAt,
  )
}

describe('published article filters', () => {
  it.each([
    ['  OFFSHORE WIND  ', ['2025-10-24']],
    ['SILICON WAFER', []],
    ['Dresden and Arizona', ['2025-10-12']],
  ])('searches titles and summaries for %s', (search, expected) => {
    expect(dates({ search })).toEqual(expected)
  })

  it('filters by category and combines a category with search', () => {
    expect(dates({ category: 'energy' })).toEqual(['2025-10-24', '2025-09-15', '2025-08-28'])
    expect(dates({ category: 'energy', search: 'Baltic' })).toEqual(['2025-08-28'])
    expect(dates({ category: 'policy', search: 'Baltic' })).toEqual([])
  })

  it('sorts oldest and latest first without mutating the input', () => {
    const [newest, oldest] = [mockPublishedArticles[0], mockPublishedArticles.at(-1)]
    const input = [oldest, newest]

    expect(filterPublishedArticles(input, initialFilters)).toEqual([newest, oldest])
    expect(filterPublishedArticles(input, { ...initialFilters, sort: 'oldest' })).toEqual([oldest, newest])
    expect(input).toEqual([oldest, newest])
  })

  it('resets search, category, and sort to show all articles latest first', () => {
    const filters = { search: 'Baltic', category: 'energy', sort: 'oldest' }
    const resetFilters = publishedArticleFiltersReducer(filters, { type: 'reset' })

    expect(resetFilters).toEqual({ search: '', category: '', sort: 'latest' })
    expect(filterPublishedArticles(mockPublishedArticles, resetFilters)).toEqual(mockPublishedArticles)
  })
})
