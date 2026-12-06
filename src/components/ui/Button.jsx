const buttonVariants = {
  primary: 'bg-primary px-4 py-2.5 sm:px-6 text-white shadow-action hover:bg-primary-light',
  inverse: 'bg-inverse-surface px-6 py-3.5 text-white shadow-inverse-action enabled:hover:bg-primary',
  secondary: 'bg-surface-high px-5 py-2.5 hover:bg-surface-highest',
  photo: 'bg-surface-highest px-4 py-2 shadow-xs hover:bg-surface-high',
  danger: 'px-3 py-2 text-error hover:bg-error/5',
}

export function Button({ children, variant = 'secondary', type = 'button', className = '', ...props }) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-xl disabled:opacity-60 font-semibold transition-colors active:scale-95 ${variant === 'inverse' ? 'text-base' : 'text-detail'} ${buttonVariants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
