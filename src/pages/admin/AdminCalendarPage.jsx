import { Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import AdminDashboardLayout from '../../components/admin/AdminDashboardLayout'

function AdminCalendarPage() {
  const isAdminAuthenticated = useSelector((state) => state.auth.isAdminAuthenticated)

  if (!isAdminAuthenticated) {
    return <Navigate to="/admin/login" replace />
  }

  return (
    <AdminDashboardLayout>
      <section className="rounded-3xl bg-white p-5 shadow-lg sm:p-6">
        <p className="text-xs uppercase tracking-wide text-indigo-500">Admin Calendar</p>
        <h1 className="mt-1 text-2xl font-bold text-gray-800 sm:text-3xl">Doctor Schedule Calendar</h1>
        <p className="mt-2 text-sm text-gray-600">Working day and slot calendar module is prepared for backend schedule sync.</p>
      </section>
    </AdminDashboardLayout>
  )
}

export default AdminCalendarPage
