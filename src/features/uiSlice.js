import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  selectedAiLanguage: 'English',
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setAiLanguage(state, action) {
      state.selectedAiLanguage = action.payload
    },
  },
})

export const { setAiLanguage } = uiSlice.actions
export default uiSlice.reducer
