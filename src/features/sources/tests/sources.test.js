import i18n from '../../../i18n/config.js'
import { describe, expect, it } from 'vitest'
import { mockSources } from '../models/mockSources.js'
import { normalizeWebsite } from '../../../utils/normalizeWebsite.js'
import { sourceDirectoryCsv } from '../services/sourceExport.js'
import { createSourceFormSchema, sourceSchema } from '../models/sourceSchema.js'
import { getSourcePage, selectSourceCounts } from '../models/sourceSelectors.js'
import { sourceAdded, sourceDeleted, sourceEdited, sourcesSlice } from '../models/sourcesSlice.js'

const reducer = sourcesSlice.reducer
const initial = reducer(undefined, { type: 'init' })
const input = { name: 'مؤسسة الأخبار', website: 'news.example', policy: 'trusted', category: 'wire' }
const pageOptions = { policy: 'trusted', query: '', category: '', sort: 'recent', page: 1 }

describe('FR8 source records', () => {
  it('adds, edits, reclassifies and deletes a record with a stable ID and dynamic counts', () => {
    expect(selectSourceCounts({ sources: initial })).toEqual({ trusted: 6, banned: 4 })
    const added = reducer(initial, sourceAdded(input))
    const [record] = added.records
    expect(record).toMatchObject({ name: input.name, domain: 'news.example', citations: 0 })
    expect(selectSourceCounts({ sources: added })).toEqual({ trusted: 7, banned: 4 })

    const edited = reducer(
      added,
      sourceEdited({
        id: record.id,
        source: {
          ...input,
          name: 'News Agency',
          policy: 'banned',
          notes: 'Editorial note',
        },
      }),
    )
    expect(edited.records[0]).toMatchObject({
      id: record.id,
      addedAt: record.addedAt,
      name: 'News Agency',
      notes: 'Editorial note',
      policy: 'banned',
    })
    expect(selectSourceCounts({ sources: edited })).toEqual({ trusted: 6, banned: 5 })
    expect(getSourcePage(edited.records, { ...pageOptions, policy: 'banned' }).entries[0].id).toBe(record.id)

    const deleted = reducer(edited, sourceDeleted(record.id))
    expect(deleted).toEqual(initial)
    expect(reducer(deleted, sourceEdited({ id: record.id, source: input }))).toBe(deleted)
  })

  it('rejects equivalent domains across lists and permits a record to retain its own domain', () => {
    const source = { ...input, website: 'HTTP://WWW.REUTERS.COM./news', policy: 'banned' }
    const result = createSourceFormSchema(mockSources).safeParse(source)
    expect(result.error.issues[0].path).toEqual(['website'])
    expect(createSourceFormSchema(mockSources, 'reuters').parse(source).domain).toBe('reuters.com')
    expect(reducer(initial, sourceAdded(source))).toBe(initial)
    expect(reducer(initial, sourceEdited({ id: 'nature', source }))).toBe(initial)
  })

  it.each([
    ['reuters', 'banned', { trusted: 5, banned: 5 }],
    ['offshore', 'trusted', { trusted: 7, banned: 3 }],
  ])('moves only %s to %s', (id, policy, counts) => {
    const selected = initial.records.find((record) => record.id === id)
    const edited = reducer(initial, sourceEdited({ id, source: { ...selected, policy } }))

    expect(edited.records).toHaveLength(initial.records.length)
    for (const [index, record] of initial.records.entries()) {
      if (record.id === id) expect(edited.records[index]).toEqual({ ...record, policy })
      else expect(edited.records[index]).toBe(record)
    }

    expect(selectSourceCounts({ sources: edited })).toEqual(counts)
    const destination = getSourcePage(edited.records, { ...pageOptions, policy })
    expect(destination.total).toBe(counts[policy])
    expect(destination.pageCount).toBe(Math.ceil(counts[policy] / 6))
    expect(destination.entries.some((record) => record.id === id)).toBe(true)
    const origin = getSourcePage(edited.records, { ...pageOptions, policy: selected.policy, page: 2 })
    expect(origin).toMatchObject({ currentPage: 1, total: counts[selected.policy] })
    expect(origin.entries.some((record) => record.id === id)).toBe(false)
  })

  it.each([undefined, null, '', '  ', 'missing-id', 0, { id: 'reuters' }])(
    'ignores an edit with invalid ID %j',
    (id) => {
      expect(reducer(initial, sourceEdited({ id, source: { ...input, policy: 'banned' } }))).toBe(initial)
    },
  )

  it('ignores an edit without a payload', () => {
    expect(reducer(initial, sourceEdited())).toBe(initial)
  })
})

