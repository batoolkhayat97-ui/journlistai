import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Icon } from '../ui/Icon.jsx'

const footerGroups = [
  {
    title: 'editorialSuite',
    items: [
      ['features', '/#features'],
      ['howItWorks', '/#how-it-works'],
      ['factChecking', '/#fact-checking'],
      ['trustedSources', '/#trusted-sources'],
    ],
  },
  {
    title: 'platformLegal',
    items: [
      ['articleEditor', '/#article-editor'],
      ['citationTools', '/#citation-tools'],
      ['aboutUs', '/#about-us'],
      ['privacy'],
      ['terms'],
    ],
  },
]

export function PublicFooter() {
  const { t, i18n } = useTranslation('common')
  return (
    <footer className="bg-surface-low">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-10 md:px-12">
        <div className="grid gap-6 pb-10 md:grid-cols-[5fr_4fr_3fr]">
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-3 text-xl font-semibold tracking-tight">
              <span className="grid size-9 place-items-center rounded-lg bg-panel text-primary shadow-xs">
                <Icon className="text-xl">edit_note</Icon>
              </span>
              <span>
                Journalist <span className="text-primary">AI</span>
              </span>
            </Link>
            <p className="max-w-sm text-muted">{t('anEditorialWorkspaceForJournalists')}</p>
            <span className="inline-flex items-center gap-2 rounded-full bg-mint/40 px-3 py-1.5 text-label text-mint-ink">
              <Icon className="text-base">verified_user</Icon> {t('humanLedEditorialWorkflow')}
            </span>
          </div>
          {footerGroups.map(({ title, items }) => (
            <div key={title} className="space-y-3">
              <h2 className="text-caps font-bold tracking-wider uppercase">{t(title)}</h2>
              <ul className="space-y-2.5 text-detail text-muted/75">
                {items.map(([label, to]) => (
                  <li key={label}>
                    {to ? (
                      <Link to={to} className="hover:text-primary">
                        {t(label)}
                      </Link>
                    ) : (
                      <span aria-disabled="true">{t('unavailable', { label: t(label) })}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-surface-mid/50 px-6 py-4 text-muted">
          <p className="font-mono text-code">
            {t('copyright', {
              year: new Date().getFullYear().toLocaleString(i18n.language, { useGrouping: false }),
            })}
          </p>
          <div className="flex flex-wrap gap-6 text-detail text-muted/75">
            <span aria-disabled="true">{t('privacyPolicyUnavailable')}</span>
            <span aria-disabled="true">{t('termsOfServiceUnavailable')}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
