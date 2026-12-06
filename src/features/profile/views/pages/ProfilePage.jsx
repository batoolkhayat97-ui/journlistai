import { useTranslation } from 'react-i18next'
import { Icon } from '../../../../components/ui/Icon.jsx'
import { useProfileController } from '../../controllers/useProfileController.js'
import AccountSecurity from '../components/AccountSecurity.jsx'
import ProfileInformation from '../components/ProfileInformation.jsx'
import ProfessionalInformation from '../components/ProfessionalInformation.jsx'

export default function ProfilePage() {
  const { t } = useTranslation('profile')
  const { isVisitor, personal, professional, savePersonal, saveProfessional } = useProfileController()

  return (
    <div className="relative mx-auto max-w-5xl pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 start-1/4 h-72 w-96 max-w-[75%] rounded-full bg-linear-to-br from-primary/10 via-mint/20 to-transparent blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 end-12 h-64 w-80 max-w-[80%] rounded-full bg-linear-to-bl from-mint/30 via-lavender/20 to-transparent blur-3xl"
      />
      <div className="relative flex flex-col gap-3 pt-8 pb-10">
        <div className="flex items-center gap-2 text-caps font-bold tracking-wider uppercase">
          <span className="text-secondary">{isVisitor ? t('visitorAccount') : t('editorialAccount')}</span>
          <span className="font-mono font-normal text-muted" aria-hidden="true">
            /
          </span>
          <span className="text-primary">{t('settings')}</span>
        </div>
        <div className="flex flex-col gap-4 wide:flex-row wide:items-end wide:justify-between">
          <div>
            <h1 className="text-[32px] leading-10 font-bold tracking-tight sm:text-[44px] sm:leading-[52px]">
              {t('profileSettings')}
            </h1>
            <p className="mt-1 text-muted">{t('manageYourPersonalAndProfessionalInformation')}</p>
          </div>
          {!isVisitor && (
            <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-mint/50 px-3 py-1.5 text-label font-semibold text-mint-ink shadow-xs">
              <span className="size-2 rounded-full bg-secondary motion-safe:animate-pulse" />
              {t('editorialDeskActive')}
            </span>
          )}
        </div>
      </div>
      <div className="relative flex flex-col gap-10">
        <ProfileInformation isVisitor={isVisitor} saved={personal} onSave={savePersonal} />
        <ProfessionalInformation isVisitor={isVisitor} saved={professional} onSave={saveProfessional} />
        <AccountSecurity />
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-surface-low/60 p-5 text-detail text-muted">
          <div className="flex items-center gap-3">
            <Icon className="text-[22px] text-secondary">verified_user</Icon>
            <span>{t('profileEditsAreKeptForThisSession')}</span>
          </div>
          <span className="font-mono text-code">{t('demoMode')}</span>
        </div>
      </div>
    </div>
  )
}
