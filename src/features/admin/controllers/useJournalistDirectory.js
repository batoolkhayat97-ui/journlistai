import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  selectPublishedArticleCount,
  selectPublishedArticleCounts,
} from '../../articles/models/articleSelectors.js'
import { saveMockJournalist, selectJournalists } from '../../journalists/models/journalistsSlice.js'
import { deleteMockJournalist, selectJournalistDeletionBlocks } from './journalistDeletion.js'
import { getJournalistResults } from '../models/journalistResults.js'

const pageSize = 8

export function useJournalistDirectory() {
  const dispatch = useDispatch()
  const journalists = useSelector(selectJournalists)
  const publishedArticleCount = useSelector(selectPublishedArticleCount)
  const articleCounts = useSelector(selectPublishedArticleCounts)
  const deletionBlocks = useSelector(selectJournalistDeletionBlocks)
  const [query, setQuery] = useState('')
  const [requestedPage, setPage] = useState(1)
  const [dialog, setDialog] = useState(null)
  const [notice, setNotice] = useState(null)
  const { page, pageCount, total, rows } = getJournalistResults(journalists, query, requestedPage, pageSize)
  const selected = journalists.find(({ id }) => id === dialog?.id)

  function openDialog(mode, id) {
    setNotice(null)
    setDialog({ mode, id })
  }

  function closeDialog() {
    setDialog(null)
  }

  function save(fields) {
    const result = dispatch(saveMockJournalist(dialog.id, fields))
    if (result.success) {
      setNotice({ message: selected ? 'journalistUpdated' : 'journalistAdded' })
      if (!selected) {
        setQuery('')
        setPage(Math.ceil((journalists.length + 1) / pageSize))
      }
    }
    return result
  }

  function remove() {
    const { error } = dispatch(deleteMockJournalist(dialog.id))
    setNotice(error ? { error } : { message: 'journalistDeleted' })
    if (!error) setPage(Math.min(page, Math.max(1, Math.ceil((total - 1) / pageSize))))
    closeDialog()
  }

  return {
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
  }
}
