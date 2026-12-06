import { useTranslation } from 'react-i18next'
import { useLayoutEffect, useRef } from 'react'

export default function EditorWorkspaceLayout({ header, transcript, children, assistant }) {
  const { t } = useTranslation('common')
  const workspace = useRef(null)
  const headerContainer = useRef(null)

  useLayoutEffect(() => {
    const workspaceElement = workspace.current
    const headerElement = headerContainer.current
    function updateHeaderHeight() {
      workspaceElement.style.setProperty('--article-header-height', headerElement.offsetHeight + 'px')
    }
    updateHeaderHeight()
    const observer = new ResizeObserver(updateHeaderHeight)
    observer.observe(headerElement)
    return () => observer.disconnect()
  }, [])

  return (
    <main ref={workspace} className="min-h-screen">
      <h1 className="sr-only">{t('aiArticleWriter')}</h1>
      <div ref={headerContainer} className="lg:sticky lg:top-0 lg:z-20">
        {header}
      </div>
      <div className="mx-auto grid max-w-[1680px] gap-3 p-3 sm:p-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.35fr)_minmax(0,1.1fr)] lg:items-start">
        <aside className="min-w-0 lg:sticky lg:top-[calc(var(--article-header-height)+1rem)]">{transcript}</aside>
        {children}
        <aside className="order-3 min-w-0 lg:sticky lg:top-[calc(var(--article-header-height)+1rem)]">
          {assistant}
        </aside>
      </div>
    </main>
  )
}
