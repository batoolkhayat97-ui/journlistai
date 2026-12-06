import { z } from 'zod'

const containsLetter = /\p{L}/u

export const professionalTitleSchema = z
  .string()
  .trim()
  .min(1, 'Enter your professional title.')
  .max(100, 'Use 100 characters or fewer for your professional title.')
  .regex(containsLetter, 'Include at least one letter in your professional title.')

export const organizationSchema = z
  .string()
  .trim()
  .min(1, 'Enter your organization.')
  .max(150, 'Use 150 characters or fewer for your organization.')
  .regex(containsLetter, 'Include at least one letter in your organization.')
