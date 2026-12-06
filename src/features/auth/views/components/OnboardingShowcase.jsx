import { useTranslation } from 'react-i18next'
import { Icon } from '../../../../components/ui/Icon.jsx'
import { OnboardingModuleCard } from './OnboardingModuleCard.jsx'

const modules = (t) => [
  {
    icon: 'space_dashboard',
    title: t('workspaceSetup'),
    subtitle: t('deskCalibration'),
    description: t('aPlannedWorkspaceForOrganizingInvestigationsCollaborating'),
    examples: [t('sampleInvestigationGreenEnergyGrid')],
  },
  {
    icon: 'verified',
    title: t('sourceWhitelist'),
    subtitle: t('primaryWires'),
    description: t('aPlannedWayToOrganizePreferredSources'),
    examples: [t('wireServices'), t('research'), t('publicRecords')],
  },
  {
    icon: 'fact_check',
    title: t('factCheckWorkflow'),
    subtitle: t('claimReview'),
    description: t('aPlannedReviewStepForConnectingDraft'),
    examples: [t('sampleClaim'), t('citationReview')],
  },
  {
    icon: 'menu_book',
    title: t('editorialStylebook'),
    subtitle: t('syntaxTone'),
    description: t('plannedSettingsForRecordingNewsroomStylePreferences'),
    examples: [t('terminology'), t('tone'), t('attribution')],
  },
]

export function OnboardingShowcase() {
  const { t } = useTranslation('auth')
  return (
    <section
      aria-label={t('onboardingPreview')}
      className="relative isolate flex flex-col justify-between overflow-hidden rounded-[28px] bg-surface-low/60 p-6 shadow-card sm:p-8 wide:p-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-24 -top-24 -z-10 size-80 rounded-full bg-lavender/55 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute start-10 bottom-8 -z-10 size-72 rounded-full bg-mint/25 blur-3xl"
      />
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6">
        <h2 className="flex items-center gap-2 text-caps font-bold tracking-wider uppercase">
          <span aria-hidden="true" className="size-2.5 rounded-full bg-secondary" />{' '}
          {t('platformOnboardingPreview')}
        </h2>
        <span className="inline-flex items-center gap-2 rounded-full bg-panel px-3 py-1.5 font-mono text-caps shadow-xs">
          <Icon className="text-base text-primary">hub</Icon> {t('plannedModules')}
        </span>
      </div>
      <div className="my-4 py-6">
        <div className="mb-8 flex flex-col items-center text-center">
          <span className="grid size-20 place-items-center rounded-2xl bg-linear-to-tr from-primary via-primary-light to-secondary text-white shadow-action">
            <Icon className="text-4xl">auto_stories</Icon>
          </span>
          <h3 className="mt-3 text-xl font-bold tracking-tight">{t('genesisEditorialCore')}</h3>
          <p className="mt-1 font-mono text-caps text-muted">{t('sourceOrganizationEditorialReview')}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {modules(t).map((module, index) => (
            <OnboardingModuleCard key={module.title} module={module} mint={index % 2 === 1} />
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-panel p-4 shadow-xs">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-surface-high">
              <Icon className="text-xl">assignment_turned_in</Icon>
            </span>
            <div>
              <h3 className="text-detail font-bold">{t('preFlightNewsroomChecklist')}</h3>
              <p className="font-mono text-caps text-muted">{t('plannedReviewStepsBeforeEditorSignOff')}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 text-label">
            <span className="rounded-full bg-surface-mid px-3 py-1">{t('sourceReview')}</span>
            <span className="rounded-full bg-mint px-3 py-1 font-semibold text-mint-ink">
              {t('editorApproval')}
            </span>
          </div>
        </div>
      </div>
      <div className="mt-6 flex items-start gap-4 rounded-2xl bg-panel/90 p-6 shadow-card">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-white">
          <Icon className="text-[22px]">format_quote</Icon>
        </span>
        <div className="space-y-1">
          <p className="text-xl font-semibold tracking-tight">
            {t('yourIdeasYourStoriesEnhancedByIntelligenceLabel')}
          </p>
          <p className="text-muted">{t('designedForNewsroomsAndIndependentJournalistsWho')}</p>
        </div>
      </div>
    </section>
  )
}
