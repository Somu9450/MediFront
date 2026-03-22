import { Navigate, Route, Routes } from 'react-router-dom'
import { useSelector } from 'react-redux'
import AiAssistantPage from './pages/AiAssistantPage.jsx'
import AppointmentsPage from './pages/AppointmentsPage.jsx'
import BookingPage from './pages/BookingPage.jsx'
import DoctorProfilePage from './pages/DoctorProfilePage.jsx'
import HomePage from './pages/HomePage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import AdminCalendarPage from './pages/admin/AdminCalendarPage.jsx'
import AdminDashboardPage from './pages/admin/AdminDashboardPage.jsx'
import AdminLoginPage from './pages/admin/AdminLoginPage.jsx'
import AdminPatientsPage from './pages/admin/AdminPatientsPage.jsx'
import AdminRequestsPage from './pages/admin/AdminRequestsPage.jsx'
import AdminSettingsPage from './pages/admin/AdminSettingsPage.jsx'
import RegisterClinicPage from './pages/admin/RegisterClinicPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import SearchPage from './pages/SearchPage.jsx'
import SignupPage from './pages/SignupPage.jsx'

function AdminProtectedRoute({ children }) {
  const isAdminAuthenticated = useSelector((state) => state.auth.isAdminAuthenticated)
  return isAdminAuthenticated ? children : <Navigate to="/admin/login" replace />
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/assistant" element={<AiAssistantPage />} />
      <Route path="/search" element={<SearchPage />} />
      <Route path="/appointments" element={<AppointmentsPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/doctor/:id" element={<DoctorProfilePage />} />
      <Route path="/booking/:id" element={<BookingPage />} />
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route path="/admin/register-clinic" element={<RegisterClinicPage />} />
      <Route
        path="/admin/dashboard"
        element={
          <AdminProtectedRoute>
            <AdminDashboardPage />
          </AdminProtectedRoute>
        }
      />
      <Route
        path="/admin/requests"
        element={
          <AdminProtectedRoute>
            <AdminRequestsPage />
          </AdminProtectedRoute>
        }
      />
      <Route
        path="/admin/calendar"
        element={
          <AdminProtectedRoute>
            <AdminCalendarPage />
          </AdminProtectedRoute>
        }
      />
      <Route
        path="/admin/patients"
        element={
          <AdminProtectedRoute>
            <AdminPatientsPage />
          </AdminProtectedRoute>
        }
      />
      <Route
        path="/admin/settings"
        element={
          <AdminProtectedRoute>
            <AdminSettingsPage />
          </AdminProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
