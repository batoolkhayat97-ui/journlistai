import { useTranslation } from 'react-i18next'
import { referenceAnchor } from '../../controllers/articleDetailsRoute.js'
import { referenceAddress } from '../../editor/models/referenceModel.js'

export default function ArticleReferences({ references = [], preview = false }) {
  const { t } = useTranslation('articles')
  if (!references.length) return null

  const Heading = preview ? 'h3' : 'h2'
  return (
    <section
      aria-label={preview ? t('References') : t('References and Sources')}
      className="border-t border-surface-mid pt-5"
    >
      <Heading className={preview ? 'font-bold' : 'text-xl font-bold'}>
        {preview ? t('References') : t('References and Sources')}
      </Heading>
      <ul className="mt-3 space-y-3 text-detail wrap-anywhere">
        {references.map(({ id, number, title, url, author, locator }) => {
          const address = referenceAddress(url)?.website
          return (
            <li
              key={id}
              id={preview ? undefined : referenceAnchor(id)}
              tabIndex={preview ? undefined : -1}
              className="scroll-mt-24 rounded target:bg-mint/50"
            >
              <span>[{number}] </span>
              {address ? (
                <a href={address} target="_blank" rel="noopener noreferrer" className="text-primary underline">
                  <bdi>{title || address}</bdi>
                </a>
              ) : (
                <bdi>{title}</bdi>
              )}
              {(author || locator) && (
                <p className="text-muted" dir="auto">
                  {[author, locator].filter(Boolean).join(' · ')}
                </p>
              )}
              {!preview && url && title && (
                <p className="text-muted" dir="ltr">
                  <bdi>{url}</bdi>
                </p>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
