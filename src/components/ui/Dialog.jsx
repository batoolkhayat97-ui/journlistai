import { useLayoutEffect, useRef } from 'react'

export default function Dialog({ drawer = false, wide = false, lockScroll = false, titleId, onClose, children }) {
  const dialog = useRef(null)

  useLayoutEffect(() => {
    const element = dialog.current
    const opener = document.activeElement
    element.showModal()
    return () => {
      if (element.open) element.close()
      if (opener?.isConnected) opener.focus({ preventScroll: true })
    }
  }, [])

  const placement = drawer
    ? 'inset-y-0 end-0 ms-auto h-dvh max-h-none w-full max-w-md'
    : wide
      ? 'inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-2xl rounded-2xl'
      : 'inset-0 m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-md rounded-xl'

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      data-lock-scroll={lockScroll || undefined}
      onClose={(event) => {
        if (!event.currentTarget.open) onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
      className={`fixed overflow-y-auto bg-panel text-ink shadow-lg backdrop:bg-ink/40 backdrop:backdrop-blur-xs ${placement}`}
    >
      {children}
    </dialog>
  )
}
