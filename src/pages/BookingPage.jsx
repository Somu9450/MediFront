import { useMemo, useState } from 'react'
import { FiCalendar, FiCheckCircle, FiClock, FiCreditCard, FiMapPin, FiShield, FiStar } from 'react-icons/fi'
import { useDispatch, useSelector } from 'react-redux'
import { Navigate, useParams, useSearchParams } from 'react-router-dom'
import Footer from '../components/Footer'
import DashboardLayout from '../components/layout/DashboardLayout'
import { addAppointment } from '../features/appointmentSlice'
import { doctorsData } from '../data/doctors'
import { getDoctorDaySlots } from '../utils/slotUtils'

const paymentModes = [
  { id: 'upi', name: 'UPI', details: 'Google Pay, PhonePe, Paytm' },
  { id: 'card', name: 'Card', details: 'Credit / Debit card' },
  { id: 'cash', name: 'Pay at Clinic', details: 'Cash or card at reception' },
]

function BookingPage() {
  const dispatch = useDispatch()
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const { isAuthenticated, user } = useSelector((state) => state.auth)
  const doctor = doctorsData.find((item) => item.id === Number(id))

  const today = useMemo(() => new Date().toISOString().split('T')[0], [])
  const preselectedSlot = searchParams.get('slot')
  const preselectedDate = searchParams.get('date')
  const initialDate = preselectedDate || today

  const [selectedDate, setSelectedDate] = useState(initialDate)
  const [selectedSlot, setSelectedSlot] = useState(() => {
    if (!doctor) {
      return ''
    }

    const initialSlots = getDoctorDaySlots(doctor, initialDate)
    const hasPreselected =
      preselectedDate === initialDate &&
      initialSlots.some((slot) => slot.available && slot.label === preselectedSlot)

    if (hasPreselected) {
      return preselectedSlot
    }

    return initialSlots.find((slot) => slot.available)?.label || ''
  })
  const [selectedPayment, setSelectedPayment] = useState(paymentModes[0].id)
  const [bookingType, setBookingType] = useState('self')
  const [selfForm, setSelfForm] = useState({
    fullName: user.fullName || '',
    age: user.age ? String(user.age) : '',
    sex: user.gender || 'Female',
    phone: user.phone || '',
    address: '',
    symptom: '',
    currentMedication: '',
    allergies: '',
    notes: '',
  })
  const [friendForm, setFriendForm] = useState({
    fullName: '',
    age: '',
    sex: 'Female',
    phone: '',
    address: '',
    symptom: '',
    currentMedication: '',
    allergies: '',
    notes: '',
  })
  const [showConfirmation, setShowConfirmation] = useState(false)

  const daySlots = useMemo(() => (doctor ? getDoctorDaySlots(doctor, selectedDate) : []), [doctor, selectedDate])

  const handleDateChange = (nextDate) => {
    setSelectedDate(nextDate)

    if (!doctor) {
      setSelectedSlot('')
      return
    }

    const nextSlots = getDoctorDaySlots(doctor, nextDate)
    const nextDefaultSlot = nextSlots.find((slot) => slot.available)?.label || ''
    setSelectedSlot(nextDefaultSlot)
  }

  if (!doctor) {
    return <Navigate to="/search" replace />
  }

  const selectedPaymentName = paymentModes.find((mode) => mode.id === selectedPayment)?.name

  const activePatient = bookingType === 'self' ? selfForm : friendForm
  const activePatientName = activePatient.fullName.trim()

  const isPatientDetailsComplete =
    activePatient.fullName.trim() &&
    activePatient.age.trim() &&
    activePatient.sex.trim() &&
    activePatient.phone.trim() &&
    activePatient.address.trim()

  const handleConfirm = () => {
    if (!isPatientDetailsComplete) {
      return
    }

    const slotOrder = Math.max(0, daySlots.findIndex((slot) => slot.label === selectedSlot))
    const bookingId = `APT-${String(doctor.id * 100 + slotOrder + 1).padStart(6, '0')}`
    dispatch(
      addAppointment({
        id: bookingId,
        patientName: activePatientName,
        patientDetails: activePatient,
        doctorName: doctor.name,
        clinicName: doctor.clinic,
        date: selectedDate,
        time: selectedSlot,
        status: 'Confirmed',
        bookingType,
        accountId: user.id,
      }),
    )

    // TODO: backend data here
    // TODO: replace with API call
    // TODO: connect Supabase later
    setShowConfirmation(true)
  }

  return (
    <DashboardLayout>

      <section className="glass-card mb-5 overflow-hidden p-5 sm:p-6">
        <p className="text-xs uppercase tracking-wide text-indigo-700">Complete your booking</p>
        <h1 className="mt-1 text-2xl font-bold text-indigo-900 sm:text-3xl">Appointment Checkout</h1>

        <article className="mt-4 rounded-2xl border border-indigo-100 bg-white p-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <img src={doctor.image} alt={doctor.name} className="h-24 w-24 rounded-2xl object-cover" />
            <div className="flex-1">
              <p className="text-lg font-semibold text-indigo-900">{doctor.name}</p>
              <p className="text-sm text-indigo-700">{doctor.specialty}</p>
              <div className="mt-2 grid gap-2 text-xs text-indigo-800 sm:grid-cols-2">
                <p className="inline-flex items-center gap-1">
                  <FiStar className="text-amber-500" /> {doctor.rating} rating
                </p>
                <p className="inline-flex items-center gap-1">
                  <FiClock /> {doctor.experience}
                </p>
                <p className="inline-flex items-center gap-1">
                  <FiMapPin /> {doctor.clinic}
                </p>
                <p className="inline-flex items-center gap-1">
                  <FiCreditCard /> Fees Rs. {doctor.fees}
                </p>
              </div>
            </div>
          </div>
        </article>
      </section>

      {!isAuthenticated ? (
        <section className="glass-card mb-5 p-5 sm:p-6">
          <h2 className="text-xl font-semibold text-indigo-900">Patient registration required</h2>
          <p className="mt-2 text-sm text-indigo-700">
            You can view doctors without login, but appointment booking needs a patient account.
          </p>
          <div className="mt-4 rounded-xl border border-indigo-100 bg-indigo-50/60 p-4 text-sm text-indigo-800">
            {/* TODO: backend data here */}
            {/* TODO: replace with API call */}
            {/* TODO: connect Supabase later */}
            <p className="font-semibold">Next step</p>
            <p className="mt-1">Login or create account to continue with booking details.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a href="/login" className="rounded-xl bg-indigo-700 px-4 py-2 font-semibold text-white">
                Login
              </a>
              <a href="/signup" className="rounded-xl border border-indigo-200 bg-white px-4 py-2 font-semibold text-indigo-800">
                Register
              </a>
            </div>
          </div>
        </section>
      ) : (
        <section className="mb-5 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
          <article className="glass-card p-5">
            <h2 className="text-xl font-semibold text-indigo-900">Patient Details</h2>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setBookingType('self')}
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  bookingType === 'self' ? 'bg-indigo-700 text-white' : 'bg-white text-indigo-800'
                }`}
              >
                Book for Myself
              </button>
              <button
                type="button"
                onClick={() => setBookingType('friend')}
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  bookingType === 'friend' ? 'bg-indigo-700 text-white' : 'bg-white text-indigo-800'
                }`}
              >
                Book for a Friend
              </button>
            </div>

            <div className="mt-4 grid gap-3 rounded-2xl border border-indigo-100 bg-white p-4 sm:grid-cols-2">
              <label className="text-sm text-indigo-800 sm:col-span-2">
                <p className="mb-1 font-semibold text-indigo-900">
                  {bookingType === 'self' ? 'Patient Name' : 'Friend Name'} <span className="text-rose-500">*</span>
                </p>
                <input
                  type="text"
                  value={activePatient.fullName}
                  onChange={(event) =>
                    bookingType === 'self'
                      ? setSelfForm((current) => ({ ...current, fullName: event.target.value }))
                      : setFriendForm((current) => ({ ...current, fullName: event.target.value }))
                  }
                  className="w-full rounded-xl border border-indigo-200 px-3 py-2 outline-none"
                  required
                />
              </label>

              <label className="text-sm text-indigo-800">
                <p className="mb-1 font-semibold text-indigo-900">Age <span className="text-rose-500">*</span></p>
                <input
                  type="number"
                  min="1"
                  value={activePatient.age}
                  onChange={(event) =>
                    bookingType === 'self'
                      ? setSelfForm((current) => ({ ...current, age: event.target.value }))
                      : setFriendForm((current) => ({ ...current, age: event.target.value }))
                  }
                  className="w-full rounded-xl border border-indigo-200 px-3 py-2 outline-none"
                  required
                />
              </label>

              <label className="text-sm text-indigo-800">
                <p className="mb-1 font-semibold text-indigo-900">Sex <span className="text-rose-500">*</span></p>
                <select
                  value={activePatient.sex}
                  onChange={(event) =>
                    bookingType === 'self'
                      ? setSelfForm((current) => ({ ...current, sex: event.target.value }))
                      : setFriendForm((current) => ({ ...current, sex: event.target.value }))
                  }
                  className="w-full rounded-xl border border-indigo-200 px-3 py-2 outline-none"
                  required
                >
                  <option>Female</option>
                  <option>Male</option>
                  <option>Other</option>
                </select>
              </label>

              <label className="text-sm text-indigo-800">
                <p className="mb-1 font-semibold text-indigo-900">Phone Number <span className="text-rose-500">*</span></p>
                <input
                  type="tel"
                  value={activePatient.phone}
                  onChange={(event) =>
                    bookingType === 'self'
                      ? setSelfForm((current) => ({ ...current, phone: event.target.value }))
                      : setFriendForm((current) => ({ ...current, phone: event.target.value }))
                  }
                  className="w-full rounded-xl border border-indigo-200 px-3 py-2 outline-none"
                  required
                />
              </label>

              <label className="text-sm text-indigo-800 sm:col-span-2">
                <p className="mb-1 font-semibold text-indigo-900">Address <span className="text-rose-500">*</span></p>
                <textarea
                  rows="2"
                  value={activePatient.address}
                  onChange={(event) =>
                    bookingType === 'self'
                      ? setSelfForm((current) => ({ ...current, address: event.target.value }))
                      : setFriendForm((current) => ({ ...current, address: event.target.value }))
                  }
                  className="w-full rounded-xl border border-indigo-200 px-3 py-2 outline-none"
                  required
                />
              </label>

              <label className="text-sm text-indigo-800 sm:col-span-2">
                <p className="mb-1 font-semibold text-indigo-900">Disease / Symptoms (Optional)</p>
                <textarea
                  rows="2"
                  value={activePatient.symptom}
                  onChange={(event) =>
                    bookingType === 'self'
                      ? setSelfForm((current) => ({ ...current, symptom: event.target.value }))
                      : setFriendForm((current) => ({ ...current, symptom: event.target.value }))
                  }
                  placeholder="Ex: fever since 2 days, knee pain, headache"
                  className="w-full rounded-xl border border-indigo-200 px-3 py-2 outline-none"
                />
              </label>

              <label className="text-sm text-indigo-800 sm:col-span-2">
                <p className="mb-1 font-semibold text-indigo-900">Current Medication (Optional)</p>
                <textarea
                  rows="2"
                  value={activePatient.currentMedication}
                  onChange={(event) =>
                    bookingType === 'self'
                      ? setSelfForm((current) => ({ ...current, currentMedication: event.target.value }))
                      : setFriendForm((current) => ({ ...current, currentMedication: event.target.value }))
                  }
                  placeholder="List medicines and dosage if any"
                  className="w-full rounded-xl border border-indigo-200 px-3 py-2 outline-none"
                />
              </label>

              <label className="text-sm text-indigo-800">
                <p className="mb-1 font-semibold text-indigo-900">Allergies (Optional)</p>
                <input
                  type="text"
                  value={activePatient.allergies}
                  onChange={(event) =>
                    bookingType === 'self'
                      ? setSelfForm((current) => ({ ...current, allergies: event.target.value }))
                      : setFriendForm((current) => ({ ...current, allergies: event.target.value }))
                  }
                  placeholder="Ex: Penicillin"
                  className="w-full rounded-xl border border-indigo-200 px-3 py-2 outline-none"
                />
              </label>

              <label className="text-sm text-indigo-800">
                <p className="mb-1 font-semibold text-indigo-900">Additional Notes (Optional)</p>
                <input
                  type="text"
                  value={activePatient.notes}
                  onChange={(event) =>
                    bookingType === 'self'
                      ? setSelfForm((current) => ({ ...current, notes: event.target.value }))
                      : setFriendForm((current) => ({ ...current, notes: event.target.value }))
                  }
                  placeholder="Anything the doctor should know"
                  className="w-full rounded-xl border border-indigo-200 px-3 py-2 outline-none"
                />
              </label>
            </div>

            <p className="mt-3 text-xs text-indigo-700">
              Fields marked with <span className="text-rose-500">*</span> are compulsory for booking.
            </p>
          </article>

          <article className="glass-card p-5">
            <h2 className="text-xl font-semibold text-indigo-900">Select Date & Slot</h2>

            <label className="mt-4 block rounded-2xl border border-indigo-100 bg-white p-3">
              <p className="mb-2 text-sm font-medium text-indigo-800">Consultation Date</p>
              <div className="flex items-center gap-2 rounded-xl border border-indigo-200 px-3 py-2">
                <FiCalendar className="text-indigo-700" />
                <input
                  type="date"
                  min={today}
                  value={selectedDate}
                  onChange={(event) => handleDateChange(event.target.value)}
                  className="w-full bg-transparent text-sm text-indigo-900 outline-none"
                />
              </div>
            </label>

            <div className="mt-4">
                  <p className="mb-2 text-sm font-medium text-indigo-800">Available Slots (30 min intervals)</p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {daySlots.map((slot) => {
                  const isActive = selectedSlot === slot.label
                  return (
                    <button
                      key={`${selectedDate}-${slot.label}`}
                      type="button"
                      disabled={!slot.available}
                      onClick={() => setSelectedSlot(slot.label)}
                      className={`rounded-xl border px-3 py-2 text-sm font-semibold transition ${
                        !slot.available
                          ? 'cursor-not-allowed border-rose-200 bg-rose-100/70 text-rose-600/80'
                          : isActive
                          ? 'border-indigo-700 bg-indigo-700 text-white shadow-md'
                          : 'border-indigo-200 bg-white text-indigo-800 hover:bg-indigo-50'
                      }`}
                    >
                      {slot.label}
                    </button>
                  )
                })}
              </div>
            </div>
          </article>
        </section>
      )}

      <section className="mb-5 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
        <article className="glass-card p-5">
          <h2 className="text-xl font-semibold text-indigo-900">Payment (Placeholder)</h2>
          <p className="mt-1 text-sm text-indigo-700">
            UI only for now. Final payment flow will be connected after backend APIs are ready.
          </p>

          <div className="mt-4 space-y-3">
            {paymentModes.map((mode) => {
              const active = selectedPayment === mode.id
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setSelectedPayment(mode.id)}
                  className={`w-full rounded-xl border p-3 text-left transition ${
                    active
                      ? 'border-indigo-700 bg-indigo-50 shadow-sm'
                      : 'border-indigo-100 bg-white hover:bg-indigo-50/50'
                  }`}
                >
                  <p className="text-sm font-semibold text-indigo-900">{mode.name}</p>
                  <p className="text-xs text-indigo-700">{mode.details}</p>
                </button>
              )
            })}
          </div>

          <div className="mt-5 rounded-xl border border-indigo-100 bg-indigo-50/60 p-3 text-sm text-indigo-800">
            <p className="flex items-center gap-2">
              <FiShield /> Your booking details are protected with secure encryption.
            </p>
          </div>
        </article>
      </section>

      <section className="glass-card mb-5 p-5">
        <h2 className="text-xl font-semibold text-indigo-900">Booking Summary</h2>
        <div className="mt-3 grid gap-3 text-sm text-indigo-800 sm:grid-cols-2">
          <p>Patient: {activePatientName || 'Select patient details'}</p>
          <p>Sex: {activePatient.sex || 'Not provided'}</p>
          <p>Phone: {activePatient.phone || 'Not provided'}</p>
          <p>Date: {selectedDate}</p>
          <p>Time: {selectedSlot}</p>
          <p>Doctor: {doctor.name}</p>
          <p>Payment Mode: {selectedPaymentName}</p>
        </div>
      </section>

      <button
        type="button"
        disabled={!isAuthenticated || !isPatientDetailsComplete}
        onClick={handleConfirm}
        className="fixed bottom-4 left-4 right-4 z-30 rounded-2xl bg-indigo-700 px-4 py-3 text-sm font-semibold text-white shadow-xl transition hover:bg-indigo-800 disabled:cursor-not-allowed disabled:bg-indigo-400 lg:static lg:w-full"
      >
        Confirm Appointment
      </button>

      {showConfirmation && (
        <div className="fixed inset-0 z-40 grid place-items-center bg-indigo-950/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <p className="inline-flex items-center gap-2 text-indigo-700">
              <FiCheckCircle /> Booking confirmed
            </p>
            <h3 className="mt-2 text-xl font-semibold text-indigo-900">Your slot is reserved</h3>
            <p className="mt-2 text-sm text-indigo-700">
              {doctor.name} on {selectedDate} at {selectedSlot}. Payment method: {selectedPaymentName}.
            </p>
            <div className="mt-5 flex gap-2">
              <button
                type="button"
                onClick={() => setShowConfirmation(false)}
                className="w-full rounded-xl border border-indigo-200 px-4 py-2 text-sm font-semibold text-indigo-700"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => setShowConfirmation(false)}
                className="w-full rounded-xl bg-indigo-700 px-4 py-2 text-sm font-semibold text-white"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </DashboardLayout>
  )
}

export default BookingPage

