import { useTranslation } from 'react-i18next'
import Dialog from '../../../../components/ui/Dialog.jsx'
import { Icon } from '../../../../components/ui/Icon.jsx'
import JournalistForm from './JournalistForm.jsx'

export default function JournalistFormDrawer({ journalist, journalists, onClose, onSave }) {
  const { t } = useTranslation('admin')
  return (
    <Dialog drawer titleId="journalist-form-title" onClose={onClose}>
      <div className="flex min-h-full flex-col">
        <header className="flex items-start justify-between gap-3 bg-surface-low p-5 sm:p-6">
          <div>
            <h2 id="journalist-form-title" className="text-2xl font-bold">
              {journalist ? t('editJournalist') : t('addJournalist')}
            </h2>
            <p className="mt-1 text-detail text-muted">
              {journalist ? t('updateThisJournalistSDirectoryDetails') : t('thisFormAddsAMockDirectoryRecord')}
            </p>
          </div>
          <button
            type="button"
            aria-label={t('closeJournalistForm')}
            onClick={onClose}
            className="grid size-9 shrink-0 place-items-center rounded-lg hover:bg-surface-mid"
          >
            <Icon className="text-xl">close</Icon>
          </button>
        </header>
        <JournalistForm journalist={journalist} journalists={journalists} onClose={onClose} onSave={onSave} />
      </div>
    </Dialog>
  )
}
