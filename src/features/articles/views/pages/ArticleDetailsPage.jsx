import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '../../../../components/ui/Icon.jsx'
import ArticleAuthorCard from '../components/ArticleAuthorCard.jsx'
import ArticleContentRenderer from '../components/ArticleContentRenderer.jsx'
import ArticleDetailsHeader from '../components/ArticleDetailsHeader.jsx'
import ArticleReferences from '../components/ArticleReferences.jsx'
import { articleBackPath } from '../../controllers/articleDetailsRoute.js'
import { useArticleDetails } from '../../controllers/useArticleDetails.js'

function ArticleCover({ src, alt }) {
  const [failed, setFailed] = useState(false)
  return failed ? null : (
    <img
      src={src}
      alt={alt ?? ''}
      onError={() => setFailed(true)}
      className="max-h-112 w-full rounded-xl object-cover"
    />
  )
}

export default function ArticleDetailsPage() {
  const { t } = useTranslation('articles')
  const { state, prefix, article, journalist, journalistTo } = useArticleDetails()

  return (
    <div className="mx-auto max-w-3xl py-6 sm:py-10">
      <Link
        to={articleBackPath(state?.articleOrigin, prefix)}
        className="mb-5 inline-flex items-center gap-2 text-detail font-semibold text-primary hover:underline"
      >
        <Icon className="text-base rtl:rotate-180">arrow_back</Icon> {t('Back')}
      </Link>
      {article ? (
        <article className="space-y-7 rounded-2xl bg-panel p-5 shadow-shell sm:space-y-9 sm:p-10">
          <ArticleDetailsHeader
            key={article.id}
            article={article}
            journalist={journalist}
            journalistPath={journalistTo}
          />
          {article.image && <ArticleCover key={article.image} src={article.image} alt={article.imageAlt} />}
          <ArticleContentRenderer
            body={article.body}
            references={article.references}
            linkCitations
            fallback={<p className="text-muted">{t('Full article content is unavailable.')}</p>}
          />
          <ArticleReferences references={article.references} />
          <ArticleAuthorCard journalist={journalist} journalistPath={journalistTo} />
        </article>
      ) : (
        <section className="rounded-2xl bg-panel p-6 shadow-shell sm:p-10">
          <h1 className="text-2xl font-bold">{t('Article unavailable')}</h1>
          <p className="mt-2 text-muted">{t('This article could not be found among published articles.')}</p>
        </section>
      )}
    </div>
  )
}
