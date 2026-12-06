import { useRegistrationForm } from '../../controllers/useRegistrationForm.js'
import { validationMessage } from '../../../../utils/validationMessage.js'
import { useTranslation } from 'react-i18next'
import { Button } from '../../../../components/ui/Button.jsx'
import { FormInput } from '../../../../components/ui/FormInput.jsx'
import { Icon } from '../../../../components/ui/Icon.jsx'
import { PasswordInput } from '../../../../components/ui/PasswordInput.jsx'
import { PasswordStrengthMeter } from './PasswordStrengthMeter.jsx'

const inputClassName = 'bg-surface-low! placeholder:text-field-placeholder!'

function FieldIcon({ children }) {
  return <Icon className="text-[19px] text-muted">{children}</Icon>
}

export function RegistrationForm({ submitRequest }) {
  const { t } = useTranslation('auth')
  const {
    register,
    onSubmit,
    passwordField,
    errors,
    loading,
    submission,
    clearFeedback,
    strengthId,
    matchId,
    termsErrorId,
    showMatch,
    passwordsMatch,
    password,
  } = useRegistrationForm(submitRequest)

  return (
    <form noValidate onSubmit={onSubmit} onChange={clearFeedback} aria-busy={loading}>
      <fieldset disabled={loading} className="min-w-0 space-y-4">
        <FormInput
          {...register('fullName')}
          label={t('fullName')}
          autoComplete="name"
          placeholder={t('yourFullName')}
          prefix={<FieldIcon>person</FieldIcon>}
          inputClassName={inputClassName}
          error={validationMessage(t, errors.fullName?.message)}
          required
        />
        <FormInput
          {...register('email')}
          label={t('emailAddressLabel')}
          autoComplete="email"
          type="email"
          placeholder="you@example.com"
          prefix={<FieldIcon>alternate_email</FieldIcon>}
          inputClassName={inputClassName}
          error={validationMessage(t, errors.email?.message)}
          required
        />
        <div>
          <PasswordInput
            {...passwordField}
            label={t('password')}
            autoComplete="new-password"
            placeholder={t('createAPassword')}
            prefix={<FieldIcon>lock</FieldIcon>}
            inputClassName={inputClassName}
            aria-describedby={strengthId}
            error={validationMessage(t, errors.password?.message)}
            required
          />
          <PasswordStrengthMeter password={password} id={strengthId} />
        </div>
        <div>
          <PasswordInput
            {...register('confirmPassword')}
            label={t('confirmPassword')}
            autoComplete="new-password"
            placeholder={t('reEnterYourPassword')}
            prefix={<FieldIcon>verified_user</FieldIcon>}
            inputClassName={inputClassName}
            aria-describedby={showMatch ? matchId : undefined}
            error={validationMessage(t, errors.confirmPassword?.message)}
            required
          />
          <p
            id={matchId}
            aria-live="polite"
            className={`mt-1 flex items-center gap-1 text-label ${passwordsMatch ? 'text-secondary' : 'text-error'}`}
          >
            {showMatch && (
              <>
                <Icon className="text-sm">{passwordsMatch ? 'check' : 'close'}</Icon>
                {passwordsMatch ? t('passwordsMatch') : t('passwordsDoNotMatch')}
              </>
            )}
          </p>
        </div>
        <div className="pt-2">
          <label className="flex items-start gap-3 text-detail text-muted">
            <input
              {...register('termsAgreement')}
              type="checkbox"
              className="mt-0.5 size-4 shrink-0 accent-primary aria-invalid:outline aria-invalid:outline-error"
              aria-invalid={Boolean(errors.termsAgreement)}
              aria-describedby={errors.termsAgreement ? termsErrorId : undefined}
              required
            />
            <span>
              {t('iAgreeToThe')}{' '}
              <span aria-disabled="true" className="underline decoration-field-placeholder">
                {t('termsOfService')}
              </span>{' '}
              {t('and')}{' '}
              <span aria-disabled="true" className="underline decoration-field-placeholder">
                {t('privacyPolicy')}
              </span>
              {t('thesePagesAreUnavailableInThisDemo')}
            </span>
          </label>
          {errors.termsAgreement && (
            <p id={termsErrorId} role="alert" className="mt-1 text-detail text-error">
              {validationMessage(t, errors.termsAgreement.message)}
            </p>
          )}
        </div>
        <Button type="submit" variant="inverse" disabled={loading} className="group mt-3 w-full">
          {loading ? t('creatingAccount') : t('createAccount')}
          <Icon className="text-[19px] transition-transform group-hover:translate-x-1 rtl:rotate-180">
            arrow_forward
          </Icon>
        </Button>
      </fieldset>
      <div role="status" className="text-detail text-secondary">
        {submission === 'success' && (
          <p className="mt-3">{t('registrationSimulationCompleteNoAccountWasCreated')}</p>
        )}
      </div>
      {submission === 'error' && (
        <p role="alert" className="mt-3 text-detail text-error">
          {t('simulatedRegistrationFailedTryAnotherEmailAddress')}
        </p>
      )}
    </form>
  )
}
