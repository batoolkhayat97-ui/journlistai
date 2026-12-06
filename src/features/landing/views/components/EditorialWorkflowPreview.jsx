import { useTranslation } from 'react-i18next'
import { Icon } from '../../../../components/ui/Icon.jsx'
import { workflowPanels } from './landingContent.js'
import { PreviewRows } from './PreviewRows.jsx'

const connections = [
  'M600 345 C485 295 388 235 276 120',
  'M600 345 C715 295 812 235 924 120',
  'M600 345 C485 408 388 464 276 570',
  'M600 345 V570',
  'M600 345 C715 408 812 464 924 570',
]

function WorkflowPreviewCard({ id, title, icon, placement, mint, rows }) {
  const { t } = useTranslation('landing')
  return (
    <article id={id} className={`relative min-w-0 rounded-xl bg-panel/95 p-4 text-start shadow-card ${placement}`}>
      <div className="mb-3 flex items-center gap-2">
        <span
          className={`grid size-8 shrink-0 place-items-center rounded-lg ${mint ? 'bg-mint text-mint-ink' : 'bg-lavender text-primary'}`}
        >
          <Icon className="text-[18px]">{icon}</Icon>
        </span>
        <h3 className="text-detail font-bold">{t(title)}</h3>
      </div>
      <PreviewRows rows={rows} />
    </article>
  )
}

export function EditorialWorkflowPreview() {
  const { t } = useTranslation('landing')
  return (
    <section aria-labelledby="workflow-preview" className="relative mx-auto w-full max-w-[1200px]">
      <h2 id="workflow-preview" className="mb-5 text-caps font-bold tracking-wider text-secondary uppercase">
        {t('editorialWorkflowIllustrativePreviews')}
      </h2>
      <div className="relative isolate grid items-start gap-4 sm:grid-cols-2 xl:min-h-[690px] xl:grid-cols-[1.1fr_1fr_1.1fr] xl:grid-rows-[1fr_auto_1fr] xl:items-center xl:gap-x-8">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden size-full rtl:-scale-x-100 xl:block"
          viewBox="0 0 1200 690"
          preserveAspectRatio="none"
          fill="none"
        >
          <defs>
            <radialGradient id="workflow-connection">
              <stop stopColor="var(--color-primary-light)" />
              <stop offset="1" stopColor="var(--color-secondary)" stopOpacity=".4" />
            </radialGradient>
          </defs>
          {connections.map((path) => (
            <path key={path} d={path} stroke="url(#workflow-connection)" strokeWidth="2" strokeDasharray="6 6" />
          ))}
        </svg>
        <div className="relative justify-self-center py-5 sm:col-span-2 xl:col-span-1 xl:col-start-2 xl:row-start-2">
          <div className="relative mx-auto grid size-24 place-items-center">
            <div className="absolute -inset-5 rounded-full bg-lavender/80 blur-xl motion-safe:animate-pulse" />
            <div className="relative grid size-full place-items-center rounded-full bg-linear-to-br from-primary via-primary-light to-secondary text-white shadow-inner">
              <Icon className="text-[42px]">neurology</Icon>
            </div>
          </div>
          <p className="relative mt-3 rounded-full bg-panel px-4 py-1 text-label font-semibold shadow-xs">
            {t('aIOrchestrator')}
          </p>
        </div>
        {workflowPanels.map((panel) => (
          <WorkflowPreviewCard key={panel.title} {...panel} />
        ))}
      </div>
    </section>
  )
}
