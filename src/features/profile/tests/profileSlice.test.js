import { describe, expect, it } from 'vitest'
import { mockProfile } from '../models/mockProfile.js'
import { personalSaved, professionalSaved, profileSlice } from '../models/profileSlice.js'

const { reducer } = profileSlice

describe('profile reducer', () => {
  it('initializes the session with the mock profile', () => {
    expect(reducer(undefined, { type: 'init' })).toEqual(mockProfile)
  })

  it('saves personal details and a serializable photo URL independently of professional details', () => {
    const personal = {
      ...mockProfile.personal,
      fullName: 'Avery Chen',
      photo: 'blob:http://localhost/profile-photo',
    }
    const state = reducer(mockProfile, personalSaved(personal))

    expect(state.personal).toEqual(personal)
    expect(state.professional).toBe(mockProfile.professional)
    expect(mockProfile.personal.photo).toBeNull()
  })

  it('removes a saved photo without changing the other details', () => {
    const previous = {
      ...mockProfile,
      personal: { ...mockProfile.personal, photo: 'blob:http://localhost/profile-photo' },
    }
    const state = reducer(previous, personalSaved({ ...previous.personal, photo: null }))

    expect(state).toEqual(mockProfile)
    expect(previous.personal.photo).toBeTruthy()
  })

  it('saves a professional edit without changing personal details', () => {
    const professional = { ...mockProfile.professional, title: 'Senior Editor' }
    const state = reducer(mockProfile, professionalSaved(professional))

    expect(state.professional).toEqual(professional)
    expect(state.personal).toBe(mockProfile.personal)
  })
})
