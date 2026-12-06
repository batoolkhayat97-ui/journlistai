import { useJournalistForm } from '../../controllers/useJournalistForm.js'
import { validationMessage } from '../../../../utils/validationMessage.js'
import { useTranslation } from 'react-i18next'
import { Button } from '../../../../components/ui/Button.jsx'
import { FormInput } from '../../../../components/ui/FormInput.jsx'

const fieldStyle = 'bg-surface-low!'

export default function JournalistForm({ journalist, journalists, onSave, onClose }) {
  const { t } = useTranslation('admin')
  const { register, handleSubmit, errors, isSubmitting, save } = useJournalistForm({
    journalist,
    journalists,
    onSave,
    onClose,
  })

  return (
    <form noValidate onSubmit={handleSubmit(save)} className="flex flex-1 flex-col">
      <div className="grid grow content-start gap-4 p-5 sm:p-6">
        <FormInput
          label={t('fullName')}
          autoComplete="name"
          dir="auto"
          required
          {...register('fullName')}
          inputClassName={fieldStyle}
          error={validationMessage(t, errors.fullName?.message)}
        />
        <FormInput
          label={t('emailAddress')}
          type="email"
          autoComplete="email"
          dir="ltr"
          required
          {...register('email')}
          inputClassName={fieldStyle}
          error={validationMessage(t, errors.email?.message)}
        />
        <FormInput
          label={t('professionalTitle')}
          autoComplete="organization-title"
          dir="auto"
          required
          {...register('title')}
          inputClassName={fieldStyle}
          error={validationMessage(t, errors.title?.message)}
        />
        <FormInput
          label={t('organizationOptional')}
          autoComplete="organization"
          dir="auto"
          {...register('organization')}
          inputClassName={fieldStyle}
          error={validationMessage(t, errors.organization?.message)}
        />
        <FormInput
          label={t('biographyOptional')}
          multiline
          rows={3}
          dir="auto"
          {...register('bio')}
          inputClassName={fieldStyle}
          error={validationMessage(t, errors.bio?.message)}
        />
        {errors.root && (
          <p role="alert" className="text-detail text-error">
            {validationMessage(t, errors.root.message)}
          </p>
        )}
      </div>
      <footer className="flex flex-wrap justify-end gap-2 border-t border-surface-mid p-5 sm:p-6">
        <Button onClick={onClose}>{t('cancel')}</Button>
        <Button type="submit" variant="primary" disabled={isSubmitting}>
          {journalist ? t('saveChanges') : t('addJournalist')}
        </Button>
      </footer>
    </form>
  )
}
