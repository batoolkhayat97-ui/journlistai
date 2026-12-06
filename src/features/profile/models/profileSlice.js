import { createSlice } from '@reduxjs/toolkit'
import { mockProfile } from './mockProfile.js'

export const profileSlice = createSlice({
  name: 'profile',
  initialState: mockProfile,
  reducers: {
    personalSaved(state, { payload }) {
      state.personal = payload
    },
    professionalSaved(state, { payload }) {
      state.professional = payload
    },
  },
})

export const { personalSaved, professionalSaved } = profileSlice.actions
