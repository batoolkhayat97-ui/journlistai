import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { createJournalistSchema } from '../models/journalistSchema.js'

export function useJournalistForm({ journalist, journalists, onSave, onClose }) {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(createJournalistSchema(journalists, journalist?.id)),
    defaultValues: {
      fullName: journalist?.fullName ?? '',
      email: journalist?.email ?? '',
      title: journalist?.title ?? '',
      organization: journalist?.organization ?? '',
      bio: journalist?.bio ?? '',
    },
  })

  function save({ fullName, email, title, organization, bio }) {
    const { error, field } = onSave({ fullName, email, title, organization, bio })
    if (error) {
      setError(field ?? 'root', { message: error }, { shouldFocus: Boolean(field) })
      return
    }
    reset()
    onClose()
  }

  return { register, handleSubmit, errors, isSubmitting, save }
}
