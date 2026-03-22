import { FaClinicMedical } from 'react-icons/fa'
import { FiBell, FiChevronDown, FiMapPin, FiMenu, FiUser } from 'react-icons/fi'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { logout } from '../features/authSlice'
import { setLocation } from '../features/healthSlice'

function Navbar({ onMenuToggle }) {
  const dispatch = useDispatch()
  const { selectedLocation, locations } = useSelector((state) => state.health)
  const { isAuthenticated, user } = useSelector((state) => state.auth)

  return (
    <header className="mb-4 rounded-3xl bg-white px-4 py-3 shadow-lg md:px-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onMenuToggle}
            className="grid h-10 w-10 place-items-center rounded-xl border border-gray-200 text-gray-600 md:hidden"
            aria-label="Open menu"
          >
            <FiMenu size={18} />
          </button>

          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-indigo-100 text-indigo-600">
            <FaClinicMedical size={20} />
          </div>
          <div className="hidden sm:block">
            <p className="text-lg font-semibold leading-5 text-gray-800">MediPulse Care</p>
            <p className="text-xs text-gray-500">Medical Dashboard</p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/admin/login"
            className="hidden rounded-xl border border-violet-200 bg-violet-50 px-3 py-2 text-xs font-semibold text-violet-700 transition hover:bg-violet-100 md:block"
          >
            Admin Login
          </Link>

          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-xl border border-gray-200 text-gray-500 transition hover:bg-gray-50"
            aria-label="Notifications"
          >
            <FiBell size={18} />
          </button>

          <label className="hidden items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-700 md:flex">
            <FiMapPin className="text-indigo-600" />
            <select
              className="bg-transparent pr-2 outline-none"
              value={selectedLocation}
              onChange={(event) => dispatch(setLocation(event.target.value))}
              aria-label="Select location"
            >
              {locations.map((location) => (
                <option key={location} value={location}>
                  {location}
                </option>
              ))}
            </select>
            <FiChevronDown className="text-gray-500" />
          </label>

          {isAuthenticated ? (
            <div className="flex items-center gap-2">
              <Link
                to="/profile"
                className="grid h-10 w-10 place-items-center rounded-full bg-indigo-100 text-indigo-600"
                aria-label="Open profile"
              >
                <FiUser size={18} />
              </Link>
              <button
                type="button"
                onClick={() => dispatch(logout())}
                className="hidden rounded-xl bg-indigo-600 px-3 py-2 text-xs font-semibold text-white sm:block"
              >
                {user.fullName.split(' ')[0]}
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700"
            >
              Login
            </Link>
          )}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 lg:hidden">
        <Link
          to="/admin/login"
          className="rounded-full border border-violet-200 bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700"
        >
          Admin Login
        </Link>
        <Link
          to="/search"
          className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700"
        >
          Find My Doctor
        </Link>
        <Link
          to="/assistant"
          className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700"
        >
          AI View
        </Link>
        {isAuthenticated && (
          <Link
            to="/appointments"
            className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700"
          >
            My Appointments
          </Link>
        )}
      </div>
    </header>
  )
}

export default Navbar
