import SkipToContent from './SkipToContent.jsx'
import { useTranslation } from 'react-i18next'
import { useEffect, useRef, useState } from 'react'
import { useSelector } from 'react-redux'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header.jsx'
import Sidebar from './Sidebar.jsx'

export default function WorkspaceShell({ showWorkspaceTools = true }) {
  const { t } = useTranslation('common')
  const { personal, professional } = useSelector((state) => state.profile)
  const [openLocation, setOpenLocation] = useState(null)
  const location = useLocation()
  const menuOpen = openLocation === location
  const menuButton = useRef(null)
  const mobileDialog = useRef(null)
  const closeMenu = () => setOpenLocation(null)

  useEffect(() => {
    const dialog = mobileDialog.current
    if (menuOpen && !dialog.open) dialog.showModal()
    if (!menuOpen && dialog.open) dialog.close()
  }, [menuOpen])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 64rem)')
    function closeOnDesktop(event) {
      if (event.matches) setOpenLocation(null)
    }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  return (
    <>
      <SkipToContent />
      {!menuOpen && <Sidebar />}
      <dialog
        id="mobile-navigation"
        ref={mobileDialog}
        aria-label={t('workspaceNavigation')}
        onClose={closeMenu}
        className="fixed inset-0 size-full max-h-none max-w-none bg-transparent backdrop:bg-ink/30 lg:hidden"
      >
        <button
          type="button"
          tabIndex={-1}
          aria-label={t('dismissNavigation')}
          onClick={closeMenu}
          className="absolute inset-0 size-full"
        />
        {menuOpen && <Sidebar open onClose={closeMenu} />}
      </dialog>
      <Header
        personal={personal}
        title={professional.title}
        showWorkspaceTools={showWorkspaceTools}
        menuButton={menuButton}
        menuOpen={menuOpen}
        onMenuOpen={() => setOpenLocation(location)}
      />
      <main id="main-content" tabIndex={-1} className="min-h-screen overflow-hidden px-4 pt-16 sm:px-8 lg:ms-72">
        <Outlet />
      </main>
    </>
  )
}
