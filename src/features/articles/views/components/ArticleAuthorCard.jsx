import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Icon } from '../../../../components/ui/Icon.jsx'

export default function ArticleAuthorCard({ journalist, journalistPath }) {
  const { t } = useTranslation('articles')
  return (
    <section aria-labelledby="about-journalist" className="rounded-xl bg-surface-low p-5 sm:p-6">
      <h2 id="about-journalist" className="text-xl font-bold">
        {t('About the Journalist')}
      </h2>
      {journalist ? (
        <>
          <p className="mt-3 font-semibold wrap-anywhere" dir="auto">
            {journalist.fullName}
          </p>
          {journalist.bio && (
            <p className="mt-1 whitespace-pre-line text-muted wrap-anywhere" dir="auto">
              {journalist.bio}
            </p>
          )}
          <Link
            to={journalistPath}
            className="mt-4 inline-flex items-center gap-2 font-semibold text-primary hover:underline"
          >
            {t('View Journalist Profile')} <Icon className="text-base rtl:rotate-180">arrow_forward</Icon>
          </Link>
        </>
      ) : (
        <p className="mt-3 text-muted">{t('The journalist profile is unavailable.')}</p>
      )}
    </section>
  )
}
