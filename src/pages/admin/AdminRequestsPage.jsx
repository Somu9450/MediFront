import { Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import AdminDashboardLayout from '../../components/admin/AdminDashboardLayout'

function AdminRequestsPage() {
  const isAdminAuthenticated = useSelector((state) => state.auth.isAdminAuthenticated)

  if (!isAdminAuthenticated) {
    return <Navigate to="/admin/login" replace />
  }

  return (
    <AdminDashboardLayout>
      <section className="rounded-3xl bg-white p-5 shadow-lg sm:p-6">
        <p className="text-xs uppercase tracking-wide text-indigo-500">Admin Requests</p>
        <h1 className="mt-1 text-2xl font-bold text-gray-800 sm:text-3xl">Patient Request Queue</h1>
        <p className="mt-2 text-sm text-gray-600">This section is ready for API-integrated request management next.</p>
      </section>
    </AdminDashboardLayout>
  )
}

export default AdminRequestsPage
