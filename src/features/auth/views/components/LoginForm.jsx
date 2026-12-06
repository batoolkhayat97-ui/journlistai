import { useLoginForm } from '../../controllers/useLoginForm.js'
import { validationMessage } from '../../../../utils/validationMessage.js'
import { useTranslation } from 'react-i18next'
import { Button } from '../../../../components/ui/Button.jsx'
import { FormInput } from '../../../../components/ui/FormInput.jsx'
import { Icon } from '../../../../components/ui/Icon.jsx'
import { PasswordInput } from '../../../../components/ui/PasswordInput.jsx'

function FieldIcon({ children }) {
  return <Icon className="text-xl text-muted">{children}</Icon>
}

export function LoginForm({ submitRequest }) {
  const { t } = useTranslation('auth')
  const { register, onSubmit, errors, loading, submission, clearFeedback } = useLoginForm(submitRequest)

  return (
    <form noValidate aria-busy={loading} onSubmit={onSubmit} onChange={clearFeedback}>
      <fieldset disabled={loading} className="grid min-w-0 gap-5">
        <FormInput
          {...register('email')}
          label={t('emailAddress')}
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          prefix={<FieldIcon>alternate_email</FieldIcon>}
          error={validationMessage(t, errors.email?.message)}
          required
        />
        <PasswordInput
          {...register('password')}
          label={t('password')}
          autoComplete="current-password"
          prefix={<FieldIcon>lock_open</FieldIcon>}
          error={validationMessage(t, errors.password?.message)}
          required
        />
        <Button type="submit" variant="inverse" disabled={loading} className="w-full">
          {loading ? t('simulatingLogin') : t('logIn')}
          {loading ? (
            <span
              aria-hidden="true"
              className="size-4 rounded-full border-2 border-white/30 border-t-white motion-safe:animate-spin"
            />
          ) : (
            <Icon className="text-lg rtl:-scale-x-100">arrow_forward</Icon>
          )}
        </Button>
      </fieldset>
      <div role="status" className="text-detail text-secondary">
        {submission === 'success' && <p className="mt-4">{t('loginWasSimulatedSuccessfully')}</p>}
      </div>
      <div role="alert" className="text-detail text-error">
        {submission === 'error' && <p className="mt-4">{t('simulatedLoginFailedTryAnotherEmailAddress')}</p>}
      </div>
    </form>
  )
}
