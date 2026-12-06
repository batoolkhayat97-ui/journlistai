import { createSelector } from '@reduxjs/toolkit'
import { useSelector } from 'react-redux'
import { selectSourceRecords } from '../../sources/models/sourceSelectors.js'
import { getVisibleEvidence } from '../models/factCheckEvidence.js'

const emptyEvidence = []

const selectVisibleEvidence = createSelector(
  [(_, sources) => sources, (state, sources) => (sources?.length ? selectSourceRecords(state) : emptyEvidence)],
  (sources, records) => (sources?.length ? getVisibleEvidence(sources, records) : emptyEvidence),
)

export function useFactCheckEvidence(sources) {
  return useSelector((state) => selectVisibleEvidence(state, sources))
}
