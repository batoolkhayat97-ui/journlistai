import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Icon } from '../../../../components/ui/Icon.jsx'
import { EditorialWorkflowPreview } from './EditorialWorkflowPreview.jsx'

const actionClass = 'inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-semibold transition-colors'

export function GetStartedLink() {
  const { t } = useTranslation('landing')
  return (
    <Link
      to="/register"
      className={`${actionClass} bg-inverse-surface text-white shadow-inverse-action hover:bg-primary`}
    >
      {t('getStarted')} <Icon className="text-[18px] rtl:-scale-x-100">arrow_forward</Icon>
    </Link>
  )
}

export function LandingSecondaryLink({ to, icon, children }) {
  return (
    <Link to={to} className={`${actionClass} bg-panel/90 shadow-card hover:bg-surface-mid`}>
      <Icon className="text-[18px] text-secondary">{icon}</Icon>
      {children}
    </Link>
  )
}

export function HeroSection() {
  const { t } = useTranslation('landing')
  return (
    <section
      aria-labelledby="landing-title"
      className="relative isolate overflow-hidden px-5 pt-16 pb-12 text-center md:px-12 md:pt-24 lg:pb-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-20 -top-32 -z-10 h-[680px] bg-[radial-gradient(ellipse_at_50%_25%,var(--color-lavender),transparent_58%),radial-gradient(ellipse_at_12%_82%,var(--color-mint),transparent_44%),radial-gradient(ellipse_at_90%_88%,var(--color-lavender),transparent_45%)] opacity-55 blur-3xl"
      />
      <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-panel/90 px-4 py-1.5 text-caps font-bold tracking-wider text-secondary uppercase shadow-card">
        <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-secondary" />{' '}
        {t('humanLedEditorialWorkspace')}
      </p>
      <h1
        id="landing-title"
        className="mx-auto max-w-4xl text-[40px]/[1.16] font-bold tracking-tight sm:text-[52px] lg:text-[64px]/[1.125]"
      >
        {t('intelligentJournalism')}
        <br className="hidden sm:block" />{' '}
        <span className="bg-linear-to-r from-primary via-primary-light to-secondary bg-clip-text text-transparent">
          {t('poweredByAI')}
        </span>
      </h1>
      <p className="mx-auto mt-4 max-w-2xl text-lg leading-7 text-muted">
        {t('journalistAIIsAnEditorialWorkspace')}
      </p>
      <div className="mt-8 mb-12 flex flex-wrap justify-center gap-4 lg:mb-20">
        <GetStartedLink />
        <LandingSecondaryLink to="/#features" icon="tune">
          {t('exploreFeatures')}
        </LandingSecondaryLink>
      </div>
      <EditorialWorkflowPreview />
    </section>
  )
}
