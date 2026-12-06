import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '../../../../components/ui/Icon.jsx'

import ArticleDetailsLink from './ArticleDetailsLink.jsx'
import { articleCategories } from '../../models/articleCategories.js'

const dateFormat = {
  month: 'short',
  day: '2-digit',
  year: 'numeric',
  timeZone: 'UTC',
}

export default function PublishedArticleCard({ article, author, initials, title, authorTo, featured = false }) {
  const { t, i18n } = useTranslation('journalists')
  const [imageFailed, setImageFailed] = useState(false)
  const category = articleCategories[article.category]

  return (
    <article
      className={`group flex min-w-0 flex-col overflow-hidden rounded-2xl bg-panel shadow-shell transition-shadow hover:shadow-card ${featured ? 'lg:grid lg:grid-cols-[1.1fr_1fr]' : ''}`}
    >
      <div
        className={`relative overflow-hidden bg-linear-to-br from-lavender/60 via-surface-mid to-secondary/25 ${featured ? 'h-56 lg:h-full lg:min-h-72' : 'h-52'}`}
      >
        {article.image && !imageFailed ? (
          <img
            src={article.image}
            alt={article.imageAlt}
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="size-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
          />
        ) : (
          <div className="grid size-full place-content-center justify-items-center gap-2 text-secondary">
            <Icon className={article.artwork === 'bolt' ? 'text-4xl text-primary' : 'text-4xl'}>
              {article.artwork ?? 'article'}
            </Icon>
            {article.artworkLabel && (
              <span className="font-mono text-code text-muted">
                {t('dISPATCH')} {article.artworkLabel}
              </span>
            )}
          </div>
        )}
        <span
          className={`absolute start-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-panel/90 px-2.5 py-1 text-caps font-bold tracking-wider uppercase backdrop-blur-md ${category?.color ?? 'text-muted'}`}
        >
          <span className="size-1.5 rounded-full bg-current" />
          {category ? t(category.label, { ns: 'articles' }) : t('dashboard:uncategorized')}
        </span>
        <time
          dateTime={article.publishedAt}
          className="absolute end-3 bottom-3 rounded bg-inverse-surface/80 px-2 py-0.5 font-mono text-code text-surface"
        >
          {new Intl.DateTimeFormat(i18n.language, dateFormat).format(new Date(article.publishedAt))}
        </time>
      </div>
      <div className={`flex flex-1 flex-col gap-2.5 p-6 ${featured ? 'lg:p-8' : ''}`}>
        {featured && (
          <p className="font-mono text-caps font-semibold text-primary uppercase">{t('featuredArticle')}</p>
        )}
        {featured ? (
          <h2 className="text-2xl leading-tight font-bold tracking-tight group-hover:text-primary sm:text-[28px]">
            {article.title}
          </h2>
        ) : (
          <h3 className="line-clamp-2 text-xl leading-7 font-bold tracking-tight group-hover:text-primary">
            {article.title}
          </h3>
        )}
        <p className="line-clamp-3 leading-relaxed text-muted">{article.summary}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-5">
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <span
              aria-hidden="true"
              className="grid size-7 shrink-0 place-items-center rounded-full bg-surface-high text-caps font-bold text-primary"
            >
              {initials}
            </span>
            <div className="min-w-0">
              {authorTo ? (
                <Link
                  to={authorTo}
                  className="block text-detail leading-tight font-semibold text-primary hover:underline [overflow-wrap:anywhere]"
                >
                  {author}
                </Link>
              ) : (
                <p className="text-detail leading-tight font-semibold [overflow-wrap:anywhere]">{author}</p>
              )}
              <p className="font-mono text-code leading-tight text-muted [overflow-wrap:anywhere]">{title}</p>
            </div>
          </div>
          <ArticleDetailsLink
            articleId={article.id}
            aria-label={t('journalists:viewTitle', { title: article.title })}
            className="inline-flex items-center gap-1 rounded-lg bg-surface-mid px-3 py-1.5 text-start text-detail font-semibold transition-colors hover:bg-primary hover:text-white"
          >
            <span className="max-w-12">{t('viewArticle')}</span>
            <Icon className="text-base rtl:rotate-180">arrow_forward</Icon>
          </ArticleDetailsLink>
        </div>
      </div>
    </article>
  )
}
