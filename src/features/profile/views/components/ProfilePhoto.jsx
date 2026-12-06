import { useProfilePhoto } from '../../controllers/useProfilePhoto.js'
import { validationMessage } from '../../../../utils/validationMessage.js'
import { useTranslation } from 'react-i18next'
import { Avatar } from '../../../../components/ui/Avatar.jsx'
import { Button } from '../../../../components/ui/Button.jsx'
import { Icon } from '../../../../components/ui/Icon.jsx'
import { photoTypes } from '../../models/profileSchemas.js'

export default function ProfilePhoto({ name, photo, buttonRef, error, onError, onChange, onReadingChange }) {
  const { t } = useTranslation('profile')
  const { id, picker, selectPhoto, removePhoto } = useProfilePhoto({ onError, onChange, onReadingChange })

  return (
    <div className="flex flex-col gap-6 rounded-xl bg-surface-low/70 p-4 sm:flex-row sm:items-center sm:p-6">
      <Avatar name={name} photo={photo} />
      <div className="flex min-w-0 flex-col gap-2">
        <input ref={picker} type="file" accept={photoTypes.join(',')} onChange={selectPhoto} hidden />
        <div className="flex flex-wrap items-center gap-3">
          <Button
            ref={buttonRef}
            variant="photo"
            className="aria-invalid:ring-1 aria-invalid:ring-error"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-formats ${id}-error` : `${id}-formats`}
            onClick={() => picker.current.click()}
          >
            <Icon className="text-[16px]">cloud_upload</Icon>
            {t('changePhoto')}
          </Button>
          <Button variant="danger" onClick={removePhoto}>
            {t('remove')}
          </Button>
        </div>
        <p id={`${id}-formats`} className="font-mono text-code text-muted">
          {t('jpgPngOrWebpMax5Mb')}
        </p>
        {error && (
          <p id={`${id}-error`} role="alert" className="text-detail text-error">
            {validationMessage(t, error)}
          </p>
        )}
      </div>
    </div>
  )
}
