export function getJournalistResults(journalists, query, requestedPage, pageSize) {
  const search = query.trim().toLowerCase()
  const matches = journalists.filter(({ fullName, email, title, organization }) =>
    [fullName, email, title, organization].some((field) => field?.toLowerCase().includes(search)),
  )
  const pageCount = Math.max(1, Math.ceil(matches.length / pageSize))
  const page = Math.min(requestedPage, pageCount)
  const offset = (page - 1) * pageSize

  return { page, pageCount, total: matches.length, rows: matches.slice(offset, offset + pageSize) }
}
