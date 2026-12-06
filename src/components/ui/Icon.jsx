export function Icon({ children, className = '' }) {
  return (
    <span aria-hidden="true" className={`inline-flex shrink-0 leading-none ${className}`}>
      <span className="material-symbols-outlined">{children}</span>
    </span>
  )
}
