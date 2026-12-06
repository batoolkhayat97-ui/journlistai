import { useTranslation } from 'react-i18next'
import { categories } from '../../models/filterNews.js'

export default function CategoryFilter({ value, onChange }) {
  const { t } = useTranslation('news')
  return (
    <div role="group" aria-label={t('newsCategories')} className="flex flex-wrap items-center gap-1">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          aria-pressed={value === category}
          onClick={() => onChange(category)}
          className={`rounded-xl px-4 py-2 text-label transition-colors ${value === category ? 'bg-primary text-white shadow-xs' : 'text-muted hover:bg-surface-mid'}`}
        >
          {t(category)}
        </button>
      ))}
    </div>
  )
}
