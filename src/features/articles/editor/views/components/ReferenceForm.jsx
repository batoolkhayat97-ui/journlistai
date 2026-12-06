import { useTranslation } from 'react-i18next'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Button } from '../../../../../components/ui/Button.jsx'
import Dialog from '../../../../../components/ui/Dialog.jsx'
import { FormInput } from '../../../../../components/ui/FormInput.jsx'
import { eligibleTrustedSources, referenceSchema } from '../../models/referenceModel.js'

export default function ReferenceForm({ sources, reference, source, onSave, onClose }) {
  const { t } = useTranslation('articles')
  const trusted = eligibleTrustedSources(sources)
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(referenceSchema(sources)),
    defaultValues: {
      title: reference?.title ?? source?.name ?? '',
      url: reference?.url ?? source?.website ?? '',
      author: reference?.author ?? '',
      locator: reference?.locator ?? '',
    },
  })

  function selectSource(event) {
    const selected = trusted.find(({ id }) => id === event.target.value)
    if (!selected) return
    setValue('title', selected.name, { shouldValidate: true })
    setValue('url', selected.website, { shouldValidate: true })
  }

  return (
    <Dialog titleId="reference-form-title" onClose={onClose}>
      <form className="space-y-3 p-5" noValidate onSubmit={handleSubmit(onSave)}>
        <h2 id="reference-form-title" className="text-lg font-bold">
          {reference ? t('Edit reference') : t('Add reference')}
        </h2>
        <label className="grid gap-1 text-label font-semibold">
          {t('Trusted source')}
          <select
            className="rounded-lg bg-surface-low p-2"
            defaultValue={source?.id ?? ''}
            onChange={selectSource}
          >
            <option value="">{t('Enter reference manually')}</option>
            {trusted.map(({ id, name }) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <FormInput
          label={t('Reference title')}
          required
          dir="auto"
          error={errors.title && t(errors.title.message)}
          {...register('title')}
        />
        <FormInput
          label={t('Reference URL')}
          type="url"
          required
          dir="ltr"
          error={errors.url && t(errors.url.message)}
          {...register('url')}
        />
        <FormInput label={t('Author (optional)')} dir="auto" {...register('author')} />
        <FormInput
          label={t('Locator (optional)')}
          dir="auto"
          placeholder={t('Page, section or timestamp')}
          {...register('locator')}
        />
        <div className="flex flex-wrap justify-end gap-2">
          <Button onClick={onClose}>{t('Cancel')}</Button>
          <Button type="submit" variant="primary">
            {t('Save Reference')}
          </Button>
        </div>
      </form>
    </Dialog>
  )
}
