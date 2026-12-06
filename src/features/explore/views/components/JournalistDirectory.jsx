import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Avatar } from '../../../../components/ui/Avatar.jsx'
import { Icon } from '../../../../components/ui/Icon.jsx'
import { journalistPath, useDiscoveryPrefix } from '../../../../routes/discoveryPaths.js'

function JournalistCard({ journalist, articleCount }) {
  const { t } = useTranslation('explore')
  const prefix = useDiscoveryPrefix()
  const { id, fullName, photo, title, bio } = journalist

  return (
    <article className="flex min-w-0 flex-col gap-4 rounded-2xl bg-panel p-6 shadow-shell">
      <div className="flex flex-wrap items-center gap-4">
        <Avatar name={fullName} photo={photo} showPhotoBadge={false} />
        <div>
          <h3 className="text-xl font-bold">{fullName}</h3>
          <p className="text-detail text-muted">{title}</p>
        </div>
      </div>
      <p className="text-muted">{bio}</p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-2">
        <p className="font-mono text-code text-muted">{t('publications', { count: articleCount })}</p>
        <Link
          to={prefix + journalistPath(id)}
          aria-label={t('viewName', { name: fullName })}
          className="inline-flex items-center gap-1.5 rounded-lg bg-surface-low px-3 py-1.5 text-detail font-semibold hover:bg-lavender"
        >
          {t('viewProfile')} <Icon className="text-base rtl:rotate-180">arrow_forward</Icon>
        </Link>
      </div>
    </article>
  )
}

export default function JournalistDirectory({ journalists, articleCounts, hasJournalists }) {
  const { t } = useTranslation('explore')
  if (journalists.length === 0) {
    return (
      <div className="rounded-2xl bg-panel p-8 text-center shadow-shell">
        <h3 className="font-bold">{hasJournalists ? t('noMatchingJournalists') : t('noJournalistsAvailable')}</h3>
        {hasJournalists && <p className="mt-1 text-muted">{t('tryAnotherNameTitleOrKeyword')}</p>}
      </div>
    )
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {journalists.map((journalist) => (
        <JournalistCard
          key={journalist.id}
          journalist={journalist}
          articleCount={articleCounts.get(journalist.id) ?? 0}
        />
      ))}
    </div>
  )
}
