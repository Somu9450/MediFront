import { useState } from 'react'
import { FiLock, FiMail, FiPhone, FiUser } from 'react-icons/fi'
import { useDispatch } from 'react-redux'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { loginAsDemo } from '../features/authSlice'

function SignupPage() {
  const dispatch = useDispatch()
  const location = useLocation()
  const navigate = useNavigate()
  const [step, setStep] = useState('register')
  const [otp, setOtp] = useState('')
  const [formError, setFormError] = useState('')

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    sex: 'Female',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  })

  const handleSignup = (event) => {
    event.preventDefault()

    if (formData.password !== formData.confirmPassword) {
      setFormError('Password and confirm password should match.')
      return
    }

    setFormError('')
    setStep('otp')
  }

  const handleVerifyOtp = (event) => {
    event.preventDefault()

    if (otp !== '1234') {
      setFormError('Invalid OTP. Use 1234 for demo.')
      return
    }

    setFormError('')
    dispatch(loginAsDemo())
    const nextPath = location.state?.from?.pathname || '/'
    navigate(nextPath, { replace: true })
  }

  return (
    <main className="grid min-h-screen place-items-center bg-gray-100 px-4 py-6">
      <section className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl sm:p-7">
        <p className="text-xs uppercase tracking-wide text-indigo-500">Patient Registration</p>
        <h1 className="mt-2 text-2xl font-bold text-gray-800">
          {step === 'register' ? 'Create account' : 'OTP verification'}
        </h1>

        {step === 'register' ? (
          <form onSubmit={handleSignup} className="mt-5 space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block rounded-2xl border border-gray-200 bg-gray-50 px-3 py-2">
                <p className="mb-1 text-xs font-semibold text-gray-600">First Name</p>
                <div className="flex items-center gap-2">
                  <FiUser className="text-indigo-500" />
                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={(event) => setFormData((current) => ({ ...current, firstName: event.target.value }))}
                    className="w-full bg-transparent text-sm text-gray-800 outline-none"
                    required
                  />
                </div>
              </label>

              <label className="block rounded-2xl border border-gray-200 bg-gray-50 px-3 py-2">
                <p className="mb-1 text-xs font-semibold text-gray-600">Last Name</p>
                <div className="flex items-center gap-2">
                  <FiUser className="text-indigo-500" />
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(event) => setFormData((current) => ({ ...current, lastName: event.target.value }))}
                    className="w-full bg-transparent text-sm text-gray-800 outline-none"
                    required
                  />
                </div>
              </label>
            </div>

            <label className="block rounded-2xl border border-gray-200 bg-gray-50 px-3 py-2">
              <p className="mb-1 text-xs font-semibold text-gray-600">Sex</p>
              <select
                value={formData.sex}
                onChange={(event) => setFormData((current) => ({ ...current, sex: event.target.value }))}
                className="w-full bg-transparent text-sm text-gray-800 outline-none"
                required
              >
                <option>Female</option>
                <option>Male</option>
                <option>Other</option>
              </select>
            </label>

            <label className="block rounded-2xl border border-gray-200 bg-gray-50 px-3 py-2">
              <p className="mb-1 text-xs font-semibold text-gray-600">Email</p>
              <div className="flex items-center gap-2">
                <FiMail className="text-indigo-500" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(event) => setFormData((current) => ({ ...current, email: event.target.value }))}
                  className="w-full bg-transparent text-sm text-gray-800 outline-none"
                  required
                />
              </div>
            </label>

            <label className="block rounded-2xl border border-gray-200 bg-gray-50 px-3 py-2">
              <p className="mb-1 text-xs font-semibold text-gray-600">Phone Number</p>
              <div className="flex items-center gap-2">
                <FiPhone className="text-indigo-500" />
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(event) => setFormData((current) => ({ ...current, phone: event.target.value }))}
                  className="w-full bg-transparent text-sm text-gray-800 outline-none"
                  required
                />
              </div>
            </label>

            <label className="block rounded-2xl border border-gray-200 bg-gray-50 px-3 py-2">
              <p className="mb-1 text-xs font-semibold text-gray-600">Password</p>
              <div className="flex items-center gap-2">
                <FiLock className="text-indigo-500" />
                <input
                  type="password"
                  value={formData.password}
                  onChange={(event) => setFormData((current) => ({ ...current, password: event.target.value }))}
                  className="w-full bg-transparent text-sm text-gray-800 outline-none"
                  required
                />
              </div>
            </label>

            <label className="block rounded-2xl border border-gray-200 bg-gray-50 px-3 py-2">
              <p className="mb-1 text-xs font-semibold text-gray-600">Confirm Password</p>
              <div className="flex items-center gap-2">
                <FiLock className="text-indigo-500" />
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(event) =>
                    setFormData((current) => ({ ...current, confirmPassword: event.target.value }))
                  }
                  className="w-full bg-transparent text-sm text-gray-800 outline-none"
                  required
                />
              </div>
            </label>

            {/* TODO: backend data here */}
            {/* TODO: replace with API call */}
            {/* TODO: connect Supabase later */}
            <button
              type="submit"
              className="w-full rounded-2xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              Sign Up
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="mt-5 space-y-3">
            <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-3 text-sm text-indigo-700">
              Enter the OTP sent to {formData.phone || formData.email}. For now use demo OTP: <span className="font-semibold">1234</span>
            </div>

            <label className="block rounded-2xl border border-gray-200 bg-gray-50 px-3 py-2">
              <p className="mb-1 text-xs font-semibold text-gray-600">OTP</p>
              <input
                type="text"
                value={otp}
                onChange={(event) => setOtp(event.target.value.replace(/\D/g, '').slice(0, 4))}
                className="w-full bg-transparent text-sm tracking-[0.3em] text-gray-800 outline-none"
                placeholder="_ _ _ _"
                required
              />
            </label>

            {/* TODO: replace with backend OTP verification */}
            <button
              type="submit"
              className="w-full rounded-2xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              Verify OTP and Continue
            </button>

            <button
              type="button"
              onClick={() => {
                setStep('register')
                setFormError('')
              }}
              className="w-full rounded-2xl border border-indigo-200 bg-white px-4 py-2 text-sm font-semibold text-indigo-700"
            >
              Edit Details
            </button>
          </form>
        )}

        {formError && <p className="mt-3 text-sm font-medium text-rose-600">{formError}</p>}

        <p className="mt-4 text-sm text-gray-600">
          Already registered?{' '}
          <Link to="/login" className="font-semibold text-indigo-600 underline underline-offset-2">
            Login
          </Link>
        </p>
      </section>
    </main>
  )
}

export default SignupPage

