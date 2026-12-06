import { useTranslation } from 'react-i18next'
import { Icon } from '../../../../components/ui/Icon.jsx'
import { landingFeatures } from './landingContent.js'
import { PreviewRows } from './PreviewRows.jsx'

export function FeaturesSection() {
  const { t } = useTranslation('landing')
  return (
    <section id="features" aria-labelledby="features-title" className="px-5 py-16 md:px-12 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <header className="mx-auto mb-10 max-w-3xl text-center">
          <p className="mb-2 text-caps font-bold tracking-wider text-secondary uppercase">
            {t('plannedFeaturesIllustrativePreviews')}
          </p>
          <h2 id="features-title" className="text-3xl font-bold tracking-tight md:text-[44px]/[52px]">
            {t('everythingJournalistsNeedInOneIntelligent')}
          </h2>
          <p className="mt-3 text-muted">{t('theseExamplesShowThePlannedEditorial')}</p>
        </header>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {landingFeatures.map(({ icon, title, description, layout = '', mint, rows }) => (
            <article
              key={title}
              className={`flex min-w-0 flex-col justify-between rounded-2xl bg-panel p-6 shadow-card ${layout}`}
            >
              <div className="mb-4">
                <span
                  className={`mb-3 grid size-9 place-items-center rounded-lg ${mint ? 'bg-mint text-mint-ink' : 'bg-lavender text-primary'}`}
                >
                  <Icon className="text-xl">{icon}</Icon>
                </span>
                <h3 className={`font-semibold tracking-tight ${layout ? 'text-2xl' : 'text-xl'}`}>{t(title)}</h3>
                <p className="mt-1 text-muted">{t(description)}</p>
              </div>
              <PreviewRows rows={rows} columns={Boolean(layout)} />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
