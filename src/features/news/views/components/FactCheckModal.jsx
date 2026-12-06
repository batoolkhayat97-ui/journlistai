import { useTranslation } from 'react-i18next'
import { useId } from 'react'
import { Button } from '../../../../components/ui/Button.jsx'
import Dialog from '../../../../components/ui/Dialog.jsx'
import { Icon } from '../../../../components/ui/Icon.jsx'
import { NewsCategory } from './NewsCardParts.jsx'

const publicationDate = { dateStyle: 'medium', timeZone: 'UTC' }
const scoreFormat = { style: 'percent', maximumFractionDigits: 1 }

function FactCheckArticleSummary({ article }) {
  const { t, i18n } = useTranslation('news')
  return (
    <section
      aria-label={t('selectedArticle')}
      className="space-y-2 rounded-xl border border-surface-high bg-surface-low/70 p-4"
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <NewsCategory article={article} />
        <span className="font-mono text-code font-semibold text-secondary">{article.publisher}</span>
        <time className="font-mono text-code text-muted" dateTime={article.publishedAt}>
          {new Intl.DateTimeFormat(i18n.language, publicationDate).format(new Date(article.publishedAt))}
        </time>
      </div>
      <h3 className="text-body font-semibold">{article.headline}</h3>
    </section>
  )
}

function FactCheckVerdict({ result }) {
  const { t } = useTranslation('news')
  const { status, verdict, explanation } = result
  const failed = status === 'error'
  const loading = status === 'loading'

  return (
    <section
      className={`space-y-2 rounded-xl border p-4 ${failed ? 'border-error/20 bg-error/5' : 'border-mint bg-mint/30'}`}
    >
      <h3 className="flex items-center justify-between gap-2 text-caps font-bold tracking-wide uppercase">
        {t('statusVerdict')} <Icon className="text-lg text-secondary">shield</Icon>
      </h3>
      <div role={failed ? 'alert' : 'status'}>
        <p className="text-lg font-bold">
          {loading ? t('checking') : failed ? t('requestFailed') : result.simulated ? t(verdict) : verdict}
        </p>
        <p className="mt-1 text-detail text-muted">
          {loading
            ? t('runningTheSimulation')
            : failed
              ? t('theSimulationCouldNotFinishClose')
              : result.simulated
                ? t(explanation)
                : explanation}
        </p>
      </div>
    </section>
  )
}

function ReliabilityScore({ score }) {
  const { t, i18n } = useTranslation('news')
  const available = Number.isFinite(score) && score >= 0 && score <= 100

  return (
    <section className="space-y-2 rounded-xl border border-surface-high bg-surface-low p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-caps font-bold tracking-wide uppercase">{t('reliabilityScore')}</h3>
        <span className="text-lg font-bold text-primary">
          {available ? new Intl.NumberFormat(i18n.language, scoreFormat).format(score / 100) : t('nA')}
        </span>
      </div>
      {available ? (
        <progress
          aria-label={t('reliabilityScoreText')}
          value={score}
          max={100}
          className="block h-2 w-full accent-primary"
        />
      ) : (
        <div aria-hidden="true" className="h-2 rounded-full bg-surface-highest" />
      )}
      <p className="font-mono text-code text-muted">
        {available ? t('scoreBasedOnTheVerificationResult') : t('noReliabilityScoreIsAvailable')}
      </p>
    </section>
  )
}

function FactCheckEvidenceList({ evidence, status }) {
  const { t } = useTranslation('news')

  return (
    <section className="space-y-3">
      <h3 className="text-body font-bold">{t('trustedSources')}</h3>
      {evidence.length ? (
        <ul className="space-y-2">
          {evidence.map(({ id, name, summary, url }) => (
            <li key={id} className="space-y-1 rounded-xl border border-surface-high p-3 text-detail">
              <p className="font-semibold">{name}</p>
              {summary && <p className="text-muted">{summary}</p>}
              {url && (
                <a className="block text-end font-semibold text-primary hover:underline" href={url}>
                  {t('viewSource')}
                </a>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-xl border border-surface-high p-4 text-detail text-muted">
          {status === 'loading'
            ? t('evidenceIsUnavailableWhileTheRequest')
            : t('noVerificationEvidenceIsAvailableFor')}
        </p>
      )}
    </section>
  )
}

export default function FactCheckModal({ article, result, evidence = [], onClose, onViewArticle }) {
  const { t } = useTranslation('news')
  const titleId = useId()

  return (
    <Dialog wide lockScroll titleId={titleId} onClose={onClose}>
      <div className="flex max-h-[calc(100dvh-2rem)] flex-col wrap-anywhere">
        <header className="flex shrink-0 items-center gap-3 border-b border-surface-high bg-surface-low/80 px-4 py-3 sm:px-6 sm:py-4">
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-lavender text-primary">
            <Icon className="text-xl">fact_check</Icon>
          </span>
          <div className="min-w-0 flex-1">
            <h2 id={titleId} className="text-lg font-bold leading-tight">
              {t('factCheckResults')}
            </h2>
            <p className="font-mono text-code text-muted">
              Journalist AI · {result.simulated ? t('simulatedFactCheck') : t('articleVerification')}
            </p>
          </div>
          <form method="dialog">
            <Button
              type="submit"
              className="size-9 bg-transparent! p-0! hover:bg-surface-high!"
              aria-label={t('closeFactCheckResults')}
            >
              <Icon className="text-lg">close</Icon>
            </Button>
          </form>
        </header>
        <div className="min-h-0 space-y-4 overflow-y-auto overscroll-contain p-4 sm:p-6">
          <FactCheckArticleSummary article={article} />
          <div className="grid gap-3 sm:grid-cols-2">
            <FactCheckVerdict result={result} />
            <ReliabilityScore score={result.reliabilityScore} />
          </div>
          <FactCheckEvidenceList evidence={evidence} status={result.status} />
        </div>
        <footer className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-surface-high bg-surface-low/80 px-4 py-3 sm:px-6">
          <Button
            className="bg-transparent! px-0! text-primary underline underline-offset-4"
            onClick={onViewArticle}
          >
            {t('viewFullArticle')}
          </Button>
          <form method="dialog">
            <Button type="submit">{t('close')}</Button>
          </form>
        </footer>
      </div>
    </Dialog>
  )
}
