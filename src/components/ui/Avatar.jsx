import { useTranslation } from 'react-i18next'
import { getInitials } from '../../utils/getInitials.js'
import { Icon } from './Icon.jsx'

export function Avatar({ name, photo, compact = false, showInitials = false, showPhotoBadge = true }) {
  const { t } = useTranslation('common')
  const initials = getInitials(name)

  if (compact) {
    return (
      <span className="grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-primary text-white">
        {photo ? (
          <img src={photo} alt="" className="size-full object-cover" />
        ) : showInitials ? (
          <span aria-hidden="true">{initials}</span>
        ) : (
          <Icon className="text-[18px]">person</Icon>
        )}
      </span>
    )
  }

  return (
    <div className="relative w-fit shrink-0">
      <div className="size-20 rounded-full bg-linear-to-tr from-primary to-primary-light p-0.5 shadow-md">
        <div className="grid size-full place-items-center overflow-hidden rounded-full bg-panel text-xl font-bold tracking-tight text-primary">
          {photo ? (
            <img src={photo} alt={t('profilePhoto')} className="size-full object-cover" />
          ) : (
            <span aria-hidden="true">{initials}</span>
          )}
        </div>
      </div>
      {photo && showPhotoBadge && (
        <span className="absolute -end-1 -bottom-1 grid size-6 place-items-center rounded-full bg-secondary text-white shadow-sm">
          <Icon className="text-[14px]">check</Icon>
        </span>
      )}
    </div>
  )
}
