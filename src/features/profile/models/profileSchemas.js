import { organizationSchema, professionalTitleSchema } from '../../../utils/professionalValidation.js'
import { bioSchema, emailSchema, fullNameSchema } from '../../../utils/identityValidation.js'
import { z } from 'zod'
import { minimumPasswordLength, minimumPasswordSchema } from '../../../utils/passwordValidation.js'

export const photoTypes = ['image/jpeg', 'image/png', 'image/webp']

const httpUrl = z.url({ protocol: /^https?$/ })

export const personalProfileSchema = z.object({
  fullName: fullNameSchema,
  username: z
    .string()
    .trim()
    .min(1, 'Enter a username.')
    .min(3, 'Use at least 3 characters for your username.')
    .max(30, 'Use 30 characters or fewer for your username.')
    .regex(/^[A-Za-z0-9_]+$/, 'Use letters, numbers, and underscores only.'),
  email: emailSchema,
  bio: bioSchema,
  photo: z.string().nullable(),
})

export const professionalProfileSchema = z.object({
  title: professionalTitleSchema,
  organization: organizationSchema,
  website: z
    .string()
    .trim()
    .refine(
      (value) =>
        !value || (/^https?:\/\/[^/?#]/i.test(value) && !/[\s\\]/.test(value) && httpUrl.safeParse(value).success),
      'Enter a valid URL starting with http:// or https://.',
    )
    .optional(),
})

export const profilePhotoSchema = z
  .file()
  .mime(photoTypes, 'Choose a JPG, PNG, or WebP image.')
  .max(5 * 1024 * 1024, 'Choose an image that is 5 MB or smaller.')

export const passwordChangeSchema = z
  .object({
    current: z.string().min(1, 'Enter your current password.'),
    next: minimumPasswordSchema(`Use at least ${minimumPasswordLength} characters for your new password.`),
    confirmation: z.string().min(1, 'Confirm your new password.'),
  })
  .refine(({ next, confirmation }) => next === confirmation, {
    path: ['confirmation'],
    message: 'New passwords must match.',
  })
