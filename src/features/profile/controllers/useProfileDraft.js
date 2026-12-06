import { useTranslation } from 'react-i18next'
import { validationMessage } from '../../../utils/validationMessage.js'
import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

export default function useProfileDraft(schema, saved, onSave) {
  const { t } = useTranslation('profile')
  const [message, setMessage] = useState('')
  const {
    register,
    reset,
    watch,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: saved,
    resolver: zodResolver(schema),
    mode: 'onTouched',
    reValidateMode: 'onChange',
  })

  function field(name) {
    return {
      ...register(name, { onChange: () => setMessage('') }),
      error: validationMessage(t, errors[name]?.message),
    }
  }

  function save(values) {
    onSave(values)
    reset(values)
    setMessage('changesSaved')
  }

  function cancel() {
    reset(saved)
    setMessage('changesDiscarded')
  }

  return { field, watch, setValue, handleSubmit, save, cancel, message: message && t(message), setMessage }
}
