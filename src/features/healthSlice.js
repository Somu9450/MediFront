import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  selectedLocation: 'Noida, Uttar Pradesh',
  locations: ['Noida, Uttar Pradesh', 'Delhi, NCR', 'Ghaziabad, Uttar Pradesh'],
  dailyTip: 'Hydrate every 2 hours and include one short walk after meals.',
}

const healthSlice = createSlice({
  name: 'health',
  initialState,
  reducers: {
    setLocation(state, action) {
      state.selectedLocation = action.payload
    },
    setDailyTip(state, action) {
      state.dailyTip = action.payload
    },
  },
})

export const { setLocation, setDailyTip } = healthSlice.actions
export default healthSlice.reducer
