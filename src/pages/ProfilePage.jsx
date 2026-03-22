import { FiEdit2, FiMail, FiPhone, FiUser } from 'react-icons/fi'
import { useDispatch, useSelector } from 'react-redux'
import DashboardLayout from '../components/layout/DashboardLayout'
import { updateProfile } from '../features/authSlice'

function ProfilePage() {
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.auth)

  const handleSave = (event) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    dispatch(
      updateProfile({
        fullName: formData.get('fullName'),
        phone: formData.get('phone'),
        email: formData.get('email'),
      }),
    )
  }

  return (
    <DashboardLayout>
      <section className="rounded-3xl bg-white p-5 shadow-lg sm:p-6">
        <p className="text-xs uppercase tracking-wide text-indigo-500">My Profile</p>
        <h1 className="mt-1 text-2xl font-bold text-gray-800 sm:text-3xl">Patient details</h1>
      </section>

      <form onSubmit={handleSave} className="grid gap-3 rounded-3xl bg-white p-5 shadow-lg sm:max-w-2xl">
        <label className="rounded-2xl border border-gray-200 bg-gray-50 px-3 py-2">
          <p className="mb-1 text-xs font-semibold text-gray-600">Full Name</p>
          <p className="flex items-center gap-2">
            <FiUser className="text-indigo-500" />
            <input
              name="fullName"
              defaultValue={user.fullName}
              className="w-full bg-transparent text-sm text-gray-800 outline-none"
            />
          </p>
        </label>

        <label className="rounded-2xl border border-gray-200 bg-gray-50 px-3 py-2">
          <p className="mb-1 text-xs font-semibold text-gray-600">Phone</p>
          <p className="flex items-center gap-2">
            <FiPhone className="text-indigo-500" />
            <input name="phone" defaultValue={user.phone} className="w-full bg-transparent text-sm text-gray-800 outline-none" />
          </p>
        </label>

        <label className="rounded-2xl border border-gray-200 bg-gray-50 px-3 py-2">
          <p className="mb-1 text-xs font-semibold text-gray-600">Email</p>
          <p className="flex items-center gap-2">
            <FiMail className="text-indigo-500" />
            <input name="email" defaultValue={user.email} className="w-full bg-transparent text-sm text-gray-800 outline-none" />
          </p>
        </label>

        {/* TODO backend save */}
        {/* TODO: replace with API call */}
        {/* TODO: connect Supabase later */}
        <button
          type="submit"
          className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          <FiEdit2 size={15} /> Save changes
        </button>
      </form>
    </DashboardLayout>
  )
}

export default ProfilePage
