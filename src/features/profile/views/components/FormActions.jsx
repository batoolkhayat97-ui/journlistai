import { useTranslation } from 'react-i18next'
import { fullWidth } from './formLayout.js'
import { Button } from '../../../../components/ui/Button.jsx'
import { Icon } from '../../../../components/ui/Icon.jsx'

export function FormActions({ onCancel, message, disabled, submitLabel, icon = 'check_circle' }) {
  const { t } = useTranslation('profile')
  return (
    <div className={`flex flex-wrap items-center justify-end gap-3 pt-4 ${fullWidth}`}>
      <p role="status" className="me-auto text-detail text-secondary empty:hidden">
        {message}
      </p>
      <Button onClick={onCancel}>{t('cancel')}</Button>
      <Button variant="primary" type="submit" disabled={disabled}>
        <Icon className="text-[18px]">{icon}</Icon>
        {submitLabel ?? t('saveChanges')}
      </Button>
    </div>
  )
}
