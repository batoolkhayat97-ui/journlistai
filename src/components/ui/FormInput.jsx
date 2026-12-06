import { useId } from 'react'

const fieldStyle =
  'w-full min-w-0 rounded-xl bg-panel py-3 text-body text-ink shadow-xs transition-shadow placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/30'

export function FormInput({
  label,
  labelAside,
  prefix,
  suffix,
  hint,
  error,
  multiline,
  className = '',
  inputClassName = '',
  'aria-describedby': descriptionId,
  ...props
}) {
  const id = useId()
  const Field = multiline ? 'textarea' : 'input'
  const describedBy = [descriptionId, hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ')
  const startPadding = prefix ? 'ps-11' : 'ps-4'
  const endPadding = suffix ? 'pe-12' : 'pe-4'

  return (
    <div className={`flex min-w-0 flex-col gap-2 ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
        <label htmlFor={id} className="text-label font-semibold">
          {label}
        </label>
        {labelAside}
      </div>
      <div dir={['email', 'url'].includes(props.type) ? 'ltr' : props.dir} className="relative flex items-center">
        {prefix && (
          <span
            className="pointer-events-none absolute start-4 flex size-5 items-center justify-center overflow-hidden"
            aria-hidden="true"
          >
            {prefix}
          </span>
        )}
        <Field
          {...props}
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy || undefined}
          className={`${fieldStyle} ${startPadding} ${endPadding} ${inputClassName} aria-invalid:border aria-invalid:border-error aria-invalid:focus:ring-error/30`}
        />
        {suffix && <span className="absolute end-3.5 flex items-center">{suffix}</span>}
      </div>
      {hint && (
        <p id={`${id}-hint`} className="mt-0.5 font-mono text-code text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-detail text-error">
          {error}
        </p>
      )}
    </div>
  )
}
