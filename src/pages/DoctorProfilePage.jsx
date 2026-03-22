import { useMemo, useState } from 'react'
import { FiCalendar, FiClock, FiGlobe, FiMapPin, FiStar } from 'react-icons/fi'
import { Link, Navigate, useParams } from 'react-router-dom'
import Footer from '../components/Footer'
import DashboardLayout from '../components/layout/DashboardLayout'
import { doctorsData } from '../data/doctors'
import { getDoctorDaySlots, getWeekDates } from '../utils/slotUtils'

function DoctorProfilePage() {
  const { id } = useParams()
  const doctor = doctorsData.find((item) => item.id === Number(id))
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().slice(0, 10))

  const weekDates = useMemo(() => getWeekDates(new Date(selectedDate)), [selectedDate])
  const daySlots = useMemo(() => getDoctorDaySlots(doctor, selectedDate), [doctor, selectedDate])

  if (!doctor) {
    return <Navigate to="/search" replace />
  }

  return (
    <DashboardLayout>

      <section className="glass-card mb-5 overflow-hidden">
        <div className="relative h-44 sm:h-56 lg:h-72">
          <img src={doctor.banner} alt={`${doctor.name} clinic`} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/80 via-indigo-800/50 to-transparent" />
          <div className="absolute bottom-0 left-0 p-5 text-white sm:p-7">
            <p className="text-xs uppercase tracking-wider text-indigo-100">Doctor Profile</p>
            <h1 className="mt-1 text-2xl font-bold sm:text-3xl lg:text-4xl">{doctor.name}</h1>
            <p className="mt-1 text-sm text-indigo-50 sm:text-base">{doctor.specialty}</p>
          </div>
        </div>
      </section>

      <section className="mb-5 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
        <article className="glass-card p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <img src={doctor.image} alt={doctor.name} className="h-24 w-24 rounded-2xl object-cover" />
            <div>
              <p className="text-xl font-semibold text-indigo-900">{doctor.name}</p>
              <p className="text-sm text-indigo-700">{doctor.specialty}</p>
              <p className="mt-2 inline-flex items-center gap-1 text-sm text-indigo-800">
                <FiStar className="text-amber-500" /> {doctor.rating} rating
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-indigo-100 bg-indigo-50/60 p-3">
              <p className="text-xs uppercase tracking-wide text-indigo-700">Experience</p>
              <p className="mt-1 text-sm font-semibold text-indigo-900">{doctor.experience}</p>
            </div>
            <div className="rounded-xl border border-indigo-100 bg-indigo-50/60 p-3 sm:col-span-2">
              <p className="text-xs uppercase tracking-wide text-indigo-700">Education</p>
              <p className="mt-1 text-sm font-semibold text-indigo-900">{doctor.education}</p>
            </div>
            <div className="rounded-xl border border-indigo-100 bg-indigo-50/60 p-3 sm:col-span-3">
              <p className="text-xs uppercase tracking-wide text-indigo-700">Languages</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {doctor.languages.map((language) => (
                  <span key={language} className="chip px-3 py-1 text-xs text-indigo-800">
                    <FiGlobe className="mr-1 inline" /> {language}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </article>

        <article className="glass-card p-5">
          <p className="text-xs uppercase tracking-wide text-indigo-700">Consultation Info</p>
          <p className="mt-2 text-xl font-semibold text-indigo-900">{doctor.clinic}</p>
          <p className="mt-2 inline-flex items-center gap-1 text-sm text-indigo-700">
            <FiMapPin /> {doctor.distance} km away
          </p>
          <p className="mt-1 inline-flex items-center gap-1 text-sm text-indigo-700">
            <FiClock /> Fees Rs. {doctor.fees}
          </p>

          <Link
            to={`/booking/${doctor.id}`}
            className="mt-5 block w-full rounded-xl bg-indigo-700 px-4 py-3 text-center text-sm font-semibold text-white"
          >
            Book Appointment
          </Link>
        </article>
      </section>

      <section className="glass-card mb-5 p-5">
        <h2 className="text-xl font-semibold text-indigo-900">About Doctor</h2>
        <p className="mt-3 text-sm leading-7 text-indigo-800">{doctor.about}</p>
        <p className="mt-3 text-sm leading-7 text-indigo-800">
          Patients consult for preventive guidance, diagnosis planning, and follow-up support.
          Treatment decisions are explained in clear language with personalized care goals.
        </p>
      </section>

      <section className="glass-card mb-5 p-5">
        <h2 className="text-xl font-semibold text-indigo-900">Clinic Images</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {doctor.clinicImages.map((imageUrl, index) => (
            <img
              key={`${doctor.id}-clinic-${index}`}
              src={imageUrl}
              alt={`${doctor.clinic} ${index + 1}`}
              className="h-44 w-full rounded-2xl object-cover"
            />
          ))}
        </div>
      </section>

      <section className="mb-5 grid gap-5 lg:grid-cols-[1fr_1.2fr]">
        <article className="glass-card p-5">
          <h2 className="text-xl font-semibold text-indigo-900">Available Slots</h2>
          <p className="mt-1 text-sm text-indigo-700">
            Select a date and view 30-minute slots. Green means available, red means unavailable.
          </p>

          <div className="mt-3 rounded-2xl border border-indigo-100 bg-white p-3">
            <p className="mb-2 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-indigo-700">
              <FiCalendar size={14} /> This Week
            </p>
            <div className="grid grid-cols-7 gap-2">
              {weekDates.map((item) => {
                const active = item.iso === selectedDate
                return (
                  <button
                    key={item.iso}
                    type="button"
                    onClick={() => setSelectedDate(item.iso)}
                    className={`rounded-xl border px-1 py-2 text-center text-xs transition ${
                      active
                        ? 'border-indigo-600 bg-indigo-600 text-white'
                        : 'border-indigo-100 bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
                    }`}
                  >
                    <p>{item.dayShort}</p>
                    <p className="mt-0.5 text-sm font-semibold">{item.dayNumber}</p>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2">
            {daySlots.map((slot) =>
              slot.available ? (
                <Link
                  key={`${selectedDate}-${slot.label}`}
                  to={`/booking/${doctor.id}?slot=${encodeURIComponent(slot.label)}&date=${selectedDate}`}
                  className="rounded-xl border border-emerald-300 bg-emerald-100 px-3 py-2 text-center text-sm font-semibold text-emerald-800 transition hover:bg-emerald-200"
                >
                  {slot.label}
                </Link>
              ) : (
                <span
                  key={`${selectedDate}-${slot.label}`}
                  className="cursor-not-allowed rounded-xl border border-rose-200 bg-rose-100/70 px-3 py-2 text-center text-sm font-semibold text-rose-600/80"
                >
                  {slot.label}
                </span>
              ),
            )}
          </div>

          <p className="mt-3 text-xs text-indigo-700">
            {/* TODO: replace with backend date-wise slot availability */}
            {/* TODO: connect Supabase later */}
            Slot start/end times and availability will come from backend doctor data.
          </p>
        </article>

        <article className="glass-card p-5">
          <h2 className="text-xl font-semibold text-indigo-900">Reviews</h2>
          <div className="mt-4 space-y-3">
            {doctor.reviews.map((review, index) => (
              <div key={`${review.patient}-${index}`} className="rounded-xl border border-indigo-100 bg-indigo-50/55 p-3">
                <p className="text-sm font-semibold text-indigo-900">{review.patient}</p>
                <p className="mt-1 text-xs text-amber-600">{'★'.repeat(review.rating)}</p>
                <p className="mt-2 text-sm leading-6 text-indigo-800">{review.text}</p>
              </div>
            ))}
          </div>
        </article>
      </section>

      <Link
        to={`/booking/${doctor.id}`}
        className="fixed bottom-4 left-4 right-4 z-30 rounded-2xl bg-indigo-700 px-4 py-3 text-center text-sm font-semibold text-white shadow-xl lg:hidden"
      >
        Book Appointment
      </Link>

      <Footer />
    </DashboardLayout>
  )
}

export default DoctorProfilePage

