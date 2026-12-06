import { Icon } from '../../../../components/ui/Icon.jsx'

export function OnboardingModuleCard({ module, mint }) {
  const { icon, title, subtitle, description, examples } = module

  return (
    <article className="rounded-2xl bg-panel/90 p-5 shadow-card">
      <div className="mb-3 flex items-center gap-2.5">
        <span
          className={`grid size-8 shrink-0 place-items-center rounded-lg ${mint ? 'bg-mint text-mint-ink' : 'bg-lavender text-violet-ink'}`}
        >
          <Icon className="text-[18px]">{icon}</Icon>
        </span>
        <div className="min-w-0">
          <h3 className="text-body font-semibold">{title}</h3>
          <p className="font-mono text-[10px] text-muted">{subtitle}</p>
        </div>
      </div>
      <p className="mb-3 text-detail text-muted">{description}</p>
      <ul className="flex flex-wrap gap-1.5">
        {examples.map((example) => (
          <li
            key={example}
            className={`rounded px-2 py-1 font-mono text-[10px] ${mint ? 'bg-mint/40 text-mint-ink' : 'bg-surface-low text-muted'}`}
          >
            {example}
          </li>
        ))}
      </ul>
    </article>
  )
}
