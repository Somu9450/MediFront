import { FiLock, FiMail } from 'react-icons/fi'
import { useDispatch } from 'react-redux'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { loginAsDemo } from '../features/authSlice'

function LoginPage() {
  const dispatch = useDispatch()
  const location = useLocation()
  const navigate = useNavigate()

  const handleLogin = (event) => {
    event.preventDefault()
    dispatch(loginAsDemo())
    const nextPath = location.state?.from?.pathname || '/'
    navigate(nextPath, { replace: true })
  }

  return (
    <main className="grid min-h-screen place-items-center bg-gray-100 px-4 py-6">
      <section className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl sm:p-7">
        <p className="text-xs uppercase tracking-wide text-indigo-500">Patient Access</p>
        <h1 className="mt-2 text-2xl font-bold text-gray-800">Login</h1>
        <p className="mt-1 text-sm text-gray-600">Use demo login to continue booking flow.</p>

        <form onSubmit={handleLogin} className="mt-5 space-y-3">
          <label className="block rounded-2xl border border-gray-200 bg-gray-50 px-3 py-2">
            <p className="mb-1 text-xs font-semibold text-gray-600">Email</p>
            <div className="flex items-center gap-2">
              <FiMail className="text-indigo-500" />
              <input
                type="email"
                defaultValue="ritika@example.com"
                className="w-full bg-transparent text-sm text-gray-800 outline-none"
                required
              />
            </div>
          </label>

          <label className="block rounded-2xl border border-gray-200 bg-gray-50 px-3 py-2">
            <p className="mb-1 text-xs font-semibold text-gray-600">Password</p>
            <div className="flex items-center gap-2">
              <FiLock className="text-indigo-500" />
              <input type="password" defaultValue="12345678" className="w-full bg-transparent text-sm text-gray-800 outline-none" required />
            </div>
          </label>

          {/* TODO: replace with API call */}
          {/* TODO: connect Supabase later */}
          <button type="submit" className="w-full rounded-2xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700">
            Continue as Patient
          </button>
        </form>

        <p className="mt-4 text-sm text-gray-600">
          New user?{' '}
          <Link to="/signup" className="font-semibold text-indigo-600 underline underline-offset-2">
            Create account
          </Link>
        </p>
      </section>
    </main>
  )
}

export default LoginPage

