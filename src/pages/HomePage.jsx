import { useEffect, useState } from 'react'
import {FiActivity,FiArrowRight,FiDroplet,FiHeart,FiSearch,FiShield,FiSmile,FiStar,FiThermometer,FiUser,} from 'react-icons/fi'
import { FaTooth } from 'react-icons/fa'
import { GiMedicines, GiStomach } from 'react-icons/gi'
import { MdPregnantWoman } from 'react-icons/md'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import Footer from '../components/Footer'
import DashboardLayout from '../components/layout/DashboardLayout'
import { setDailyTip } from '../features/healthSlice'
import api from '../services/api'

const categories = [
  { name: 'Cardiology', icon: FiHeart },
  { name: 'Ortho', icon: FiActivity },
  { name: 'Gyano', icon: MdPregnantWoman },
  { name: 'Dental', icon: FaTooth },
  { name: 'General', icon: FiUser },
  { name: 'Gastro', icon: GiStomach },
  { name: 'Skin', icon: FiShield },
  { name: 'Pharmacy', icon: GiMedicines },
]

const nearbyDoctors = [
  {
    id: 1,
    name: 'Dr. Ananya Kapoor',
    specialty: 'Cardiologist',
    experience: '12 yrs',
    rating: '4.9',
    image:
      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 2,
    name: 'Dr. Rohan Sethi',
    specialty: 'Orthopedic Surgeon',
    experience: '10 yrs',
    rating: '4.8',
    image:
      'https://images.unsplash.com/photo-1612531386530-97286d97c2d2?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 3,
    name: 'Dr. Meera Bansal',
    specialty: 'Gynecologist',
    experience: '9 yrs',
    rating: '4.7',
    image:
      'https://images.unsplash.com/photo-1594824475317-6f2f4f9f4b2c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 4,
    name: 'Dr. Vivek Sharma',
    specialty: 'Dentist',
    experience: '8 yrs',
    rating: '4.8',
    image:
      'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=900&q=80',
  },
]

const topClinics = [
  {
    name: 'Green Valley Multispeciality',
    location: 'Sector 62, Noida',
    image:
      'https://images.unsplash.com/photo-1587351021759-3e566b3db4f1?auto=format&fit=crop&w=1100&q=80',
  },
  {
    name: 'CityCare Dental & Diagnostics',
    location: 'Indirapuram, Ghaziabad',
    image:
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1100&q=80',
  },
  {
    name: 'WellSpring Women Care Center',
    location: 'Raj Nagar Extension',
    image:
      'https://images.unsplash.com/photo-1666214280557-f1b5022eb634?auto=format&fit=crop&w=1100&q=80',
  },
]

const healthTips = [
  {
    title: 'Stay hydrated',
    body: 'Drink water at regular intervals to support blood flow and immunity.',
    icon: FiDroplet,
  },
  {
    title: 'Check BP regularly',
    body: 'Track blood pressure weekly to catch early signs of hypertension.',
    icon: FiThermometer,
  },
  {
    title: 'Move every hour',
    body: 'Short activity breaks reduce fatigue and improve circulation.',
    icon: FiActivity,
  },
]

const testimonials = [
  {
    name: 'Ritika S.',
    text: 'Booking a specialist took less than 2 minutes and follow-up reminders were very helpful.',
  },
  {
    name: 'Aditya M.',
    text: 'The nearby doctor suggestions were accurate, and I found an evening slot quickly.',
  },
  {
    name: 'Neha G.',
    text: 'Great clinic options with transparent ratings and clear contact details.',
  },
]

