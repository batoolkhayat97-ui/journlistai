import { useTranslation } from 'react-i18next'
import { Icon } from '../../../../components/ui/Icon.jsx'
import { categoryLabels } from '../../models/sourceOptions.js'

const avatarColors = [
  'bg-mint text-mint-ink',
  'bg-lavender text-violet-ink',
  'bg-secondary text-white',
  'bg-surface-high',
]
const actionStyle = 'grid size-8 shrink-0 place-items-center rounded-lg hover:bg-surface-mid'

export default function SourceTable({ entries, policy, onEdit, onRemove }) {
  const { t, i18n } = useTranslation('sources')
  return (
    <div className="overflow-x-auto" role="region" aria-label={t('sourceTable')} tabIndex={0}>
      <table className="w-full min-w-[690px] text-start">
        <thead className="bg-surface-low text-start text-caps font-semibold uppercase">
          <tr>
            {[
              policy === 'trusted' ? t('sourceEditorialFocus') : t('restrictedDomainReason'),
              t('websiteDomainLabel'),
              t('category'),
              t('dateAdded'),
              t('mockPolicyLabel'),
              t('actions'),
            ].map((label, index) => (
              <th
                key={label}
                scope="col"
                className={`px-3 py-3.5 ${index === 0 ? 'ps-6' : ''} ${index === 5 ? 'pe-6 text-end' : 'text-start'}`}
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-surface-low">
          {entries.map((source) => {
            const trusted = source.policy === 'trusted'
            const initials = Array.from(source.name)
              .filter((character) => /\p{L}/u.test(character))
              .slice(0, 2)
              .join('')
              .toUpperCase()
            const color = avatarColors[source.id.charCodeAt(0) % avatarColors.length]
            const domain = <bdi>{source.domain}</bdi>
            return (
              <tr key={source.id} className="hover:bg-surface-low/50">
                <th scope="row" className="w-[30%] px-3 py-4 ps-6 text-start font-normal">
                  <div className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className={`grid size-10 shrink-0 place-items-center rounded-xl text-detail font-semibold ${trusted ? color : 'bg-error/10 text-error'}`}
                    >
                      {initials}
                    </span>
                    <div className="min-w-0">
                      <p dir="auto" className="font-semibold wrap-anywhere">
                        {source.name}
                      </p>
                      {source.notes && (
                        <p dir="auto" className="line-clamp-3 font-mono text-code wrap-anywhere text-muted">
                          {source.notes}
                        </p>
                      )}
                    </div>
                  </div>
                </th>
                <td className="px-3 py-4 font-mono text-code wrap-anywhere">
                  {trusted ? (
                    <a
                      href={source.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      {domain} <Icon className="text-sm">open_in_new</Icon>
                      <span className="sr-only"> {t('opensInANewTab')}</span>
                    </a>
                  ) : (
                    <span className="text-error">{domain}</span>
                  )}
                </td>
                <td className="px-3 py-4">
                  <span className="rounded-full bg-surface-mid px-2 py-1 text-label box-decoration-clone">
                    {t(categoryLabels[source.category])}
                  </span>
                </td>
                <td className="px-3 py-4 font-mono text-code text-muted">
                  <time dateTime={source.addedAt}>
                    <bdi>
                      {new Date(source.addedAt).toLocaleDateString(i18n.language, {
                        dateStyle: 'medium',
                        timeZone: 'UTC',
                      })}
                    </bdi>
                  </time>
                </td>
                <td className="px-3 py-4">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-label ${trusted ? 'bg-mint/50 text-mint-ink' : 'bg-error/10 text-error'}`}
                  >
                    <span className="size-1 shrink-0 rounded-full bg-current" />
                    {trusted ? t('trustedGrounding') : t('blockedDomain')}
                  </span>
                  <span className="mt-1 block font-mono text-caps text-muted">
                    {source.citations.toLocaleString(i18n.language)} {t('mockCitations')}
                  </span>
                </td>
                <td className="px-3 py-4 pe-6">
                  <div className="flex justify-end gap-1">
                    <button
                      type="button"
                      title={t('editSourceLabel')}
                      aria-label={t('editRecord', { value1: source.name })}
                      className={actionStyle}
                      onClick={() => onEdit(source)}
                    >
                      <Icon className="text-lg">edit</Icon>
                    </button>
                    <button
                      type="button"
                      title={t('removeSourceLabel')}
                      aria-label={t('removeRecord', { value1: source.name })}
                      className={`${actionStyle} hover:text-error`}
                      onClick={() => onRemove(source)}
                    >
                      <Icon className="text-lg">delete</Icon>
                    </button>
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
