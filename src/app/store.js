import { configureStore } from '@reduxjs/toolkit'
import appointmentReducer from '../features/appointmentSlice.js'
import authReducer from '../features/authSlice.js'
import doctorReducer from '../features/doctorSlice.js'
import healthReducer from '../features/healthSlice.js'
import uiReducer from '../features/uiSlice.js'

export const store = configureStore({
  reducer: {
    appointments: appointmentReducer,
    auth: authReducer,
    doctors: doctorReducer,
    health: healthReducer,
    ui: uiReducer,
  },
})
