import SkipToContent from './SkipToContent.jsx'
import { useLayoutEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { PublicHeader } from './PublicHeader.jsx'
import { PublicFooter } from './PublicFooter.jsx'

export default function PublicLayout({ loginTo }) {
  const { pathname, hash, key } = useLocation()
  const headerRef = useRef(null)

  useLayoutEffect(() => {
    if (pathname !== '/') return
    if (hash) {
      const section = document.getElementById(hash.slice(1))
      if (!section) return
      const headerHeight = headerRef.current.offsetHeight
      window.scrollTo(0, window.scrollY + section.getBoundingClientRect().top - headerHeight - 16)
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash, key])

  return (
    <div className="flex min-h-screen flex-col antialiased selection:bg-lavender selection:text-violet-ink">
      <SkipToContent />
      <PublicHeader ref={headerRef} loginTo={loginTo} />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <Outlet context={{ loginTo }} />
      </main>
      <PublicFooter />
    </div>
  )
}