function HomePage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { selectedLocation, dailyTip } = useSelector((state) => state.health)
  const [searchQuery, setSearchQuery] = useState('')

  const submitFindDoctor = () => {
    const query = searchQuery.trim()
    navigate(query ? `/search?query=${encodeURIComponent(query)}` : '/search')
  }

  useEffect(() => {
    let mounted = true

    const loadDailyTip = async () => {
      try {
        const response = await api.get('/todos/1')
        if (mounted && response?.data?.title) {
          dispatch(setDailyTip(`Daily Advisory: ${response.data.title}.`))
        }
      } catch {
        // Preserve default tip when network call fails.
      }
    }

    loadDailyTip()

    return () => {
      mounted = false
    }
  }, [dispatch])

  return (
    <DashboardLayout>

      <section className="hero-blend glass-card mb-5 overflow-hidden px-5 py-6 text-white sm:px-6 sm:py-7">
        <div className="grid gap-6 lg:grid-cols-2">
          <div>
            <p className="chip inline-flex px-3 py-1 text-xs font-medium uppercase tracking-wide text-indigo-50/95">
              Healthcare near {selectedLocation}
            </p>
            <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              Your Health, Simplified
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-7 text-indigo-50 sm:text-base">
              Discover trusted doctors, compare clinics, and manage appointments in one visual,
              patient-friendly dashboard designed for everyday healthcare decisions.
            </p>

            <div className="mt-5 flex items-center gap-2 rounded-2xl bg-white/95 p-2 shadow-xl">
              <FiSearch className="ml-2 text-indigo-700" size={18} />
              <input
                type="text"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search doctors, clinics, specialties..."
                className="w-full bg-transparent text-sm text-indigo-900 outline-none"
                aria-label="Search doctors and clinics"
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    submitFindDoctor()
                  }
                }}
              />
              <button
                type="button"
                onClick={submitFindDoctor}
                className="rounded-xl bg-indigo-700 px-4 py-2 text-xs font-semibold text-white sm:text-sm"
              >
                Find My Doctor
              </button>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { label: 'Doctors Available', value: '150+' },
              { label: 'Clinics Nearby', value: '80+' },
              { label: 'Ratings Verified', value: '4.8/5' },
              { label: 'Avg. Booking Time', value: '90 sec' },
            ].map((item) => (
              <article key={item.label} className="rounded-2xl bg-white/20 p-4 backdrop-blur-sm">
                <div className="mb-2 inline-flex rounded-lg bg-white/25 p-2">
                  <FiSmile size={17} />
                </div>
                <p className="text-sm text-indigo-50">{item.label}</p>
                <p className="mt-1 text-2xl font-bold">{item.value}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="glass-card mb-5 p-5">
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 className="text-xl font-semibold text-indigo-900">Quick Categories</h2>
          <span className="chip px-3 py-1 text-xs text-indigo-800">Most booked</span>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.name}
              to={`/search?department=${encodeURIComponent(category.name)}`}
              className="rounded-2xl border border-indigo-100 bg-indigo-50/65 p-4 text-center transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="mx-auto mb-2 grid h-11 w-11 place-items-center rounded-xl bg-white text-indigo-700">
                <category.icon size={20} />
              </div>
              <p className="text-sm font-semibold text-indigo-900">{category.name}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="glass-card mb-5 p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-indigo-900">Nearby Doctors</h2>
          <Link to="/search" className="flex items-center gap-1 text-sm font-medium text-indigo-700">
            View all <FiArrowRight />
          </Link>
        </div>
        <div className="-mx-5 flex snap-x gap-4 overflow-x-auto px-5 pb-1">
          {nearbyDoctors.map((doctor) => (
            <article
              key={doctor.id}
              className="min-w-[250px] snap-start overflow-hidden rounded-2xl border border-indigo-100 bg-white shadow-sm transition hover:shadow-md sm:min-w-[280px]"
            >
              <Link to={`/doctor/${doctor.id}`} className="block">
                <img src={doctor.image} alt={doctor.name} className="h-40 w-full object-cover" />
                <div className="p-4">
                  <p className="text-base font-semibold text-indigo-900">{doctor.name}</p>
                  <p className="text-sm text-indigo-700">{doctor.specialty}</p>
                  <div className="mt-2 flex items-center justify-between text-xs text-indigo-700">
                    <span>{doctor.experience}</span>
                    <span className="flex items-center gap-1">
                      <FiStar size={13} /> {doctor.rating}
                    </span>
                  </div>
                </div>
              </Link>
              <div className="px-4 pb-4">
                <Link
                  to={`/booking/${doctor.id}`}
                  className="block rounded-xl bg-indigo-600 px-3 py-2 text-center text-sm font-semibold text-white transition hover:bg-indigo-700"
                >
                  Book Appointment
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mb-5 grid gap-5 lg:grid-cols-3">
        <article className="glass-card p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-indigo-900">Top Clinics</h2>
            <span className="chip px-3 py-1 text-xs text-indigo-800">Verified care centers</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {topClinics.map((clinic) => (
              <article key={clinic.name} className="overflow-hidden rounded-2xl border border-indigo-100 bg-white">
                <img src={clinic.image} alt={clinic.name} className="h-36 w-full object-cover" />
                <div className="p-3">
                  <p className="text-sm font-semibold text-indigo-900">{clinic.name}</p>
                  <p className="text-xs text-indigo-700">{clinic.location}</p>
                </div>
              </article>
            ))}
          </div>
        </article>

        <article className="glass-card p-5">
          <h2 className="text-xl font-semibold text-indigo-900">Health Tips</h2>
          <div className="mt-4 space-y-3">
            {healthTips.map((tip) => (
              <article key={tip.title} className="rounded-xl border border-indigo-100 bg-indigo-50/60 p-3">
                <p className="text-sm font-semibold text-indigo-900">
                  <tip.icon className="mr-2 inline text-indigo-700" />
                  {tip.title}
                </p>
                <p className="mt-1 text-xs leading-6 text-indigo-800">{tip.body}</p>
              </article>
            ))}
          </div>
          <p className="mt-4 rounded-xl bg-indigo-100/70 p-3 text-sm text-indigo-900">
            <FiShield className="mr-2 inline" /> {dailyTip}
          </p>
        </article>
      </section>

      <section className="glass-card mb-5 p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-indigo-900">Testimonials</h2>
          <span className="chip px-3 py-1 text-xs text-indigo-800">Patient stories</span>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {testimonials.map((item) => (
            <article key={item.name} className="rounded-2xl border border-indigo-100 bg-indigo-50/55 p-4">
              <div className="mb-3 text-indigo-600">
                <FiStar className="inline" /> <FiStar className="inline" /> <FiStar className="inline" />{' '}
                <FiStar className="inline" /> <FiStar className="inline" />
              </div>
              <p className="text-sm leading-7 text-indigo-900">&ldquo;{item.text}&rdquo;</p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-indigo-700">{item.name}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="hero-blend glass-card mb-5 p-6 text-white sm:p-7">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-wider text-indigo-100">Ready to consult?</p>
            <h2 className="mt-1 text-2xl font-bold sm:text-3xl">Book your appointment now</h2>
            <p className="mt-2 max-w-xl text-sm text-indigo-50 sm:text-base">
              Choose your specialty, compare nearby doctors, and lock your preferred slot instantly.
            </p>
          </div>
          <Link
            to="/search"
            className="rounded-xl bg-white px-5 py-3 text-center text-sm font-semibold text-indigo-900 sm:text-base"
          >
            Find My Doctor
          </Link>
        </div>
      </section>

      <Footer />
    </DashboardLayout>
  )
}

export default HomePage

