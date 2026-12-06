import { z } from 'zod'
import { normalizeWebsite } from '../../../utils/normalizeWebsite.js'
import { categoryLabels, policyLabels } from './sourceOptions.js'

export const duplicateDomainMessage = 'This domain is already in the source directory.'

export function hasDuplicateDomain(records, domain, currentId) {
  return records.some((source) => source.id !== currentId && source.domain === domain)
}

export const sourceSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, 'Enter at least 2 characters.')
      .max(120, 'Use 120 characters or fewer.')
      .regex(/\p{L}/u, 'Enter a source name that contains a letter.')
      .refine(
        (name) => !/(\S)\1{3}/iu.test(name.normalize('NFC')),
        'Use at most three identical characters in a row.',
      ),
    website: z
      .string()
      .trim()
      .refine(normalizeWebsite, 'Enter a public hostname or an HTTP/HTTPS URL without credentials.'),
    policy: z.enum(Object.keys(policyLabels), { error: 'Choose a supported policy.' }),
    category: z.enum(Object.keys(categoryLabels), { error: 'Choose a supported category.' }),
    notes: z.string().max(500, 'Use 500 characters or fewer.').trim().optional(),
  })
  .transform((source) => ({
    ...source,
    notes: source.notes ?? '',
    ...normalizeWebsite(source.website),
  }))

export function createSourceFormSchema(records, currentId) {
  return sourceSchema.refine(({ domain }) => !hasDuplicateDomain(records, domain, currentId), {
    path: ['website'],
    message: duplicateDomainMessage,
  })
}
