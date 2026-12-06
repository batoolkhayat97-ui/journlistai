import { useEffect, useRef, useState } from 'react'
import { personalProfileSchema } from '../models/profileSchemas.js'
import useProfileDraft from './useProfileDraft.js'

export function usePersonalDetails({ saved, onSave }) {
  const { watch, field, setValue, handleSubmit, save, cancel, message, setMessage } = useProfileDraft(
    personalProfileSchema,
    saved,
    onSave,
  )
  const [fullName, bio, photo] = watch(['fullName', 'bio', 'photo'])
  const photoButton = useRef(null)
  const draftPhoto = useRef(null)
  const [photoReset, setPhotoReset] = useState(0)
  const [photoError, setPhotoError] = useState('')
  const [reading, setReading] = useState(false)

  useEffect(
    () => () => {
      if (draftPhoto.current) URL.revokeObjectURL(draftPhoto.current)
      draftPhoto.current = null
    },
    [],
  )

  function cancelChanges() {
    if (draftPhoto.current) URL.revokeObjectURL(draftPhoto.current)
    draftPhoto.current = null
    setPhotoReset((current) => current + 1)
    setPhotoError('')
    setReading(false)
    cancel()
  }

  function updatePhoto(nextPhoto) {
    if (draftPhoto.current) URL.revokeObjectURL(draftPhoto.current)
    draftPhoto.current = nextPhoto
    setValue('photo', nextPhoto)
    setMessage('')
  }

  function submit(event) {
    if (reading) {
      event.preventDefault()
      return
    }

    return handleSubmit((values) => {
      if (photoError) {
        photoButton.current?.focus()
        return
      }
      save(values)
      // The store now owns the saved URL, including across route changes.
      draftPhoto.current = null
    })(event)
  }

  return {
    field,
    message,
    fullName,
    bio,
    photo,
    photoButton,
    photoReset,
    photoError,
    setPhotoError,
    reading,
    setReading,
    cancelChanges,
    updatePhoto,
    submit,
  }
}
