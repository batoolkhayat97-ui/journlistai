import { useId } from 'react'
import { Icon } from './Icon.jsx'

const iconStyles = {
  purple: 'bg-lavender text-violet-ink',
  green: 'bg-mint text-mint-ink',
  neutral: 'bg-surface-high text-ink',
}

export default function SectionCard({ title, description, icon, tone = 'purple', children }) {
  const headingId = useId()

  return (
    <section
      aria-labelledby={headingId}
      className="flex flex-col gap-8 rounded-2xl bg-panel p-5 shadow-card sm:p-8"
    >
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-3">
          <span className={`grid size-7 shrink-0 place-items-center rounded-lg ${iconStyles[tone]}`}>
            <Icon className="text-[18px]">{icon}</Icon>
          </span>
          <h2 id={headingId} className="text-xl leading-7 font-semibold tracking-tight">
            {title}
          </h2>
        </div>
        <p className="ps-10 text-detail text-muted">{description}</p>
      </div>
      {children}
    </section>
  )
}
