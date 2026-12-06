import { useTranslation } from 'react-i18next'
import Pagination from '../../../../components/ui/Pagination.jsx'

export default function SourcePagination(props) {
  const { t } = useTranslation('sources')
  return <Pagination label={t('sourcePagination')} {...props} />
}
