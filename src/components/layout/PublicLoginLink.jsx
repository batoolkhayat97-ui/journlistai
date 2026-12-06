import { Link } from 'react-router-dom'

export function PublicLoginLink({ to, className, children }) {
  return to ? (
    <Link to={to} className={className}>
      {children}
    </Link>
  ) : (
    <span aria-disabled="true" className={`${className} opacity-65`}>
      {children}
      <span className="sr-only"> (unavailable)</span>
    </span>
  )
}
