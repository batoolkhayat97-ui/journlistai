import { useTranslation } from 'react-i18next'
import { Icon } from '../../../../components/ui/Icon.jsx'
import { NewsActions, NewsImage, NewsMetadata } from './NewsCardParts.jsx'

export default function FeaturedNewsCard({ article, onDetails, onFactCheck }) {
  const { t } = useTranslation('news')
  return (
    <article className="group grid overflow-hidden rounded-3xl bg-panel shadow-md transition-shadow hover:shadow-lg wide:grid-cols-[7fr_5fr]">
      <NewsImage article={article} featured />
      <div className="flex flex-col justify-between p-6 2xl:p-10">
        <div>
          <NewsMetadata article={article} />
          <h2 className="mb-4 text-2xl leading-tight font-bold tracking-tight transition-colors group-hover:text-primary 2xl:text-[28px]">
            {article.headline}
          </h2>
          <p className="mb-6 text-muted">{article.summary}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <p className="flex items-center gap-2 font-mono text-code text-muted">
            <Icon className="text-base text-secondary">hub</Icon>{' '}
            {t('crossReferences', { value: article.crossReferences })}
          </p>
          <NewsActions article={article} featured onDetails={onDetails} onFactCheck={onFactCheck} />
        </div>
      </div>
    </article>
  )
}
