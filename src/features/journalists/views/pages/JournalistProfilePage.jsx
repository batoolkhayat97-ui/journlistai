import { useJournalistProfile } from '../../controllers/useJournalistProfile.js'
import { getInitials } from '../../../../utils/getInitials.js'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Icon } from '../../../../components/ui/Icon.jsx'
import JournalistProfileHeader from '../components/JournalistProfileHeader.jsx'
import PublishedArticles from '../components/PublishedArticles.jsx'

export default function JournalistProfilePage() {
  const { t } = useTranslation('journalists')
  const { journalist, publishedArticles, backTo, backLabel } = useJournalistProfile()

  return (
    <div className="pb-20">
      <div className="flex flex-wrap items-center gap-2 py-6 text-detail text-muted">
        <Link to={backTo} className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline">
          <Icon className="text-lg rtl:rotate-180">arrow_back</Icon> {t(backLabel)}
        </Link>
        <span aria-hidden="true" className="text-muted/60">
          /
        </span>
        <h1 className="font-semibold text-ink">{t('journalistProfile')}</h1>
      </div>
      {journalist ? (
        <JournalistProfile key={journalist.id} journalist={journalist} publishedArticles={publishedArticles} />
      ) : (
        <section className="rounded-2xl bg-panel p-8 text-center shadow-card">
          <h2 className="text-xl font-bold">{t('journalistNotFound')}</h2>
        </section>
      )}
    </div>
  )
}

function JournalistProfile({ journalist, publishedArticles }) {
  const { fullName, title } = journalist
  const initials = getInitials(fullName)

  return (
    <>
      <JournalistProfileHeader
        journalist={journalist}
        initials={initials}
        articleCount={publishedArticles.length}
      />
      <PublishedArticles articles={publishedArticles} author={fullName} initials={initials} title={title} />
    </>
  )
}
