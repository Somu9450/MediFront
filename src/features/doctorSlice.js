import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  selectedState: 'Uttar Pradesh',
  selectedCity: 'Noida',
  selectedDepartment: 'All',
}

const doctorSlice = createSlice({
  name: 'doctors',
  initialState,
  reducers: {
    setDoctorFilters(state, action) {
      // TODO: backend filter
      // TODO: replace with API call
      // TODO: connect Supabase later
      state.selectedState = action.payload.state
      state.selectedCity = action.payload.city
      state.selectedDepartment = action.payload.department
    },
  },
})

export const { setDoctorFilters } = doctorSlice.actions
export default doctorSlice.reducer
