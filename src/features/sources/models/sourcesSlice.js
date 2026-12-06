import { createSlice, nanoid } from '@reduxjs/toolkit'
import { mockSources } from './mockSources.js'
import { createSourceFormSchema } from './sourceSchema.js'

// FR8: The workspace shares source policies in memory for the current session.
export const sourcesSlice = createSlice({
  name: 'sources',
  initialState: { records: mockSources },
  reducers: {
    sourceAdded: {
      prepare(source) {
        return { payload: { source, id: nanoid(), addedAt: new Date().toISOString() } }
      },
      reducer(state, { payload }) {
        const result = createSourceFormSchema(state.records).safeParse(payload.source)
        if (result.success) {
          state.records.unshift({ ...result.data, id: payload.id, addedAt: payload.addedAt, citations: 0 })
        }
      },
    },
    sourceEdited(state, { payload }) {
      const { id, source } = payload ?? {}
      if (typeof id !== 'string' || !id.trim()) return

      const current = state.records.find((record) => record.id === id)
      if (!current) return

      const result = createSourceFormSchema(state.records, id).safeParse(source)
      if (result.success) Object.assign(current, result.data)
    },
    sourceDeleted(state, { payload: id }) {
      state.records = state.records.filter((record) => record.id !== id)
    },
  },
})

export const { sourceAdded, sourceEdited, sourceDeleted } = sourcesSlice.actions
