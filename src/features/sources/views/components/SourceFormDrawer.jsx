import { useSourceForm } from '../../controllers/useSourceForm.js'
import { validationMessage } from '../../../../utils/validationMessage.js'
import { useTranslation } from 'react-i18next'
import { Button } from '../../../../components/ui/Button.jsx'
import { FormInput } from '../../../../components/ui/FormInput.jsx'
import { Icon } from '../../../../components/ui/Icon.jsx'
import Dialog from '../../../../components/ui/Dialog.jsx'
import { categoryLabels, policyLabels } from '../../models/sourceOptions.js'

export default function SourceFormDrawer({ source, policy, records, onClose, onSave }) {
  const { t } = useTranslation('sources')
  const { register, handleSubmit, errors, save } = useSourceForm({ source, policy, records, onSave })

  return (
    <Dialog drawer titleId="source-form-title" onClose={onClose}>
      <form noValidate onSubmit={handleSubmit(save)} className="flex min-h-full flex-col">
        <header className="flex items-start justify-between gap-3 bg-surface-low p-5 sm:p-6">
          <div>
            <p className="font-mono text-code text-primary uppercase">{t('editorialGovernance')}</p>
            <h2 id="source-form-title" className="text-2xl font-semibold">
              {source ? t('editSource') : t('addNewSource')}
            </h2>
            <p className="mt-1 text-detail text-muted">{t('setTheSourceSClassificationAndEditorial')}</p>
          </div>
          <button
            type="button"
            aria-label={t('closeSourceForm')}
            className="grid size-9 shrink-0 place-items-center rounded-lg hover:bg-surface-mid"
            onClick={(event) => event.currentTarget.closest('dialog').close()}
          >
            <Icon className="text-xl">close</Icon>
          </button>
        </header>
        <div className="flex flex-1 flex-col gap-5 p-5 sm:p-6">
          <fieldset aria-describedby={errors.policy ? 'source-policy-error' : undefined}>
            <legend className="mb-2 text-label font-semibold">{t('policyType')}</legend>
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(policyLabels).map(([value, label]) => (
                <label
                  key={value}
                  className="grid cursor-pointer gap-1 rounded-xl border border-surface-mid bg-surface-low p-3 has-checked:border-primary has-checked:bg-lavender/30"
                >
                  <span className="flex items-center gap-2 text-detail font-semibold">
                    <input
                      type="radio"
                      value={value}
                      {...register('policy')}
                      aria-invalid={Boolean(errors.policy)}
                      className="accent-primary"
                    />
                    {t(label)}
                  </span>
                  <span className="text-label text-muted">
                    {value === 'trusted' ? t('preferredSource') : t('restrictedSource')}
                  </span>
                </label>
              ))}
            </div>
            {errors.policy && (
              <p id="source-policy-error" role="alert" className="mt-1 text-detail text-error">
                {validationMessage(t, errors.policy.message)}
              </p>
            )}
          </fieldset>
          <FormInput
            label={t('sourceName')}
            placeholder={t('sourceExample')}
            dir="auto"
            required
            {...register('name')}
            error={validationMessage(t, errors.name?.message)}
            inputClassName="bg-surface-low!"
          />
          <FormInput
            label={t('websiteDomain')}
            placeholder="https://ft.com"
            dir="ltr"
            required
            {...register('website')}
            error={validationMessage(t, errors.website?.message)}
            inputClassName="bg-surface-low! font-mono"
          />
          <label className="grid gap-2 text-label font-semibold">
            {t('category')}
            <select
              {...register('category')}
              aria-invalid={Boolean(errors.category)}
              aria-describedby={errors.category ? 'source-category-error' : undefined}
              className="w-full rounded-xl bg-surface-low px-4 py-3 text-body font-normal"
            >
              {Object.entries(categoryLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {t(label)}
                </option>
              ))}
            </select>
            {errors.category && (
              <span id="source-category-error" role="alert" className="text-detail text-error">
                {validationMessage(t, errors.category.message)}
              </span>
            )}
          </label>
          <FormInput
            label={t('editorialNotesOptional')}
            multiline
            rows={4}
            dir="auto"
            {...register('notes')}
            inputClassName="bg-surface-low!"
            hint={t('upTo500Characters')}
            error={validationMessage(t, errors.notes?.message)}
          />
        </div>
        <footer className="flex flex-wrap justify-end gap-2 border-t border-surface-mid p-5 sm:p-6">
          <Button onClick={(event) => event.currentTarget.closest('dialog').close()}>{t('cancel')}</Button>
          <Button type="submit" variant="primary">
            {source ? t('saveChanges') : t('addSource')}
          </Button>
        </footer>
      </form>
    </Dialog>
  )
}
