import { useTranslation } from 'react-i18next'
import { Button } from '../../../../../components/ui/Button.jsx'
import { Icon } from '../../../../../components/ui/Icon.jsx'
import { referenceAddress } from '../../models/referenceModel.js'
import { isBannedDomain } from '../../../../sources/models/sourceSelectors.js'

export default function CitationPanel({ references, sources, onAdd, onEdit, onRemove, onInsert }) {
  const { t, i18n } = useTranslation('articles')
  return (
    <section aria-labelledby="references-title" className="space-y-2 rounded-xl bg-panel p-3 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="references-title" className="flex items-center gap-2 text-detail font-bold">
          <Icon className="text-primary">format_quote</Icon> {t('References')} (
          {references.length.toLocaleString(i18n.language)})
        </h2>
        <Button className="bg-mint! px-2! py-1! text-mint-ink!" onClick={onAdd}>
          {t('Add Reference')}
        </Button>
      </div>
      {!references.length && (
        <p className="text-detail text-muted">{t('Add a reference to cite it in the article.')}</p>
      )}
      <ul className="grid gap-2 wide:grid-cols-2">
        {references.map((reference) => {
          const address = referenceAddress(reference.url)
          const banned = address && isBannedDomain(sources, address.domain)
          return (
            <li key={reference.id} className="space-y-1 rounded-lg bg-surface-low p-2 text-detail wrap-anywhere">
              <p className="font-semibold">
                [{reference.number}] <bdi>{reference.title}</bdi>
              </p>
              {(reference.author || reference.locator) && (
                <p dir="auto">{[reference.author, reference.locator].filter(Boolean).join(' · ')}</p>
              )}
              {address && (
                <a
                  className="text-primary hover:underline"
                  href={address.website}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t('Open source')} <span className="sr-only">{reference.title}</span>
                </a>
              )}
              {banned && <p className="text-error">{t('Domain is banned for new citations.')}</p>}
              <div className="flex flex-wrap gap-1">
                <Button className="px-2! py-1!" disabled={!address || banned} onClick={() => onInsert(reference)}>
                  {t('Cite')}
                </Button>
                <Button className="px-2! py-1!" onClick={() => onEdit(reference)}>
                  {t('Edit')}
                </Button>
                <Button className="px-2! py-1!" onClick={() => onRemove(reference)}>
                  {t('Remove')}
                </Button>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
