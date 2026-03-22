import { FiLock, FiMail } from 'react-icons/fi'
import { useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { loginAdminDemo } from '../../features/authSlice'

function AdminLoginPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleLogin = (event) => {
    event.preventDefault()
    dispatch(loginAdminDemo())
    navigate('/admin/dashboard', { replace: true })
  }

  return (
    <main className="grid min-h-screen place-items-center bg-slate-100 px-4 py-8">
      <section className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl sm:p-7">
        <p className="text-xs uppercase tracking-wide text-violet-600">Admin Portal</p>
        <h1 className="mt-2 text-2xl font-bold text-slate-800">Clinic Admin Login</h1>
        <p className="mt-1 text-sm text-slate-600">Login as doctor/clinic admin to manage patient requests and schedule.</p>

        <form onSubmit={handleLogin} className="mt-5 space-y-3">
          <label className="block rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2">
            <p className="mb-1 text-xs font-semibold text-slate-600">Admin Email</p>
            <div className="flex items-center gap-2">
              <FiMail className="text-violet-500" />
              <input
                type="email"
                defaultValue="admin@greenvalleyclinic.com"
                className="w-full bg-transparent text-sm text-slate-800 outline-none"
                required
              />
            </div>
          </label>

          <label className="block rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2">
            <p className="mb-1 text-xs font-semibold text-slate-600">Password</p>
            <div className="flex items-center gap-2">
              <FiLock className="text-violet-500" />
              <input
                type="password"
                defaultValue="12345678"
                className="w-full bg-transparent text-sm text-slate-800 outline-none"
                required
              />
            </div>
          </label>

          {/* TODO: backend data here */}
          {/* TODO: replace with API call */}
          {/* TODO: connect Supabase later */}
          <button
            type="submit"
            className="w-full rounded-2xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-700"
          >
            Login to Admin Portal
          </button>
        </form>

        <p className="mt-4 text-sm text-slate-600">
          New clinic?{' '}
          <Link to="/admin/register-clinic" className="font-semibold text-violet-600 underline underline-offset-2">
            Register clinic
          </Link>
        </p>
      </section>
    </main>
  )
}

export default AdminLoginPage
