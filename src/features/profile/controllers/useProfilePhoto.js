import { useEffect, useId, useRef } from 'react'
import { profilePhotoSchema } from '../models/profileSchemas.js'

export function useProfilePhoto({ onError, onChange, onReadingChange }) {
  const id = useId()
  const picker = useRef(null)
  const pendingPhoto = useRef(null)

  useEffect(
    () => () => {
      if (pendingPhoto.current) URL.revokeObjectURL(pendingPhoto.current)
      pendingPhoto.current = null
    },
    [],
  )

  function discardPendingPhoto() {
    if (pendingPhoto.current) URL.revokeObjectURL(pendingPhoto.current)
    pendingPhoto.current = null
    onReadingChange(false)
  }

  async function selectPhoto(event) {
    const file = event.target.files[0]
    event.target.value = ''
    if (!file) return

    discardPendingPhoto()
    const result = profilePhotoSchema.safeParse(file)
    if (!result.success) {
      onError(result.error.issues[0].message)
      return
    }

    const url = URL.createObjectURL(result.data)
    pendingPhoto.current = url
    onError('')
    onReadingChange(true)

    const image = new Image()
    image.src = url
    try {
      await image.decode()
    } catch {
      if (pendingPhoto.current === url) {
        discardPendingPhoto()
        onError('Could not open this image. Choose another file.')
      }
      return
    }

    if (pendingPhoto.current !== url) return
    // The form now owns this URL until it is discarded or saved.
    pendingPhoto.current = null
    onChange(url)
    onReadingChange(false)
  }

  function removePhoto() {
    discardPendingPhoto()
    onError('')
    onChange(null)
  }

  return { id, picker, selectPhoto, removePhoto }
}
