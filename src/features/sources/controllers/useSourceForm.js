import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { createSourceFormSchema } from '../models/sourceSchema.js'

export function useSourceForm({ source, policy, records, onSave }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(createSourceFormSchema(records, source?.id)),
    mode: 'onBlur',
    reValidateMode: 'onChange',
    defaultValues: {
      name: source?.name ?? '',
      website: source?.website ?? '',
      policy: source?.policy ?? policy,
      category: source?.category ?? (policy === 'trusted' ? 'wire' : 'other'),
      notes: source?.notes ?? '',
    },
  })

  function save(values, event) {
    event.target.closest('dialog').close()
    onSave(values)
  }

  return { register, handleSubmit, errors, save }
}
