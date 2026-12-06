import { useTranslation } from 'react-i18next'
import { Icon } from '../../../../components/ui/Icon.jsx'

export default function ArticleStatusBadge({ status }) {
  const { t } = useTranslation('articles')
  const draft = status === 'draft'

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-label ${draft ? 'bg-lavender text-violet-ink' : 'bg-mint text-mint-ink'}`}
    >
      {draft ? (
        <span className="size-1.5 rounded-full bg-current" />
      ) : (
        <Icon className="text-sm">check_circle</Icon>
      )}
      {draft ? t('Draft') : t('Published')}
    </span>
  )
}
