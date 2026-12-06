import { useFormSubmission } from './useFormSubmission.js'
import { zodResolver } from '@hookform/resolvers/zod'
import { useId } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { registrationSchema } from '../models/registrationSchema.js'

const initialValues = { fullName: '', email: '', password: '', confirmPassword: '', termsAgreement: false }

export function useRegistrationForm(submitRequest) {
  const {
    control,
    register,
    handleSubmit,
    reset,
    trigger,
    formState: { errors, touchedFields, isSubmitted },
  } = useForm({
    defaultValues: initialValues,
    resolver: zodResolver(registrationSchema),
    mode: 'onTouched',
    reValidateMode: 'onChange',
  })
  const [password, confirmPassword] = useWatch({ control, name: ['password', 'confirmPassword'] })
  const strengthId = useId()
  const matchId = useId()
  const termsErrorId = useId()
  const showMatch = Boolean(confirmPassword) && !errors.confirmPassword
  const passwordsMatch = password === confirmPassword

  const {
    loading,
    submission,
    submit: submitRegistration,
    clearFeedback,
  } = useFormSubmission(submitRequest, reset, initialValues)

  const passwordField = register('password', {
    onChange: () => {
      if (touchedFields.confirmPassword || isSubmitted) void trigger('confirmPassword')
    },
  })

  return {
    register,
    passwordField,
    onSubmit: handleSubmit(submitRegistration),
    errors,
    loading,
    submission,
    clearFeedback,
    strengthId,
    matchId,
    termsErrorId,
    showMatch,
    passwordsMatch,
    password,
  }
}
