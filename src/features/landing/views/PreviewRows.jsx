import { useTranslation } from 'react-i18next'
export function PreviewRows({ rows, columns = false }) {
  const { t } = useTranslation('landing')
  return (
    <dl className={`grid gap-2 rounded-xl bg-surface-low p-3 text-detail ${columns ? 'sm:grid-cols-2' : ''}`}>
      {rows.map(([label, detail]) => (
        <div key={label} className="min-w-0 rounded-lg bg-panel px-3 py-2 shadow-xs">
          <dt className="font-semibold">{t(label)}</dt>
          <dd className="mt-0.5 text-muted">{t(detail)}</dd>
        </div>
      ))}
    </dl>
  )
}
