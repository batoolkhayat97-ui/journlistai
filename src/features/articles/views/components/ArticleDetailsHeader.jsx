import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Avatar } from '../../../../components/ui/Avatar.jsx'
import { Button } from '../../../../components/ui/Button.jsx'
import { Icon } from '../../../../components/ui/Icon.jsx'
import { articleCategories } from '../../models/articleCategories.js'

const dateOptions = { dateStyle: 'long', timeZone: 'UTC' }

export default function ArticleDetailsHeader({ article, journalist, journalistPath }) {
  const { t, i18n } = useTranslation('articles')
  const [copyStatus, setCopyStatus] = useState('')
  const category = articleCategories[article.category]
  const author = journalist?.fullName ?? t('Unknown journalist')

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopyStatus('Article link copied.')
    } catch {
      setCopyStatus('Could not copy the article link.')
    }
  }

  return (
    <header className="space-y-5">
      <p className={`font-mono text-caps font-bold tracking-wider uppercase ${category?.color ?? 'text-primary'}`}>
        {t(category?.label ?? 'Uncategorized')}
      </p>
      <h1 className="text-3xl leading-tight font-bold tracking-tight wrap-anywhere sm:text-5xl" dir="auto">
        {article.title}
      </h1>
      {article.summary && (
        <p className="text-lg leading-relaxed text-muted wrap-anywhere sm:text-xl" dir="auto">
          {article.summary}
        </p>
      )}
      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-surface-mid py-4">
        <div className="flex min-w-0 items-center gap-3">
          <Avatar compact showInitials name={author} photo={journalist?.photo} />
          <div className="min-w-0 text-detail wrap-anywhere">
            {journalistPath ? (
              <Link to={journalistPath} className="font-semibold text-primary hover:underline">
                <bdi>{author}</bdi>
              </Link>
            ) : (
              <p className="font-semibold">{author}</p>
            )}
            {journalist?.title && (
              <p className="text-muted" dir="auto">
                {journalist.title}
              </p>
            )}
            <time className="text-muted" dateTime={article.publishedAt}>
              {new Date(article.publishedAt).toLocaleDateString(i18n.language, dateOptions)}
            </time>
          </div>
        </div>
        <Button onClick={copyLink}>
          <Icon className="text-base">link</Icon> {t('Copy Article Link')}
        </Button>
        <p role="status" className={copyStatus ? 'w-full text-detail text-muted' : 'sr-only'}>
          {copyStatus && t(copyStatus)}
        </p>
      </div>
    </header>
  )
}
