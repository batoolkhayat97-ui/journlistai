import { usePasswordChange } from '../../controllers/usePasswordChange.js'
import { useTranslation } from 'react-i18next'
import { PasswordInput } from '../../../../components/ui/PasswordInput.jsx'
import SectionCard from '../../../../components/ui/SectionCard.jsx'
import { FormActions } from './FormActions.jsx'
import { formGrid, fullWidth } from './formLayout.js'

export default function AccountSecurity() {
  const { t } = useTranslation('profile')
  const { resetKey, message, field, clearPasswords, submit } = usePasswordChange()

  return (
    <SectionCard
      title={t('accountSecurity')}
      description={t('tryThePasswordChangeFormUsingSample')}
      icon="lock_reset"
      tone="neutral"
    >
      <form key={resetKey} className={formGrid} onSubmit={submit} noValidate>
        <PasswordInput
          label={t('currentPassword')}
          autoComplete="current-password"
          placeholder={t('enterCurrentPassword')}
          className={fullWidth}
          {...field('current')}
        />
        <PasswordInput
          label={t('newPassword')}
          autoComplete="new-password"
          placeholder={t('enterNewPassword')}
          hint={t('mustBeAtLeast8Characters')}
          {...field('next')}
        />
        <PasswordInput
          label={t('confirmNewPassword')}
          autoComplete="new-password"
          placeholder={t('reEnterNewPassword')}
          {...field('confirmation')}
        />
        <FormActions
          submitLabel={t('changePassword')}
          icon="key"
          onCancel={() => clearPasswords('passwordFieldsCleared')}
          message={message && t(message)}
        />
      </form>
    </SectionCard>
  )
}
