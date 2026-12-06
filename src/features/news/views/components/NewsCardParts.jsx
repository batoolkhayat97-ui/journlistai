import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { Button } from '../../../../components/ui/Button.jsx'
import { Icon } from '../../../../components/ui/Icon.jsx'

export function NewsCategory({ article }) {
  const { t } = useTranslation('news')
  const color =
    article.variant === 'editorial'
      ? 'bg-surface-highest text-muted'
      : ['Politics', 'Health'].includes(article.category)
        ? 'bg-panel/90 text-secondary'
        : 'bg-panel/90 text-violet-ink'

  return (
    <span className={`rounded-full px-3 py-0.5 text-caps font-bold tracking-wider uppercase ${color}`}>
      {t('news:' + article.categoryLabel)}
    </span>
  )
}

export function NewsImage({ article, featured }) {
  const { t } = useTranslation('news')
  const [failed, setFailed] = useState(false)

  return (
    <div
      className={`relative overflow-hidden bg-surface-high ${featured ? 'min-h-64 wide:min-h-[420px]' : 'h-52'}`}
    >
      {failed ? (
        <div className="absolute inset-0 grid place-content-center justify-items-center gap-1 px-4 text-center text-label text-muted">
          <Icon className="text-3xl">image_not_supported</Icon>
          {t('imageUnavailable')}
        </div>
      ) : (
        <img
          src={article.imageUrl}
          alt={t(article.id, { defaultValue: article.imageAlt })}
          loading={featured ? 'eager' : 'lazy'}
          onError={() => setFailed(true)}
          className="absolute inset-0 size-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"
        />
      )}
      <div className="absolute start-3 top-3 flex flex-wrap items-center gap-2">
        <NewsCategory article={article} />
        {featured && (
          <span className="inline-flex items-center gap-1 rounded-full bg-ink/80 px-3 py-0.5 font-mono text-code text-white">
            <Icon className="text-sm">sensors</Icon> {t('leadWire')}
          </span>
        )}
      </div>
    </div>
  )
}

export function NewsMetadata({ article }) {
  const { t, i18n } = useTranslation('news')
  return (
    <div className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-muted">
      <span className="inline-flex items-center gap-1 text-detail font-semibold text-ink">
        {article.desk && <Icon className="text-lg text-primary">public</Icon>}
        {article.publisher}
      </span>
      <span aria-hidden="true">&bull;</span>
      <time className="font-mono text-code" dateTime={article.publishedAt} title={t('ageAtDemoSnapshot')}>
        {i18n.language === 'ar'
          ? new Intl.RelativeTimeFormat('ar').format(
              -parseInt(article.snapshotAge, 10),
              article.snapshotAge.includes('m') ? 'minute' : 'hour',
            )
          : article.snapshotAge}
      </time>
      {article.desk && (
        <>
          <span aria-hidden="true">&bull;</span>
          <span className="font-mono text-code">{t(article.desk)}</span>
        </>
      )}
    </div>
  )
}

export function NewsActions({ article, featured, onDetails, onFactCheck }) {
  const { t } = useTranslation('news')
  const editorial = article.variant === 'editorial'
  const detailsLabel = editorial ? t('overview') : t('viewDetails')

  return (
    <div className={`flex flex-wrap items-center gap-2 ${featured ? '' : 'justify-between'}`}>
      <Button
        onClick={() => onDetails(article)}
        title={detailsLabel}
        aria-label={t('detailsFor', { label: detailsLabel, headline: article.headline })}
      >
        {editorial ? (
          <>
            {t('overview')} <Icon className="text-base rtl:rotate-180">chevron_right</Icon>
          </>
        ) : (
          <>
            <Icon className="text-lg">{featured ? 'visibility' : 'arrow_outward'}</Icon>
            {featured && t('viewDetails')}
          </>
        )}
      </Button>
      <button
        type="button"
        onClick={() => onFactCheck(article.id)}
        aria-label={t('news:factCheckFor', { headline: article.headline })}
        className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-detail font-semibold shadow-xs transition-colors ${featured ? 'bg-secondary text-white hover:bg-mint-ink' : 'bg-mint text-mint-ink hover:bg-secondary hover:text-white'}`}
      >
        <Icon className="text-lg">{featured ? 'verified_user' : 'shield'}</Icon> {t('factCheck')}
      </button>
    </div>
  )
}
