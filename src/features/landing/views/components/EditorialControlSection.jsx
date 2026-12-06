import { useTranslation } from 'react-i18next'
import { Icon } from '../../../../components/ui/Icon.jsx'

export function EditorialControlSection() {
  const { t } = useTranslation('landing')
  return (
    <section
      id="about-us"
      aria-labelledby="editorial-control-title"
      className="bg-surface-low px-5 py-12 md:px-12 md:py-16"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-2xl bg-panel p-6 shadow-card md:p-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-mint/40 px-3 py-1 text-label font-bold text-mint-ink">
            <Icon className="text-base">gavel</Icon> {t('editorialControl')}
          </p>
          <h2 id="editorial-control-title" className="text-2xl font-semibold tracking-tight md:text-[28px]/9">
            {t('journalistsDecideWhatGetsPublished')}
          </h2>
          <p className="mt-2 text-muted">{t('journalistsRetainControlOverEveryEdit')}</p>
        </div>
        <ul className="flex flex-wrap gap-4 rounded-xl bg-surface-low p-4 text-detail font-semibold lg:shrink-0">
          <li className="flex items-center gap-2">
            <span className="grid size-9 place-items-center rounded-full bg-mint text-mint-ink">
              <Icon className="text-xl">person_check</Icon>
            </span>
            {t('journalistLedEditing')}
          </li>
          <li className="flex items-center gap-2">
            <span className="grid size-9 place-items-center rounded-full bg-lavender text-primary">
              <Icon className="text-xl">history_edu</Icon>
            </span>
            {t('sourceReview')}
          </li>
        </ul>
      </div>
    </section>
  )
}
