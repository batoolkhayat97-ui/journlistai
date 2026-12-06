import { z } from 'zod'
import { bioSchema, emailSchema, fullNameSchema } from '../../../utils/identityValidation.js'
import { organizationSchema, professionalTitleSchema } from '../../../utils/professionalValidation.js'
import { hasJournalistEmail } from '../../journalists/models/journalistsSlice.js'

const journalistFields = z.object({
  fullName: fullNameSchema,
  email: emailSchema,
  bio: bioSchema,
  title: professionalTitleSchema,
  organization: z
    .string()
    .trim()
    .pipe(z.union([z.literal(''), organizationSchema]))
    .optional(),
})

export function createJournalistSchema(journalists, id) {
  return journalistFields.refine(({ email }) => !hasJournalistEmail(journalists, email, id), {
    path: ['email'],
    message: 'This email is already used by another journalist.',
  })
}
