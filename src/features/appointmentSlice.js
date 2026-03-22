import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [
    {
      id: 'APT-240301',
      patientName: 'Ritika Sharma',
      doctorName: 'Dr. Ananya Kapoor',
      clinicName: 'Green Valley Multispeciality',
      date: '2026-03-23',
      time: '10:00 AM',
      status: 'Confirmed',
      bookingType: 'self',
      accountId: 101,
    },
    {
      id: 'APT-240302',
      patientName: 'Arjun Verma',
      doctorName: 'Dr. Vivek Sharma',
      clinicName: 'CityCare Dental Hub',
      date: '2026-03-25',
      time: '11:00 AM',
      status: 'Pending',
      bookingType: 'friend',
      accountId: 101,
    },
  ],
}

const appointmentSlice = createSlice({
  name: 'appointments',
  initialState,
  reducers: {
    addAppointment(state, action) {
      // TODO fetch appointments from backend
      // TODO: replace with API call
      // TODO: connect Supabase later
      state.items.unshift(action.payload)
    },
  },
})

export const { addAppointment } = appointmentSlice.actions
export default appointmentSlice.reducer
