import { useJournalistDirectory } from '../../controllers/useJournalistDirectory.js'
import { validationMessage } from '../../../../utils/validationMessage.js'
import { useTranslation } from 'react-i18next'
import { Button } from '../../../../components/ui/Button.jsx'
import { FormInput } from '../../../../components/ui/FormInput.jsx'
import { Icon } from '../../../../components/ui/Icon.jsx'
import Pagination from '../../../../components/ui/Pagination.jsx'
import AdminOverview from '../components/AdminOverview.jsx'
import DeleteJournalistDialog from '../components/DeleteJournalistDialog.jsx'
import JournalistFormDrawer from '../components/JournalistFormDrawer.jsx'
import JournalistManagementTable from '../components/JournalistManagementTable.jsx'

export default function AdminDashboardPage() {
  const { t, i18n } = useTranslation('admin')
  const {
    journalists,
    publishedArticleCount,
    articleCounts,
    deletionBlocks,
    query,
    setQuery,
    page,
    setPage,
    pageCount,
    total,
    rows,
    selected,
    dialog,
    notice,
    openDialog,
    closeDialog,
    save,
    remove,
  } = useJournalistDirectory()

  return (
    <div className="mx-auto max-w-7xl space-y-6 py-6 sm:space-y-8 sm:py-9">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{t('adminDashboard')}</h1>
        <p className="text-muted">{t('manageTheMockJournalistDirectoryAndSee')}</p>
      </header>
      <AdminOverview journalistCount={journalists.length} articleCount={publishedArticleCount} />
      {notice && (
        <p
          role={notice.error ? 'alert' : 'status'}
          className={`flex items-center gap-2 rounded-xl px-4 py-3 text-detail font-medium ${notice.error ? 'bg-error/10 text-error' : 'bg-mint text-mint-ink'}`}
        >
          <Icon className="text-xl">{notice.error ? 'error' : 'check_circle'}</Icon>
          {notice.error ? validationMessage(t, notice.error) : t(notice.message)}
        </p>
      )}
      <section aria-labelledby="manage-journalists" className="rounded-2xl bg-panel shadow-card">
        <div className="grid gap-4 p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="manage-journalists" className="text-xl font-bold">
              {t('manageJournalists')}
            </h2>
            <Button variant="primary" onClick={() => openDialog('create')}>
              <Icon className="text-xl">person_add</Icon>
              {t('addJournalist')}
            </Button>
          </div>
          <FormInput
            label={t('searchJournalists')}
            type="search"
            dir="auto"
            value={query}
            className="max-w-lg"
            placeholder={t('nameEmailTitleOrOrganization')}
            inputClassName="bg-surface-low!"
            prefix={<Icon className="text-xl">search</Icon>}
            onChange={(event) => {
              setQuery(event.target.value)
              setPage(1)
            }}
          />
        </div>
        {rows.length ? (
          <JournalistManagementTable
            journalists={rows}
            articleCounts={articleCounts}
            deletionBlocks={deletionBlocks}
            onEdit={(id) => openDialog('edit', id)}
            onDelete={(id) => openDialog('delete', id)}
          />
        ) : (
          <div className="border-t border-surface-mid px-4 py-10 text-center">
            <Icon className="text-3xl text-muted">person_search</Icon>
            <h3 className="mt-2 font-bold">
              {journalists.length ? t('noMatchingJournalists') : t('noJournalistsYet')}
            </h3>
            <p className="mt-1 text-detail text-muted">
              {journalists.length ? t('tryAnotherSearch') : t('useAddJournalistToCreateTheFirst')}
            </p>
          </div>
        )}
        <Pagination
          label={t('journalistPages')}
          page={page}
          pageCount={pageCount}
          onChange={setPage}
          summary={t('pageSummary', {
            value1: total.toLocaleString(i18n.language),
            value2: journalists.length.toLocaleString(i18n.language),
            value3: page.toLocaleString(i18n.language),
            value4: pageCount.toLocaleString(i18n.language),
          })}
        />
      </section>
      {(dialog?.mode === 'create' || (dialog?.mode === 'edit' && selected)) && (
        <JournalistFormDrawer
          key={dialog.id ?? 'create'}
          journalist={selected}
          journalists={journalists}
          onClose={closeDialog}
          onSave={save}
        />
      )}
      {dialog?.mode === 'delete' && selected && (
        <DeleteJournalistDialog journalist={selected} onClose={closeDialog} onConfirm={remove} />
      )}
    </div>
  )
}
