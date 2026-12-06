import { useTranslation } from 'react-i18next'
import LanguageSwitcher from '../ui/LanguageSwitcher.jsx'
import { Avatar } from '../ui/Avatar.jsx'
import { Icon } from '../ui/Icon.jsx'

export default function Header({ personal, title, menuButton, menuOpen, onMenuOpen, showWorkspaceTools = true }) {
  const { t } = useTranslation('common')
  return (
    <header className="fixed start-0 end-0 top-0 z-40 h-16 bg-surface/85 shadow-shell backdrop-blur-xl lg:start-72">
      <div className="flex h-full items-center justify-between gap-3 px-4 sm:gap-6 sm:px-8">
        <button
          ref={menuButton}
          type="button"
          aria-label={t('openNavigation')}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={onMenuOpen}
          className="grid size-9 shrink-0 place-items-center rounded-lg lg:hidden"
        >
          <Icon className="text-[24px]">menu</Icon>
        </button>
        {showWorkspaceTools && (
          <div className="relative flex min-w-0 max-w-lg flex-1 items-center">
            <Icon className="pointer-events-none absolute start-3.5 text-[20px] text-muted">search</Icon>
            <input
              type="search"
              disabled
              aria-label={t('searchUnavailableInDemo')}
              placeholder={t('searchUnavailableInDemo')}
              className="w-full min-w-0 rounded-xl bg-panel py-2 pe-3 ps-10 text-detail shadow-shell placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
        )}
        <div className={`ms-auto flex items-center gap-2 sm:gap-4 ${showWorkspaceTools ? 'shrink-0' : 'min-w-0'}`}>
          <LanguageSwitcher />
          {showWorkspaceTools && (
            <span
              className="relative hidden size-10 place-items-center rounded-full bg-panel text-muted sm:grid"
              aria-label={t('notifications')}
              role="img"
            >
              <Icon className="text-[20px]">notifications</Icon>
              <span className="absolute top-2.5 end-2.5 size-2 rounded-full bg-primary" />
            </span>
          )}
          <div className="flex min-w-0 items-center gap-3 sm:ps-2">
            <Avatar compact name={personal.fullName} photo={personal.photo} />
            <div className={`min-w-0 flex-col ${showWorkspaceTools ? 'hidden xl:flex' : 'flex'}`}>
              <span dir="auto" className="truncate text-label font-bold">
                {personal.fullName}
              </span>
              <span dir="auto" className="truncate font-mono text-code text-muted">
                {title}
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
