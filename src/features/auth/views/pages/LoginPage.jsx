import { simulateLogin } from '../../services/mockLoginService.js'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { LoginForm } from '../components/LoginForm.jsx'
import { LoginShowcase } from '../components/LoginShowcase.jsx'

// FR1: Login
export default function LoginPage({ submitRequest = simulateLogin }) {
  const { t } = useTranslation('auth')
  return (
    <div className="mx-auto max-w-7xl px-5 py-8 md:px-12 md:py-12">
      <div className="grid grid-cols-1 items-stretch gap-8 lg:min-h-[740px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <section
          aria-labelledby="login-title"
          className="relative min-w-0 overflow-hidden rounded-2xl bg-panel/80 p-6 shadow-registration sm:p-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -start-24 -top-24 size-64 rounded-full bg-lavender/40 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -end-24 -bottom-24 size-64 rounded-full bg-mint/40 blur-3xl"
          />
          <div className="relative">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-mint/40 px-3 py-1 text-label text-mint-ink">
              <span aria-hidden="true" className="size-2 rounded-full bg-secondary" /> {t('loginDemo')}
            </p>
            <h1
              id="login-title"
              className="mb-2 text-[32px] leading-tight font-bold tracking-tight xl:text-[44px] xl:leading-[52px]"
            >
              {t('welcomeBack')}
            </h1>
            <p className="mb-8 text-muted">{t('logInToJournalistAi')}</p>
            <LoginForm submitRequest={submitRequest} />
            <p className="mt-6 text-center text-detail text-muted">
              {t('newToJournalistAi')}{' '}
              <Link
                to="/register"
                className="font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
              >
                {t('createAnAccount')}
              </Link>
            </p>
          </div>
        </section>
        <LoginShowcase />
      </div>
    </div>
  )
}