describe('FR8 source validation', () => {
  it('normalizes internationalized and equivalent hostnames', () => {
    expect(normalizeWebsite('  WWW.Reuters.COM.  ')).toEqual({
      domain: 'reuters.com',
      website: 'https://www.reuters.com/',
    })
    expect(normalizeWebsite('https://مثال.example/news')?.domain).toBe('xn--mgbh0fb.example')
    expect(sourceSchema.parse(input)).toMatchObject({ name: input.name, notes: '' })
  })

  it.each([
    '',
    'https:/news.example',
    'https:///news.example',
    'ftp://news.example',
    'javascript:alert(1)',
    'https://user:pass@news.example',
    'https://@news.example',
    'https://news.example:bad',
    'https://news.example:99999',
    'https://news.example/a%z',
    'https://bad-.example',
    'https://news.example\\other.example',
    'https://localhost',
    'sub.localhost',
    'http://10.0.0.1',
    'http://0x7f000001',
    'http://169.254.169.254',
    'https://[::1]',
    'foo..example',
    'news.example/path',
    'https://a_b.example',
  ])('rejects invalid website %j', (website) => {
    expect(sourceSchema.safeParse({ ...input, website }).success).toBe(false)
  })

  it.each([
    { name: '   ' },
    { name: '123٤٥' },
    { name: '★!?' },
    { name: 'a' },
    { name: 'a'.repeat(121) },
    { policy: 'pending' },
    { category: 'unknown' },
    { notes: 'a'.repeat(501) },
  ])('rejects invalid form fields %j', (fields) => {
    expect(sourceSchema.safeParse({ ...input, ...fields }).success).toBe(false)
  })

  it.each(['   ', '123٤٥', '★!?', 'a', 'Ab'.repeat(61), 'Newssss Wire', 'CccC Media', 'وكالة أخباااار'])(
    'rejects source name %j in the form and reducer',
    (name) => {
      const source = { ...input, name }
      const editedSource = { ...initial.records[0], name, policy: 'banned' }
      expect(sourceSchema.safeParse(source).error.issues[0].path).toEqual(['name'])
      expect(reducer(initial, sourceAdded(source))).toBe(initial)
      expect(reducer(initial, sourceEdited({ id: editedSource.id, source: editedSource }))).toBe(initial)
    },
  )

  it.each([' Associated Press (AP) ', ' مؤسّسة الأخبار العربية ', 'BBC News', 'Ab'.repeat(60)])(
    'accepts and trims source name %j',
    (name) => {
      expect(sourceSchema.parse({ ...input, name }).name).toBe(name.trim())
    },
  )
})

describe('FR8 directory views and export', () => {
  it('combines case-insensitive search, category, sort and six-record pagination and clamps pages', () => {
    const records = Array.from({ length: 8 }, (_, index) => ({
      ...mockSources[0],
      id: String(index),
      name: `Agency ${7 - index}`,
      citations: index,
    })).concat(mockSources.slice(3))
    const options = { ...pageOptions, query: ' WIRE SERVICE ', category: 'wire', sort: 'citations' }
    const first = getSourcePage(records, options)
    expect(first).toMatchObject({ first: 1, last: 6, total: 8, pageCount: 2 })
    expect(first.entries.map((record) => record.citations)).toEqual([7, 6, 5, 4, 3, 2])

    const last = getSourcePage(records, { ...options, page: 3 })
    expect(last).toMatchObject({ currentPage: 2, first: 7, last: 8 })
    expect(last.entries.map((record) => record.citations)).toEqual([1, 0])
    expect(
      getSourcePage(records, { ...options, query: 'REUTERS.COM', sort: 'alphabetical' }).entries[0].name,
    ).toBe('Agency 0')
    expect(getSourcePage(records, { ...options, query: 'aGeNcY 7' }).entries[0].name).toBe('Agency 7')
    expect(getSourcePage(records, { ...options, query: 'no matches', page: 3 })).toMatchObject({
      currentPage: 1,
      total: 0,
    })
    expect(getSourcePage(mockSources, pageOptions).entries.map(({ id }) => id)).toEqual([
      'reuters',
      'ap',
      'bbc',
      'ec',
      'iea',
      'nature',
    ])
  })

  it('exports both lists with escaped quotes, multiline notes and neutralized formulas', () => {
    const records = mockSources.map((source, index) =>
      index
        ? source
        : {
            ...source,
            name: '+Agency',
            notes: '  =HYPERLINK("https://example.com")\nsecond,line',
          },
    )
    const csv = sourceDirectoryCsv(records)
    expect(csv).toContain('"\'+Agency"')
    expect(csv).toContain('"\'  =HYPERLINK(""https://example.com"")\nsecond,line"')
    expect(csv).toContain('"Mock citations"')
    expect(csv).toContain('"dailyoffshore-leak.example"')
    expect(csv).toContain('"Nature Energy & Climate"')
    expect(csv.split('\r\n')).toHaveLength(12)
  })
})

it('exports Arabic headings and policy labels while escaping quotes and spreadsheet formulas', () => {
  const t = i18n.getFixedT('ar', 'sources')
  const csv = sourceDirectoryCsv(
    [
      {
        name: 'A "quoted" source',
        website: 'https://sample.example',
        domain: 'sample.example',
        policy: 'banned',
        category: 'wire',
        addedAt: '2025-01-01',
        citations: 0,
        notes: ' =1+1',
      },
    ],
    t,
  )
  const [header, row] = csv.split('\r\n')
  expect(header.startsWith(`"${t('Source')}","${t('Website')}","${t('Domain')}"`)).toBe(true)
  expect(row).toContain(`"${t('Wire Service')}","${t('Banned')}"`)
  expect(row).toContain('"A ""quoted"" source"')
  expect(row).toContain(`"' =1+1"`)
})
