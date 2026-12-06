import { useTranslation } from 'react-i18next'
import { Icon } from '../../../../components/ui/Icon.jsx'

const features = (t) => [
  ['edit_note', t('aiWriting'), t('exploreLeadsAndDraftIdeas')],
  ['fact_check', t('factChecking'), t('reviewClaimsAgainstSupportingEvidence')],
  ['source', t('trustedSources'), t('organizeReferencesForAStory')],
  ['tune', t('toneAnalysis'), t('reviewToneAndStyleAgainstEditorialGuidelines')],
]

export function LoginShowcase() {
  const { t } = useTranslation('auth')
  return (
    <section
      aria-labelledby="login-preview-title"
      className="relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl bg-surface-low p-6 shadow-card sm:p-8 xl:p-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-32 -top-32 size-96 rounded-full bg-lavender/60 blur-[80px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute start-10 bottom-10 size-80 rounded-full bg-mint/60 blur-[90px]"
      />
      <div className="relative flex flex-wrap items-center justify-between gap-3">
        <h2 id="login-preview-title" className="font-mono text-code text-muted uppercase">
          {t('editorialWorkspace')}
        </h2>
        <span className="inline-flex items-center gap-2 rounded-full bg-panel/80 px-3 py-1.5 text-label shadow-xs">
          <Icon className="text-base text-primary">auto_awesome</Icon> {t('featurePreview')}
        </span>
      </div>
      <div className="relative mx-auto grid w-full max-w-xl grid-cols-1 items-center gap-4 py-8 min-[360px]:grid-cols-2 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:gap-y-8 lg:py-10">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden size-full text-primary/25 min-[360px]:block"
          viewBox="0 0 600 320"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M120 65 C195 65 210 160 300 160 S405 65 480 65 M120 255 C195 255 210 160 300 160 S405 255 480 255"
            stroke="currentColor"
            strokeDasharray="4 4"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div
          aria-hidden="true"
          className="relative col-span-full row-start-1 grid place-items-center py-3 min-[360px]:row-start-2 sm:col-span-1 sm:col-start-2 sm:row-span-2 sm:row-start-1"
        >
          <div className="relative grid size-24 place-items-center rounded-full bg-linear-to-br from-lavender via-panel to-mint shadow-action xl:size-28">
            <div className="absolute -inset-2 rounded-full border border-primary/20" />
            <div className="absolute -inset-3 rounded-full border border-dashed border-secondary/20" />
            <span className="relative flex size-[72%] flex-col items-center justify-center rounded-full bg-surface text-primary shadow-inner">
              <Icon className="size-8 overflow-hidden text-[32px]">neurology</Icon>
              <span className="font-mono text-[10px] text-muted">{t('core')}</span>
            </span>
          </div>
        </div>
        {features(t).map(([icon, title, description], index) => (
          <div
            key={title}
            className={`relative h-full min-w-0 rounded-xl bg-panel/90 p-3.5 shadow-registration ${index % 2 ? 'text-secondary' : 'text-primary'}`}
          >
            <h3 className="mb-1.5 flex items-center gap-1.5 text-caps font-bold tracking-wide uppercase">
              <Icon className="size-[17px] overflow-hidden text-[17px]">{icon}</Icon>
              <span className="min-w-0 text-ink">{title}</span>
            </h3>
            <p className="text-detail text-muted">{description}</p>
          </div>
        ))}
      </div>
      <div className="relative flex items-start gap-4 rounded-xl bg-panel/80 p-4 shadow-card sm:p-6">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-lavender text-primary">
          <Icon className="text-xl">format_quote</Icon>
        </span>
        <div>
          <p className="text-lg font-semibold tracking-tight sm:text-xl">
            {t('yourIdeasYourStoriesEnhancedByIntelligence')}
          </p>
          <p className="mt-1 text-detail text-muted">{t('plannedEditorialToolsToSupportJournalistsFrom')}</p>
        </div>
      </div>
    </section>
  )
}
