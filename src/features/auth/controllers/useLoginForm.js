import { useFormSubmission } from './useFormSubmission.js'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { loginSchema } from '../models/loginSchema.js'

const initialValues = { email: '', password: '' }

export function useLoginForm(submitRequest) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: initialValues,
    resolver: zodResolver(loginSchema),
    mode: 'onTouched',
    reValidateMode: 'onChange',
  })

  const {
    loading,
    submission,
    submit: submitLogin,
    clearFeedback,
  } = useFormSubmission(submitRequest, reset, initialValues)

  return { register, onSubmit: handleSubmit(submitLogin), errors, loading, submission, clearFeedback }
}
