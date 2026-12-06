import { useTranslation } from 'react-i18next'
import { Icon } from '../../../../components/ui/Icon.jsx'
import { policyLabels } from '../../models/sourceOptions.js'

export default function SourceTabs({ policy, counts, onChange }) {
  const { t, i18n } = useTranslation('sources')
  function handleKey(event) {
    const tabs = Array.from(event.currentTarget.querySelectorAll('[role="tab"]'))
    const next = {
      Home: tabs[0],
      End: tabs[1],
      ArrowLeft: tabs.find((tab) => tab !== event.target),
      ArrowRight: tabs.find((tab) => tab !== event.target),
    }[event.key]
    if (next) {
      event.preventDefault()
      next.focus()
      onChange(next.value)
    }
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 bg-surface-low p-4">
      <div
        role="tablist"
        aria-label={t('sourcePolicy')}
        onKeyDown={handleKey}
        className="flex flex-wrap gap-1 rounded-xl bg-surface-mid p-1"
      >
        {Object.entries(policyLabels).map(([value, label]) => {
          const selected = policy === value
          const trusted = value === 'trusted'
          return (
            <button
              key={value}
              type="button"
              value={value}
              id={`sources-tab-${value}`}
              role="tab"
              aria-selected={selected}
              aria-controls="sources-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => onChange(value)}
              className={`inline-flex items-center gap-2 rounded-lg px-2.5 py-2 text-detail sm:px-4 ${selected ? 'bg-panel font-semibold shadow-xs' : 'text-muted hover:bg-panel/60'}`}
            >
              <Icon className={`text-base ${trusted ? 'text-mint-ink' : 'text-error'}`}>
                {trusted ? 'verified_user' : 'gpp_bad'}
              </Icon>
              {t('policySources', { value1: t(label) })}
              <span
                className={`rounded-full px-2 text-label ${selected && trusted ? 'bg-mint' : 'bg-surface-high'}`}
              >
                {counts[value].toLocaleString(i18n.language)}
              </span>
            </button>
          )
        })}
      </div>
      <span className="flex items-center gap-1 font-mono text-code text-muted">
        <Icon className="text-base">shield</Icon> {t('demoSourcePolicies')}
      </span>
    </div>
  )
}
