import { createSelector } from '@reduxjs/toolkit'
import { currentMockJournalistId } from '../../../app/mockWorkspace.js'
import { selectArticleAuthorIds } from '../../articles/models/articleSelectors.js'
import { journalistsSlice, selectJournalists } from '../../journalists/models/journalistsSlice.js'

function getJournalistDeletionBlock(authorIds, id) {
  if (id === currentMockJournalistId) return 'This journalist is currently selected in the mock workspace.'
  if (authorIds.has(id)) return 'This journalist has associated articles.'
  return null
}

export const selectJournalistDeletionBlocks = createSelector(
  [selectJournalists, selectArticleAuthorIds],
  (journalists, authorIds) =>
    Object.fromEntries(journalists.map(({ id }) => [id, getJournalistDeletionBlock(authorIds, id)])),
)

export function deleteMockJournalist(id) {
  return (dispatch, getState) => {
    const state = getState()
    if (!selectJournalists(state).some((journalist) => journalist.id === id))
      return { error: 'Journalist no longer exists.' }
    const error = getJournalistDeletionBlock(selectArticleAuthorIds(state), id)
    if (error) return { error }

    dispatch(journalistsSlice.actions.journalistRemoved(id))
    return { success: true }
  }
}
