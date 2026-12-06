import { useSourceDirectory } from '../../controllers/useSourceDirectory.js'
import { useTranslation } from 'react-i18next'
import { Button } from '../../../../components/ui/Button.jsx'
import { Icon } from '../../../../components/ui/Icon.jsx'
import DeleteSourceDialog from '../components/DeleteSourceDialog.jsx'
import SourceFormDrawer from '../components/SourceFormDrawer.jsx'
import SourcePagination from '../components/SourcePagination.jsx'
import SourceStats from '../components/SourceStats.jsx'
import SourceTable from '../components/SourceTable.jsx'
import SourceTabs from '../components/SourceTabs.jsx'
import SourceToolbar from '../components/SourceToolbar.jsx'

export default function SourceManagementPage() {
  const { t, i18n } = useTranslation('sources')
  const {
    exportDirectory,
    deleteSource,
    records,
    counts,
    policy,
    filters,
    setPage,
    drawer,
    setDrawer,
    removing,
    setRemoving,
    editedSource,
    entries,
    total,
    currentPage,
    pageCount,
    first,
    last,
    emptyList,
    resetFilters,
    changePolicy,
    changeFilter,
    addSource,
    saveSource,
  } = useSourceDirectory()

  return (
    <div className="mx-auto flex max-w-[1280px] flex-col gap-8 py-8 sm:gap-10 sm:py-10">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-lg">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-mint px-2.5 py-0.5 text-caps font-semibold tracking-wider text-mint-ink uppercase">
              {t('editorialGovernance')}
            </span>
            <span className="font-mono text-code text-muted">{t('newsroomReferenceRepository')}</span>
          </div>
          <h1 className="text-[32px] leading-tight font-bold tracking-tight sm:text-[44px]">
            {t('sourceManagement')}
          </h1>
          <p className="mt-1 text-muted">{t('manageTheDomainsYourNewsroomTrustsOr')}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button className="bg-panel! shadow-xs" onClick={exportDirectory}>
            <Icon className="text-lg">ios_share</Icon> {t('exportDirectory')}
          </Button>
          <Button variant="primary" onClick={addSource}>
            <Icon className="text-lg">add</Icon> {t('addNewSource')}
          </Button>
        </div>
      </header>

      <SourceStats counts={counts} />

      <section aria-label={t('sourceDirectory')} className="min-w-0 overflow-hidden rounded-xl bg-panel shadow-xs">
        <SourceTabs policy={policy} counts={counts} onChange={changePolicy} />
        <div id="sources-panel" role="tabpanel" aria-labelledby={`sources-tab-${policy}`} tabIndex={0}>
          {!emptyList && (
            <>
              <SourceToolbar filters={filters} onChange={changeFilter} />
              <div
                role="status"
                className="flex flex-wrap items-center justify-between gap-2 border-t border-surface-mid bg-surface-low/60 px-4 py-2 font-mono text-code text-muted sm:px-6"
              >
                <span>
                  {t('resultsRange', {
                    range: total
                      ? first.toLocaleString(i18n.language) + '–' + last.toLocaleString(i18n.language)
                      : (0).toLocaleString(i18n.language),
                    total: total.toLocaleString(i18n.language),
                    policy: t(policy),
                  })}
                </span>
                <span className="flex items-center gap-1.5">
                  <span
                    className={`size-1.5 rounded-full ${policy === 'trusted' ? 'bg-secondary' : 'bg-error'}`}
                  />
                  {policy === 'trusted' ? t('mockGroundingPolicy') : t('mockBlocklistPolicy')}
                </span>
              </div>
            </>
          )}
          {total > 0 ? (
            <>
              <SourceTable
                entries={entries}
                policy={policy}
                onEdit={({ id }) => setDrawer({ mode: 'edit', id })}
                onRemove={setRemoving}
              />
              <SourcePagination page={currentPage} pageCount={pageCount} onChange={setPage} />
            </>
          ) : (
            <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-10 text-center">
              <span className="mb-4 grid size-16 place-items-center rounded-2xl bg-surface-mid text-muted">
                <Icon className="text-4xl">{emptyList ? 'bookmark_border' : 'search_off'}</Icon>
              </span>
              <h2 className="text-xl font-semibold">
                {emptyList ? t('emptyPolicy', { value1: t(policy) }) : t('noSourcesMatchYourFilters')}
              </h2>
              <p className="mt-1 text-detail text-muted">
                {emptyList ? t('addADomainToStartBuildingThis') : t('tryADifferentSearchTermOrCategory')}
              </p>
              <Button
                className="mt-5"
                variant={emptyList ? 'primary' : 'secondary'}
                onClick={emptyList ? addSource : resetFilters}
              >
                {emptyList && <Icon className="text-lg">add</Icon>}
                {emptyList ? t('addYourFirstSource') : t('clearFilters')}
              </Button>
            </div>
          )}
        </div>
      </section>

      {(drawer?.mode === 'add' || editedSource) && (
        <SourceFormDrawer
          key={editedSource?.id ?? 'new'}
          source={editedSource}
          policy={policy}
          records={records}
          onClose={() => setDrawer(null)}
          onSave={saveSource}
        />
      )}
      {removing && (
        <DeleteSourceDialog source={removing} onClose={() => setRemoving(null)} onConfirm={deleteSource} />
      )}
    </div>
  )
}
