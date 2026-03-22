import { Link } from 'react-router-dom'

function RegisterClinicPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-100 px-4 py-8">
      <section className="w-full max-w-xl rounded-3xl bg-white p-6 shadow-xl sm:p-7">
        <p className="text-xs uppercase tracking-wide text-violet-600">Admin Portal</p>
        <h1 className="mt-2 text-2xl font-bold text-slate-800">Register Clinic</h1>
        <p className="mt-2 text-sm text-slate-600">
          Clinic registration form will be implemented next as requested. For now, admin login is ready.
        </p>
        <div className="mt-5">
          <Link
            to="/admin/login"
            className="inline-flex rounded-2xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-700"
          >
            Go to Admin Login
          </Link>
        </div>
      </section>
    </main>
  )
}

export default RegisterClinicPage
