import { z } from 'zod'
import { normalizeWebsite } from '../../../../utils/normalizeWebsite.js'

import { isBannedDomain } from '../../../sources/models/sourceSelectors.js'

export const referenceAddress = (url) => (/^https?:\/\//i.test(url) ? normalizeWebsite(url) : null)

export function eligibleTrustedSources(records) {
  return records.filter((source) => source.policy === 'trusted' && !isBannedDomain(records, source.domain))
}

export function referenceSchema(records) {
  return z.object({
    title: z.string().trim().min(1, 'Enter a reference title.'),
    url: z
      .string()
      .trim()
      .superRefine((url, ctx) => {
        const address = referenceAddress(url)
        const message = !address
          ? 'Enter a valid HTTP or HTTPS URL.'
          : isBannedDomain(records, address.domain)
            ? 'This domain is banned in the source directory.'
            : ''
        if (message) ctx.addIssue({ code: 'custom', message })
      })
      .transform((url) => referenceAddress(url).website),
    author: z.string().trim(),
    locator: z.string().trim(),
  })
}

export function upsertReference(references, values, previous) {
  if (previous)
    return references.map((reference) => (reference.id === previous.id ? { ...reference, ...values } : reference))
  const number = Math.max(0, ...references.map((reference) => reference.number)) + 1
  return [...references, { ...values, id: crypto.randomUUID(), number }]
}
