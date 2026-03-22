import { FiBell, FiLogOut, FiMenu } from 'react-icons/fi'
import { useDispatch, useSelector } from 'react-redux'
import { logoutAdmin } from '../../features/authSlice'

function AdminTopbar({ onMenuToggle }) {
  const dispatch = useDispatch()
  const admin = useSelector((state) => state.auth.admin)

  return (
    <header className="mb-4 rounded-3xl bg-white px-4 py-3 shadow-lg md:px-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onMenuToggle}
            className="grid h-10 w-10 place-items-center rounded-xl border border-gray-200 text-gray-600 md:hidden"
            aria-label="Open admin menu"
          >
            <FiMenu size={18} />
          </button>
          <div>
            <p className="text-lg font-semibold leading-5 text-gray-800">Clinic Admin</p>
            <p className="text-xs text-gray-500">{admin.clinicName}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-xl border border-gray-200 text-gray-500 transition hover:bg-gray-50"
            aria-label="Admin notifications"
          >
            <FiBell size={18} />
          </button>

          <button
            type="button"
            onClick={() => dispatch(logoutAdmin())}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700"
          >
            <FiLogOut size={14} /> Logout
          </button>
        </div>
      </div>
    </header>
  )
}

export default AdminTopbar
