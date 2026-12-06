import { useTranslation } from 'react-i18next'
import Dialog from '../../../../components/ui/Dialog.jsx'
import { Button } from '../../../../components/ui/Button.jsx'
import { Icon } from '../../../../components/ui/Icon.jsx'

export default function DeleteJournalistDialog({ journalist, onClose, onConfirm }) {
  const { t } = useTranslation('admin')
  return (
    <Dialog titleId="delete-journalist-title" onClose={onClose}>
      <div className="p-6 text-center">
        <span className="mx-auto mb-4 grid size-12 place-items-center rounded-xl bg-error/10 text-error">
          <Icon className="text-2xl">delete</Icon>
        </span>
        <h2 id="delete-journalist-title" className="text-xl font-bold">
          {t('deleteJournalist')}
        </h2>
        <p className="mt-2 text-detail text-muted">
          {t('remove')}{' '}
          <strong>
            <bdi>{journalist.fullName}</bdi>
          </strong>{' '}
          {t('fromTheMockJournalistDirectory')}
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <Button autoFocus onClick={onClose}>
            {t('cancel')}
          </Button>
          <Button variant="danger" className="bg-error/10 px-4" onClick={onConfirm}>
            {t('deleteJournalist')}
          </Button>
        </div>
      </div>
    </Dialog>
  )
}
