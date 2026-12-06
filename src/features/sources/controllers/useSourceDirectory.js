import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { downloadSourceDirectory } from '../services/sourceExport.js'
import { getSourcePage, selectSourceCounts, selectSourceRecords } from '../models/sourceSelectors.js'
import { sourceAdded, sourceDeleted, sourceEdited } from '../models/sourcesSlice.js'

const defaultFilters = { query: '', category: '', sort: 'recent' }

export function useSourceDirectory() {
  const { t } = useTranslation('sources')
  const dispatch = useDispatch()
  const records = useSelector(selectSourceRecords)
  const counts = useSelector(selectSourceCounts)
  const [policy, setPolicy] = useState('trusted')
  const [filters, setFilters] = useState(defaultFilters)
  const [page, setPage] = useState(1)
  const [drawer, setDrawer] = useState(null)
  const [removing, setRemoving] = useState(null)
  const editedSource = drawer?.mode === 'edit' ? records.find(({ id }) => id === drawer.id) : null
  const { entries, total, currentPage, pageCount, first, last } = getSourcePage(
    records,
    { ...filters, policy, page },
    t,
  )
  const emptyList = counts[policy] === 0

  if (page !== currentPage) setPage(currentPage)

  function exportDirectory() {
    downloadSourceDirectory(records, t)
  }

  function deleteSource(id) {
    dispatch(sourceDeleted(id))
  }

  function resetFilters() {
    setFilters(defaultFilters)
    setPage(1)
  }

  function changePolicy(value) {
    if (value === policy) return
    setPolicy(value)
    resetFilters()
  }

  function changeFilter(field, value) {
    setFilters((current) => ({ ...current, [field]: value }))
    setPage(1)
  }

  function addSource() {
    setDrawer({ mode: 'add' })
  }

  function saveSource(source) {
    if (drawer?.mode === 'edit') {
      if (editedSource) dispatch(sourceEdited({ id: editedSource.id, source }))
      return
    }

    if (drawer?.mode !== 'add') return
    dispatch(sourceAdded(source))
    setPolicy(source.policy)
    resetFilters()
  }

  return {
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
  }
}
