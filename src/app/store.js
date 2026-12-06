import { combineSlices, configureStore, createListenerMiddleware } from '@reduxjs/toolkit'
import { personalSaved, profileSlice } from '../features/profile/models/profileSlice.js'

import { articlesSlice } from '../features/articles/models/articlesSlice.js'
import { sourcesSlice } from '../features/sources/models/sourcesSlice.js'

import { journalistsSlice } from '../features/journalists/models/journalistsSlice.js'

const profileListener = createListenerMiddleware()

profileListener.startListening({
  actionCreator: personalSaved,
  effect: (_, { getOriginalState, getState }) => {
    const previousPhoto = getOriginalState().profile.personal.photo
    const savedPhoto = getState().profile.personal.photo
    if (previousPhoto?.startsWith('blob:') && previousPhoto !== savedPhoto) {
      URL.revokeObjectURL(previousPhoto)
    }
  },
})

export const store = configureStore({
  reducer: combineSlices(profileSlice, sourcesSlice, articlesSlice, journalistsSlice),
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().prepend(profileListener.middleware),
})
