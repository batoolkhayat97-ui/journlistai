import { useTranslation } from 'react-i18next'
import LanguageSwitcher from '../ui/LanguageSwitcher.jsx'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Icon } from '../ui/Icon.jsx'
import { PublicLoginLink } from './PublicLoginLink.jsx'

const publicNavigation = [
  ['home', '/'],
  ['features', '/#features'],
  ['howItWorks', '/#how-it-works'],
  ['aboutUs', '/#about-us'],
]

export function PublicHeader({ loginTo, ref }) {
  const { t } = useTranslation('common')
  const { pathname, hash } = useLocation()

  return (
    <header ref={ref} className="sticky top-0 z-30 bg-surface/85 shadow-shell backdrop-blur-xl">
      <div className="mx-auto flex min-h-20 max-w-7xl flex-wrap items-center justify-between gap-2 px-3 py-3 sm:gap-3 sm:px-5 md:px-12">
        <Link
          to="/"
          className="flex items-center gap-2 text-base font-semibold tracking-tight sm:gap-3 sm:text-xl"
        >
          <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-surface-low text-primary shadow-xs sm:size-10">
            <Icon className="text-[22px]">edit_note</Icon>
          </span>
          <span>
            Journalist <span className="text-primary">AI</span>
          </span>
        </Link>
        <nav
          aria-label={t('publicNavigation')}
          className="order-last flex w-full flex-wrap items-center justify-center rounded-full bg-surface-low/70 p-1 lg:order-0 lg:w-auto lg:px-2 lg:py-1.5"
        >
          {publicNavigation.map(([label, to]) => {
            const isCurrent = pathname + hash === to
            return (
              <Link
                key={to}
                to={to}
                aria-current={isCurrent ? (hash ? 'location' : 'page') : undefined}
                className={`rounded-full px-2 py-1.5 text-detail hover:bg-surface-mid sm:px-4 sm:py-2 ${isCurrent ? 'bg-surface-high font-semibold text-ink' : 'text-muted'}`}
              >
                {t(label)}
              </Link>
            )
          })}
        </nav>
        <div className="flex flex-wrap items-center gap-3">
          <LanguageSwitcher />
          <PublicLoginLink to={loginTo} className="py-2 text-detail font-medium text-muted sm:px-2">
            {t('login')}
          </PublicLoginLink>
          <NavLink
            to="/register"
            className="rounded-full bg-inverse-surface px-3 py-2.5 text-detail font-semibold text-white shadow-card hover:bg-primary sm:px-5"
          >
            {t('getStarted')}
          </NavLink>
          <span className="hidden size-8 place-items-center rounded-full bg-primary text-white sm:grid">
            <Icon className="text-[18px]">person</Icon>
          </span>
        </div>
      </div>
    </header>
  )
}
