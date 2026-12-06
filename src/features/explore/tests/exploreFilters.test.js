import { describe, expect, it } from 'vitest'
import {
  articleFiltersReducer,
  filterExploreArticles,
  filterJournalists,
  initialArticleFilters,
} from '../models/exploreFilters.js'

const now = Date.parse('2026-12-03T12:00:00Z')
const articles = [
  {
    id: 'rail',
    category: 'transit',
    title: 'Rail Expansion',
    summary: 'A new station',
    authorId: 'anwar',
    publishedAt: '2026-11-20T12:00:00Z',
  },
  {
    id: 'wind',
    category: 'energy',
    title: 'Wind Expansion',
    summary: 'Offshore turbines',
    authorId: 'anwar',
    publishedAt: '2026-12-02T12:00:00Z',
  },
  {
    id: 'policy',
    category: 'policy',
    title: 'Regional Talks',
    summary: 'A treaty',
    authorId: 'maya',
    publishedAt: '2026-11-29T12:00:00Z',
  },
  {
    id: 'archive',
    category: 'policy',
    title: 'Archived Talks',
    summary: 'A treaty',
    authorId: 'maya',
    publishedAt: '2026-10-12T12:00:00Z',
  },
]
const journalist = { fullName: 'Anwar Haddad', title: 'Science Editor', bio: 'Reports on conservation.' }

function findArticles(overrides) {
  return filterExploreArticles(
    articles,
    { ...initialArticleFilters, ...overrides },
    (id) => (id === 'anwar' ? journalist : undefined),
    now,
  ).map(({ id }) => id)
}

describe('Explore discovery filters', () => {
  it.each([
    ['  WINd ', ['wind']],
    ['OFFSHORE', ['wind']],
    ['Infrastructure & TRANSIT', ['rail']],
    ['ANWAR HADDAD', ['wind', 'rail']],
  ])('matches article fields for %s', (search, expected) => {
    expect(findArticles({ search })).toEqual(expected)
  })

  it('combines the query and category, and returns no matches for conflicting filters', () => {
    expect(findArticles({ search: 'expansion', category: 'transit' })).toEqual(['rail'])
    expect(findArticles({ search: 'expansion', category: 'policy' })).toEqual([])
  })

  it.each([
    ['24h', ['wind']],
    ['7d', ['wind', 'policy']],
    ['30d', ['wind', 'policy', 'rail']],
  ])('limits publication dates to %s', (period, expected) => {
    expect(findArticles({ period })).toEqual(expected)
  })

  it('sorts by publication date in either direction without changing the source order', () => {
    expect(findArticles({ sort: 'latest' })).toEqual(['wind', 'policy', 'rail', 'archive'])
    expect(findArticles({ sort: 'oldest' })).toEqual(['archive', 'rail', 'policy', 'wind'])
    expect(articles[0].id).toBe('rail')
  })

  it('resets the query, category, period, and sorting together', () => {
    expect(
      articleFiltersReducer(
        { search: 'wind', category: 'energy', period: '7d', sort: 'oldest' },
        { type: 'reset' },
      ),
    ).toEqual({ search: '', category: '', period: '', sort: 'latest' })
  })

  it.each([' HADDAD ', 'science EDITOR', 'conservation'])('matches journalist fields for %s', (search) => {
    expect(filterJournalists([journalist], search)).toEqual([journalist])
    expect(filterJournalists([journalist], 'unrelated')).toEqual([])
  })
})
