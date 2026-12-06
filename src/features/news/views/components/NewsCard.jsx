import { Icon } from '../../../../components/ui/Icon.jsx'
import { NewsActions, NewsCategory, NewsImage, NewsMetadata } from './NewsCardParts.jsx'

export default function NewsCard({ article, onDetails, onFactCheck }) {
  const editorial = article.variant === 'editorial'

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-3xl shadow-xs transition-shadow hover:shadow-lg ${editorial ? 'bg-surface-low' : 'bg-panel'}`}
    >
      {!editorial && <NewsImage article={article} />}
      <div className="flex flex-1 flex-col p-6">
        {editorial && (
          <div className="mb-4 flex items-center justify-between gap-2">
            <NewsCategory article={article} />
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-panel text-muted">
              <Icon className="text-lg">gavel</Icon>
            </span>
          </div>
        )}
        <NewsMetadata article={article} />
        <h2 className="mb-2 text-xl leading-snug font-semibold tracking-tight transition-colors group-hover:text-primary">
          {article.headline}
        </h2>
        <p className={`mb-2 text-detail text-muted ${editorial ? 'line-clamp-4' : 'line-clamp-3'}`}>
          {article.summary}
        </p>
        <div className="mt-auto pt-6">
          <NewsActions article={article} onDetails={onDetails} onFactCheck={onFactCheck} />
        </div>
      </div>
    </article>
  )
}
