import { usePersonalDetails } from '../../controllers/usePersonalDetails.js'
import { useTranslation } from 'react-i18next'
import { FormInput } from '../../../../components/ui/FormInput.jsx'
import SectionCard from '../../../../components/ui/SectionCard.jsx'
import { Icon } from '../../../../components/ui/Icon.jsx'
import { FormActions } from './FormActions.jsx'
import { formGrid, fullWidth } from './formLayout.js'
import ProfilePhoto from './ProfilePhoto.jsx'
import {} from '../../models/profileSchemas.js'
import { bioLimit } from '../../../../utils/identityValidation.js'

export default function ProfileInformation({ saved, onSave, isVisitor }) {
  const { t, i18n } = useTranslation('profile')
  const {
    field,
    message,
    fullName,
    bio,
    photo,
    photoButton,
    photoReset,
    photoError,
    setPhotoError,
    reading,
    setReading,
    cancelChanges,
    updatePhoto,
    submit,
  } = usePersonalDetails({ saved, onSave })

  return (
    <SectionCard
      title={t('profileInformation')}
      icon="badge"
      description={
        isVisitor ? t('updateYourProfilePhotoAndPersonalDetails') : t('updateYourPublicJournalistProfilePhotoAnd')
      }
    >
      <ProfilePhoto
        key={photoReset}
        name={fullName}
        photo={photo}
        buttonRef={photoButton}
        error={photoError}
        onError={setPhotoError}
        onChange={updatePhoto}
        onReadingChange={setReading}
      />
      <form className={formGrid} onSubmit={submit} noValidate>
        <FormInput label={t('fullName')} autoComplete="name" required {...field('fullName')} />
        <FormInput
          label={t('username')}
          autoComplete="username"
          required
          prefix={<span className="font-mono text-code font-bold text-primary">@</span>}
          inputClassName="ps-9"
          {...field('username')}
        />
        <FormInput
          label={t('emailAddress')}
          type="email"
          autoComplete="email"
          required
          className={fullWidth}
          inputClassName="ps-11"
          prefix={<Icon className="text-[20px] text-muted">mail</Icon>}
          {...field('email')}
        />
        <FormInput
          label={t('shortBio')}
          labelAside={
            <span className="font-mono text-code text-muted">
              {(bio?.trim().length ?? 0).toLocaleString(i18n.language)} / {bioLimit.toLocaleString(i18n.language)}{' '}
              {t('chars')}
            </span>
          }
          className={fullWidth}
          inputClassName="resize-y p-4"
          multiline
          rows={3}
          {...field('bio')}
        />
        <FormActions onCancel={cancelChanges} message={reading ? t('readingPhoto') : message} disabled={reading} />
      </form>
    </SectionCard>
  )
}
