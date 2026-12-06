import { useTranslation } from 'react-i18next'
import { minimumPasswordLength } from '../../../../utils/passwordValidation.js'
import { getPasswordStrength } from '../../models/passwordStrength.js'

const strengthLabels = (t) => [t('notEntered'), t('weak'), t('fair'), t('good'), t('strong')]
const strengthColors = ['bg-surface-high', 'bg-error', 'bg-primary-light', 'bg-secondary', 'bg-secondary']

export function PasswordStrengthMeter({ password, id }) {
  const { t, i18n } = useTranslation('auth')
  const strength = getPasswordStrength(password)

  return (
    <div id={id} className="mt-2 space-y-1">
      <div aria-hidden="true" className="grid grid-cols-4 gap-1.5">
        {strengthColors.slice(1).map((_, index) => (
          <span
            key={index}
            className={`h-1.5 rounded-full ${index < strength ? strengthColors[strength] : strengthColors[0]}`}
          />
        ))}
      </div>
      <div className="flex flex-wrap justify-between gap-x-2 font-mono text-[10px] text-muted">
        <span>
          {minimumPasswordLength.toLocaleString(i18n.language)}
          {t('charactersLettersDigitsSymbols')}
        </span>
        <span aria-live="polite">
          {t('estimatedStrength')} {strengthLabels(t)[strength]}
        </span>
      </div>
    </div>
  )
}
