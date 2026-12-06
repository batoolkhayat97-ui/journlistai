import { useTranslation } from 'react-i18next'
import { Icon } from '../../../../components/ui/Icon.jsx'
import { workflowSteps } from './landingContent.js'

export function HowItWorksSection() {
  const { t, i18n } = useTranslation('landing')
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      className="bg-surface-low/70 px-5 py-16 md:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-8">
          <h2 id="how-it-works-title" className="text-3xl font-bold tracking-tight md:text-[44px]/[52px]">
            {t('howJournalistAIWorks')}
          </h2>
          <p className="max-w-sm text-muted">{t('aLookAtThePlannedWorkflow')}</p>
        </header>
        <ol className="grid gap-6 md:grid-cols-3">
          {workflowSteps.map(({ icon, title, description }, index) => (
            <li key={title} className="rounded-2xl bg-panel p-6 shadow-card">
              <div className="mb-5 flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-xl bg-lavender text-primary">
                  <Icon className="text-2xl">{icon}</Icon>
                </span>
                <span className="font-mono text-code text-secondary" aria-hidden="true">
                  {(index + 1).toLocaleString(i18n.language, { minimumIntegerDigits: 2 })}
                </span>
              </div>
              <h3 className="text-xl font-semibold">{t(title)}</h3>
              <p className="mt-2 text-muted">{t(description)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
