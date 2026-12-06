import { validationMessage } from '../../../utils/validationMessage.js'
import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { passwordChangeSchema } from '../models/profileSchemas.js'

const emptyDraft = { current: '', next: '', confirmation: '' }

export function usePasswordChange() {
  const { t } = useTranslation('profile')
  const [resetKey, setResetKey] = useState(0)
  const [message, setMessage] = useState('')
  const {
    register,
    reset,
    trigger,
    handleSubmit,
    formState: { errors, touchedFields },
  } = useForm({
    defaultValues: emptyDraft,
    resolver: zodResolver(passwordChangeSchema),
    mode: 'onTouched',
    reValidateMode: 'onChange',
  })

  function field(name) {
    return {
      required: true,
      error: validationMessage(t, errors[name]?.message),
      ...register(name, {
        onChange: () => {
          setMessage('')
          if (name === 'next' && (touchedFields.confirmation || errors.confirmation)) {
            void trigger('confirmation')
          }
        },
      }),
    }
  }

  function clearPasswords(status) {
    reset()
    setResetKey((current) => current + 1)
    setMessage(status)
  }

  async function submit(event) {
    let valid = false
    await handleSubmit(() => {
      valid = true
    })(event)
    if (valid) clearPasswords('passwordChangeSimulated')
  }

  return { resetKey, message, field, clearPasswords, submit }
}
