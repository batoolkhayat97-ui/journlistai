import { useEffect, useRef, useState } from 'react'

// Fulfillment marks success. Rejection retains input for retry.
// Only the validated email is sent to the submission capability.
export function useFormSubmission(request, reset, initialValues) {
  const [submission, setSubmission] = useState('idle')
  const pending = useRef(false)
  useEffect(
    () => () => {
      pending.current = false
    },
    [],
  )

  async function submit({ email, fullName }) {
    if (pending.current) return
    pending.current = true
    setSubmission('loading')
    try {
      await request({ email })
      if (!pending.current) return
      reset({ ...initialValues, email, ...(fullName && { fullName }) })
      setSubmission('success')
    } catch {
      if (pending.current) setSubmission('error')
    } finally {
      pending.current = false
    }
  }

  function clearFeedback() {
    if (submission === 'success' || submission === 'error') setSubmission('idle')
  }

  return { submission, loading: submission === 'loading', submit, clearFeedback }
}
