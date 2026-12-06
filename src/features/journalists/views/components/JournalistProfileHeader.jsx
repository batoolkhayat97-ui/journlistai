import { useTranslation } from 'react-i18next'
import { Icon } from '../../../../components/ui/Icon.jsx'

export default function JournalistProfileHeader({ journalist, initials, articleCount }) {
  const { t } = useTranslation('journalists')
  return (
    <section
      aria-labelledby="journalist-name"
      className="relative mb-10 overflow-hidden rounded-2xl bg-panel p-5 shadow-card sm:p-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-24 -top-24 size-96 rounded-full bg-lavender/30 blur-3xl"
      />
      <div className="relative flex flex-wrap items-start justify-between gap-6">
        <div className="flex min-w-0 flex-[1_1_28rem] items-start gap-4 sm:gap-6">
          <div className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-2xl bg-surface-high text-xl font-bold tracking-tight shadow-inner sm:size-20">
            {journalist.photo ? (
              <img src={journalist.photo} alt="" className="size-full object-cover" />
            ) : (
              <span aria-hidden="true">{initials}</span>
            )}
          </div>
          <div className="min-w-0 max-w-3xl space-y-2 [overflow-wrap:anywhere]">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <h2 id="journalist-name" className="text-[28px] leading-9 font-bold tracking-tight">
                {journalist.fullName}
              </h2>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3 py-1 text-label font-semibold text-mint-ink">
                <Icon className="text-base">badge</Icon> {t('journalist')}
              </span>
            </div>
            {journalist.username && (
              <p className="font-mono text-code text-muted">
                <bdi>@{journalist.username}</bdi>
              </p>
            )}
            {journalist.bio && <p className="text-lg leading-relaxed font-medium">{journalist.bio}</p>}
          </div>
        </div>
      </div>
      <div className="relative mt-8 flex flex-wrap items-center justify-between gap-4 pt-4 text-detail">
        <div className="flex min-w-0 flex-wrap items-center gap-x-6 gap-y-3 text-muted">
          {journalist.website && (
            <a
              href={journalist.website}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-w-0 items-center gap-1.5 font-medium text-ink hover:text-primary"
            >
              <Icon className="text-lg text-muted">language</Icon>
              <bdi className="[overflow-wrap:anywhere]">{journalist.website.replace(/^https?:\/\//i, '')}</bdi>
              <Icon className="text-sm">open_in_new</Icon>
            </a>
          )}
          <span className="flex items-center gap-2">
            <Icon className="text-lg">work</Icon>
            {journalist.title}
          </span>
          {journalist.organization && (
            <span className="flex items-center gap-2">
              <Icon className="text-lg text-secondary">apartment</Icon>
              {journalist.organization}
            </span>
          )}
        </div>
        <span className="inline-flex items-center gap-2 rounded-lg bg-surface-mid px-3.5 py-1.5 text-label font-bold">
          <Icon className="text-lg text-primary">feed</Icon>
          {t('publications', { count: articleCount })}
        </span>
      </div>
    </section>
  )
}
