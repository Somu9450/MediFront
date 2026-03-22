import { FiActivity, FiArrowRight, FiCalendar, FiClock, FiMapPin } from 'react-icons/fi'
import { Link } from 'react-router-dom'

function RightPanel() {
  return (
    <aside className="space-y-4">
      <section className="rounded-2xl bg-white p-4 shadow-lg">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-gray-700">My Schedule</h3>
          <span className="text-xs text-gray-500">This week</span>
        </div>
        <div className="grid grid-cols-7 gap-2 text-center text-xs text-gray-500">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
            <p key={day}>{day}</p>
          ))}
          {[23, 24, 25, 26, 27, 28, 29].map((date) => (
            <p
              key={date}
              className={`rounded-lg py-2 font-semibold ${
                date === 26 ? 'bg-indigo-500 text-white' : 'bg-gray-50 text-gray-700'
              }`}
            >
              {date}
            </p>
          ))}
        </div>
      </section>

      <section className="rounded-2xl bg-white p-4 shadow-lg">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-gray-700">Upcoming Appointment</h3>
          <FiCalendar className="text-indigo-500" size={16} />
        </div>
        <div className="rounded-xl border border-indigo-100 bg-indigo-50 p-3 text-sm text-gray-700">
          <p className="font-semibold text-gray-800">Dr. Ananya Kapoor</p>
          <p className="mt-1 inline-flex items-center gap-1 text-xs">
            <FiClock size={13} /> 26 Mar 2026, 10:00 AM
          </p>
          <p className="mt-1 inline-flex items-center gap-1 text-xs">
            <FiMapPin size={13} /> Green Valley Multispeciality
          </p>
          <Link
            to="/appointments"
            className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600"
          >
            View all appointments <FiArrowRight size={13} />
          </Link>
        </div>
      </section>

      <section className="rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-500 p-4 text-white shadow-xl">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-sm font-semibold">Health Reminders</h3>
          <FiActivity size={16} />
        </div>
        <ul className="space-y-2 text-xs text-indigo-100">
          <li className="rounded-lg bg-white/10 px-3 py-2">Take medicine after breakfast</li>
          <li className="rounded-lg bg-white/10 px-3 py-2">Drink water every 2 hours</li>
          <li className="rounded-lg bg-white/10 px-3 py-2">Book your follow-up before weekend</li>
        </ul>
        <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
          <Link to="/assistant" className="rounded-lg bg-white px-2 py-2 text-center font-semibold text-indigo-700">
            Ask AI View
          </Link>
          <Link to="/search" className="rounded-lg border border-white/40 px-2 py-2 text-center font-semibold text-white">
            Find Doctor
          </Link>
        </div>
      </section>
    </aside>
  )
}

export default RightPanel
