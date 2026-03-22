import { useMemo } from 'react'
import { FiCalendar, FiClock, FiMapPin, FiUser } from 'react-icons/fi'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'
import DashboardLayout from '../components/layout/DashboardLayout'

function AppointmentsPage() {
  const { isAuthenticated, user } = useSelector((state) => state.auth)
  const appointments = useSelector((state) => state.appointments.items)

  const accountAppointments = useMemo(() => {
    // TODO fetch appointments from backend
    // TODO: replace with API call
    // TODO: connect Supabase later
    return appointments.filter((item) => item.accountId === user.id)
  }, [appointments, user.id])

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return (
    <DashboardLayout>
      <section className="rounded-3xl bg-white p-5 shadow-lg sm:p-6">
        <p className="text-xs uppercase tracking-wide text-indigo-500">My Appointments</p>
        <h1 className="mt-1 text-2xl font-bold text-gray-800 sm:text-3xl">Appointment History</h1>
      </section>

      <section className="rounded-3xl bg-white p-4 shadow-lg sm:p-5">
        <div className="hidden grid-cols-6 gap-3 px-3 pb-2 text-xs font-semibold uppercase tracking-wide text-gray-400 md:grid">
          <p>Patient</p>
          <p>Doctor</p>
          <p>Clinic</p>
          <p>Date</p>
          <p>Time</p>
          <p>Status</p>
        </div>

        <div className="space-y-3">
          {accountAppointments.map((item) => (
            <article
              key={item.id}
              className="grid gap-2 rounded-2xl border border-gray-100 bg-gray-50 p-4 text-sm text-gray-700 transition hover:bg-indigo-50 md:grid-cols-6"
            >
              <p className="font-semibold text-gray-800">
                <span className="inline-flex items-center gap-1">
                  <FiUser size={14} /> {item.patientName}
                </span>
                <span className="block text-xs font-normal text-gray-500">
                  {item.bookingType === 'friend' ? 'Booked for friend' : 'Booked for self'}
                </span>
              </p>
              <p>{item.doctorName}</p>
              <p className="inline-flex items-center gap-1">
                <FiMapPin size={14} /> {item.clinicName}
              </p>
              <p className="inline-flex items-center gap-1">
                <FiCalendar size={14} /> {item.date}
              </p>
              <p className="inline-flex items-center gap-1">
                <FiClock size={14} /> {item.time}
              </p>
              <p>
                <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
                  {item.status}
                </span>
              </p>
            </article>
          ))}
        </div>
      </section>
    </DashboardLayout>
  )
}

export default AppointmentsPage
