import { z } from 'zod'

const namePattern = /^\p{L}[\p{L}\p{M}]*(?:(?:\u200C|\u200D|['’.\p{Pd}·・]|\.?\p{Zs}+)\p{L}[\p{L}\p{M}]*)*\.?$/u

export const fullNameSchema = z
  .string()
  .trim()
  .min(1, 'Enter your full name.')
  .refine((name) => [...name].length >= 2 && [...name].length <= 80, 'Use 2 to 80 characters for your full name.')
  .regex(namePattern, 'Use letters, spaces, and name punctuation such as hyphens or apostrophes.')

export const emailSchema = z
  .string()
  .trim()
  .min(1, 'Enter your email address.')
  .pipe(z.email('Enter a valid email address.'))

export const bioLimit = 240
export const bioSchema = z
  .string()
  .trim()
  .max(bioLimit, `Use ${bioLimit} characters or fewer for your bio.`)
  .optional()
