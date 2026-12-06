import { z } from 'zod'
import { emailSchema } from '../../../utils/identityValidation.js'

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Enter your password.'),
})
