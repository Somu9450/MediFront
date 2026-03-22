import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  isAuthenticated: false,
  isAdminAuthenticated: false,
  user: {
    id: 101,
    fullName: 'Ritika Sharma',
    phone: '9876543210',
    email: 'ritika@example.com',
    age: 27,
    gender: 'Female',
  },
  admin: {
    id: 'adm_001',
    fullName: 'Dr. Clinic Admin',
    clinicName: 'Green Valley Multispeciality',
    email: 'admin@greenvalleyclinic.com',
  },
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginAsDemo(state) {
      // TODO: replace with API
      // TODO: connect Supabase later
      state.isAuthenticated = true
    },
    loginAdminDemo(state) {
      // TODO: replace with API
      // TODO: connect Supabase later
      state.isAdminAuthenticated = true
    },
    logout(state) {
      state.isAuthenticated = false
    },
    logoutAdmin(state) {
      state.isAdminAuthenticated = false
    },
    updateProfile(state, action) {
      // TODO: backend data here
      // TODO: replace with API call
      // TODO: connect Supabase later
      state.user = { ...state.user, ...action.payload }
    },
  },
})

export const { loginAsDemo, loginAdminDemo, logout, logoutAdmin, updateProfile } = authSlice.actions
export default authSlice.reducer
