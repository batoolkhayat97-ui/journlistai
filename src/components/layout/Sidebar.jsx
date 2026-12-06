import { useTranslation } from 'react-i18next'
import { matchPath, NavLink, useLocation } from 'react-router-dom'
import { useDiscoveryPrefix } from '../../routes/discoveryPaths.js'
import { Icon } from '../ui/Icon.jsx'

import { sessionNavigation, workspaceNavigation } from './navigation.js'

const itemStyle = 'flex items-center justify-between rounded-xl px-4 py-3'

function SidebarItem({ item, prefix, pathname, onNavigate }) {
  const { t } = useTranslation('common')
  const inSection = prefix && item.visitorDetailRoute && matchPath(prefix + item.visitorDetailRoute, pathname)
  const label = (
    <span className="flex items-center gap-3">
      <Icon className="text-xl">{item.icon}</Icon>
      <span>{t(item.label)}</span>
    </span>
  )

  if (item.to) {
    return (
      <NavLink
        to={item.useDiscoveryPath ? prefix + item.to : item.to}
        end={item.end}
        onClick={onNavigate}
        className={({ isActive }) =>
          `${itemStyle} ${isActive || inSection ? 'bg-primary-light font-semibold text-white shadow-action' : 'text-muted hover:bg-surface-high hover:text-ink'}`
        }
      >
        {label}
      </NavLink>
    )
  }

  return (
    <span role="link" aria-disabled="true" className={`${itemStyle} cursor-default text-muted`}>
      {label}
    </span>
  )
}

export default function Sidebar({ open, onClose }) {
  const { t } = useTranslation('common')
  const prefix = useDiscoveryPrefix()
  const { pathname } = useLocation()

  return (
    <aside
      className={`${open ? 'flex' : 'hidden'} fixed inset-y-0 start-0 z-50 w-72 flex-col justify-between overflow-y-auto bg-surface-low px-4 py-6 shadow-shell lg:flex`}
    >
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-3 px-4 py-2">
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary text-white shadow-action">
            <Icon className="text-[20px]">auto_stories</Icon>
          </span>
          <div className="flex-1">
            <span className="block text-xl leading-7 font-bold tracking-tight">Journalist AI</span>
            <span className="block text-caps font-bold tracking-widest text-secondary uppercase">
              {t('editorialAi')}
            </span>
          </div>
          <button
            type="button"
            aria-label={t('closeNavigation')}
            onClick={onClose}
            className="grid size-8 shrink-0 place-items-center rounded-lg lg:hidden"
          >
            <Icon>close</Icon>
          </button>
        </div>
        <nav aria-label={t('workspace')} className="flex flex-col gap-1">
          {workspaceNavigation.map((item) => (
            <SidebarItem key={item.label} item={item} prefix={prefix} pathname={pathname} onNavigate={onClose} />
          ))}
        </nav>
      </div>
      <div className="mt-4 font-medium">
        <SidebarItem item={sessionNavigation} />
      </div>
    </aside>
  )
}
