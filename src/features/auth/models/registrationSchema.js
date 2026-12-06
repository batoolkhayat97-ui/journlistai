import { z } from 'zod'
import { emailSchema, fullNameSchema } from '../../../utils/identityValidation.js'
import { registrationPasswordSchema } from '../../../utils/passwordValidation.js'

export const registrationSchema = z
  .object({
    fullName: fullNameSchema,
    email: emailSchema,
    password: registrationPasswordSchema,
    confirmPassword: z.string().min(1, 'Confirm your password.'),
    termsAgreement: z.boolean().refine(Boolean, 'Accept the terms to continue.'),
  })
  .refine(({ password, confirmPassword }) => !confirmPassword || password === confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords must match.',
  })
