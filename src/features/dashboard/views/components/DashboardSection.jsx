import { Link } from 'react-router-dom'
import { Icon } from '../../../../components/ui/Icon.jsx'

export default function DashboardSection({ title, to, linkLabel, children }) {
  return (
    <section className="min-w-0 space-y-4 rounded-2xl bg-panel p-4 shadow-card sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <h2 className="text-[28px] leading-tight font-semibold tracking-tight">{title}</h2>
        <Link
          to={to}
          className="inline-flex items-center gap-1 text-detail font-semibold text-primary hover:underline"
        >
          {linkLabel}
          <Icon className="text-base rtl:rotate-180">arrow_forward</Icon>
        </Link>
      </div>
      {children}
    </section>
  )
}
