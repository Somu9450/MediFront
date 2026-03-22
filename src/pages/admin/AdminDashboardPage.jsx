import { useMemo, useState } from 'react'
import { FiCalendar, FiClipboard, FiClock, FiUsers } from 'react-icons/fi'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'
import AdminDashboardLayout from '../../components/admin/AdminDashboardLayout'

const initialRequests = [
  { id: 'req1', patient: 'Ritika Sharma', issue: 'Fever 2 days', status: 'New', preferredTime: '10:00 AM' },
  { id: 'req2', patient: 'Aman Verma', issue: 'Knee pain', status: 'Pending', preferredTime: '12:00 PM' },
  { id: 'req3', patient: 'Sana Khan', issue: 'Dental swelling', status: 'New', preferredTime: '05:30 PM' },
]

const allDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

function AdminDashboardPage() {
  const { isAdminAuthenticated } = useSelector((state) => state.auth)
  const [requests, setRequests] = useState(initialRequests)
  const [isTwoShift, setIsTwoShift] = useState(true)
  const [workingDays, setWorkingDays] = useState(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'])
  const [clinicClosed, setClinicClosed] = useState(['Sun'])

  const stats = useMemo(() => {
    const pending = requests.filter((item) => item.status === 'Pending' || item.status === 'New').length
    const confirmed = requests.filter((item) => item.status === 'Confirmed').length
    const rejected = requests.filter((item) => item.status === 'Rejected').length
    return {
      total: requests.length,
      pending,
      confirmed,
      rejected,
    }
  }, [requests])

  const updateRequestStatus = (requestId, nextStatus) => {
    setRequests((current) =>
      current.map((item) => (item.id === requestId ? { ...item, status: nextStatus } : item)),
    )
  }

  const toggleWorkingDay = (day) => {
    setWorkingDays((current) =>
      current.includes(day) ? current.filter((item) => item !== day) : [...current, day],
    )
  }

  const toggleClosedDay = (day) => {
    setClinicClosed((current) =>
      current.includes(day) ? current.filter((item) => item !== day) : [...current, day],
    )
  }

  if (!isAdminAuthenticated) {
    return <Navigate to="/admin/login" replace />
  }

  return (
    <AdminDashboardLayout>
      <section className="rounded-3xl bg-white p-5 shadow-lg sm:p-6">
        <p className="text-xs uppercase tracking-wide text-indigo-500">Admin Overview</p>
        <h1 className="mt-1 text-2xl font-bold text-gray-800 sm:text-3xl">Clinic Management Dashboard</h1>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <article className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
          <p className="text-xs uppercase tracking-wide text-gray-500">Daily Requests</p>
          <p className="mt-2 text-3xl font-bold text-gray-800">{stats.total}</p>
        </article>
        <article className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
          <p className="text-xs uppercase tracking-wide text-gray-500">Pending Action</p>
          <p className="mt-2 text-3xl font-bold text-amber-600">{stats.pending}</p>
        </article>
        <article className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
          <p className="text-xs uppercase tracking-wide text-gray-500">Confirmed</p>
          <p className="mt-2 text-3xl font-bold text-emerald-600">{stats.confirmed}</p>
        </article>
        <article className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
          <p className="text-xs uppercase tracking-wide text-gray-500">Rejected</p>
          <p className="mt-2 text-3xl font-bold text-rose-600">{stats.rejected}</p>
        </article>
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.15fr_1fr]">
        <article className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
          <h2 className="inline-flex items-center gap-2 text-lg font-semibold text-gray-800">
            <FiClipboard /> Request Inbox
          </h2>
          <div className="mt-3 space-y-2">
            {requests.map((item) => (
              <div key={item.id} className="rounded-xl border border-gray-100 bg-gray-50 p-3 text-sm text-gray-700">
                <p className="font-semibold text-gray-800">{item.patient}</p>
                <p className="text-xs text-gray-600">{item.issue}</p>
                <p className="mt-1 text-xs text-gray-500">Preferred: {item.preferredTime}</p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-indigo-100 px-2 py-1 text-xs font-semibold text-indigo-700">{item.status}</span>
                  <button
                    type="button"
                    onClick={() => updateRequestStatus(item.id, 'Confirmed')}
                    className="rounded-lg bg-emerald-500 px-2 py-1 text-xs font-semibold text-white"
                  >
                    Accept
                  </button>
                  <button
                    type="button"
                    onClick={() => updateRequestStatus(item.id, 'Pending')}
                    className="rounded-lg bg-amber-500 px-2 py-1 text-xs font-semibold text-white"
                  >
                    Reschedule
                  </button>
                  <button
                    type="button"
                    onClick={() => updateRequestStatus(item.id, 'Rejected')}
                    className="rounded-lg bg-rose-500 px-2 py-1 text-xs font-semibold text-white"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
          <h2 className="inline-flex items-center gap-2 text-lg font-semibold text-gray-800">
            <FiCalendar /> Availability Controls
          </h2>

          <div className="mt-3 rounded-xl border border-gray-100 bg-gray-50 p-3 text-sm">
            <p className="font-semibold text-gray-800">Shift Type</p>
            <div className="mt-2 flex gap-2">
              <button
                type="button"
                onClick={() => setIsTwoShift(false)}
                className={`rounded-lg px-3 py-1 text-xs font-semibold ${
                  !isTwoShift ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700'
                }`}
              >
                Single Shift
              </button>
              <button
                type="button"
                onClick={() => setIsTwoShift(true)}
                className={`rounded-lg px-3 py-1 text-xs font-semibold ${
                  isTwoShift ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700'
                }`}
              >
                Two Shift
              </button>
            </div>
            <p className="mt-2 text-xs text-gray-600">
              {isTwoShift ? 'Morning 10:00-13:00, Evening 17:00-20:00' : '10:00-16:00 continuous shift'}
            </p>
          </div>

          <div className="mt-3 rounded-xl border border-gray-100 bg-gray-50 p-3 text-sm">
            <p className="font-semibold text-gray-800">Working Days</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {allDays.map((day) => (
                <button
                  key={day}
                  type="button"
                  onClick={() => toggleWorkingDay(day)}
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                    workingDays.includes(day)
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-white text-gray-500'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-3 rounded-xl border border-gray-100 bg-gray-50 p-3 text-sm">
            <p className="font-semibold text-gray-800">Clinic Closed Days</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {allDays.map((day) => (
                <button
                  key={`close-${day}`}
                  type="button"
                  onClick={() => toggleClosedDay(day)}
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                    clinicClosed.includes(day)
                      ? 'bg-rose-100 text-rose-700'
                      : 'bg-white text-gray-500'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>
        </article>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <article className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-gray-800"><FiUsers /> Patient Records</p>
          <p className="mt-2 text-xs text-gray-600">See medical notes, medications, and follow-up timeline.</p>
        </article>
        <article className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-gray-800"><FiClock /> Queue Control</p>
          <p className="mt-2 text-xs text-gray-600">Handle priority requests quickly and avoid overload.</p>
        </article>
        <article className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-gray-800"><FiCalendar /> Daily Calendar</p>
          <p className="mt-2 text-xs text-gray-600">Adjust doctor availability for leaves and special days.</p>
        </article>
      </section>
    </AdminDashboardLayout>
  )
}

export default AdminDashboardPage
