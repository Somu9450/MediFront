import { useEffect, useMemo, useState } from 'react'
import { FiMapPin, FiSearch, FiStar } from 'react-icons/fi'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useSearchParams } from 'react-router-dom'
import Footer from '../components/Footer'
import DashboardLayout from '../components/layout/DashboardLayout'
import { doctorsData } from '../data/doctors'
import { setDoctorFilters } from '../features/doctorSlice'

const departmentOptions = ['All', 'Cardiology', 'Ortho', 'Gyano', 'Dental', 'General', 'Gastro', 'Skin', 'Pharmacy']

const departmentAliasMap = {
  General: ['Cardiology', 'Ortho', 'Gyano', 'Dental'],
  Gastro: ['Gyano'],
  Skin: ['Dental'],
  Pharmacy: ['Cardiology'],
}

const inferLocationFromCoords = (latitude, longitude) => {
  // TODO location API
  if (latitude >= 28.45 && latitude <= 28.7 && longitude >= 77.2 && longitude <= 77.45) {
    return { state: 'Uttar Pradesh', city: 'Noida' }
  }

  if (latitude >= 28.6 && latitude <= 28.75 && longitude >= 77.05 && longitude <= 77.28) {
    return { state: 'Delhi', city: 'New Delhi' }
  }

  return { state: 'Uttar Pradesh', city: 'Noida' }
}

function SearchPage() {
  const dispatch = useDispatch()
  const [searchParams] = useSearchParams()
  const stateFilters = useSelector((state) => state.doctors)
  const selectedLocation = useSelector((state) => state.health.selectedLocation)
  const requestedDepartment = searchParams.get('department') || 'All'

  const [query, setQuery] = useState(searchParams.get('query') || '')
  const [geoStatus, setGeoStatus] = useState(() =>
    navigator.geolocation
      ? 'Requesting location access...'
      : 'Location permission unavailable. Showing default city doctors.',
  )

  const allStates = useMemo(() => ['All', ...new Set(doctorsData.map((doctor) => doctor.state))], [])

  const cityOptions = useMemo(() => {
    const scopedDoctors =
      stateFilters.selectedState === 'All'
        ? doctorsData
        : doctorsData.filter((doctor) => doctor.state === stateFilters.selectedState)
    return ['All', ...new Set(scopedDoctors.map((doctor) => doctor.city))]
  }, [stateFilters.selectedState])

  useEffect(() => {
    const [cityPart, statePart] = selectedLocation.split(',').map((item) => item.trim())

    dispatch(
      setDoctorFilters({
        state: statePart || 'Uttar Pradesh',
        city: cityPart || 'Noida',
        department: requestedDepartment,
      }),
    )

    if (!navigator.geolocation) {
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const inferred = inferLocationFromCoords(position.coords.latitude, position.coords.longitude)
        dispatch(
          setDoctorFilters({
            state: inferred.state,
            city: inferred.city,
            department: requestedDepartment,
          }),
        )
        setGeoStatus(`Location detected: ${inferred.city}, ${inferred.state}`)
      },
      () => {
        setGeoStatus('Location denied. You can manually select state and city.')
      },
      { enableHighAccuracy: false, timeout: 6000 },
    )
  }, [dispatch, requestedDepartment, selectedLocation])

  const filteredDoctors = useMemo(() => {
    // TODO backend filter
    // TODO: backend data here
    // TODO: replace with API call
    // TODO: connect Supabase later
    return doctorsData.filter((doctor) => {
      const matchesQuery = doctor.name.toLowerCase().includes(query.toLowerCase().trim())
      const matchesState =
        stateFilters.selectedState === 'All' || doctor.state === stateFilters.selectedState
      const matchesCity = stateFilters.selectedCity === 'All' || doctor.city === stateFilters.selectedCity
      const mappedSpecialties = departmentAliasMap[stateFilters.selectedDepartment] || [stateFilters.selectedDepartment]
      const matchesDepartment =
        stateFilters.selectedDepartment === 'All' || mappedSpecialties.includes(doctor.specialty)
      return matchesQuery && matchesState && matchesCity && matchesDepartment
    })
  }, [query, stateFilters.selectedState, stateFilters.selectedCity, stateFilters.selectedDepartment])

  return (
    <DashboardLayout>

      <section className="glass-card mb-5 p-5 sm:p-6">
        <p className="text-xs uppercase tracking-wide text-indigo-700">Find My Doctor</p>
        <h1 className="mt-1 text-2xl font-bold text-indigo-900 sm:text-3xl">Search by name, location, and department</h1>
        <p className="mt-2 text-sm text-indigo-700">{geoStatus}</p>

        <div className="mt-4 grid gap-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <label className="flex items-center gap-2 rounded-2xl border border-indigo-200 bg-white p-2">
            <FiSearch className="ml-2 text-indigo-700" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="w-full bg-transparent text-sm text-indigo-900 outline-none"
              placeholder="Search doctor name"
              aria-label="Search by doctor name"
            />
          </label>

          <select
            value={stateFilters.selectedState}
            onChange={(event) =>
              dispatch(
                setDoctorFilters({
                  state: event.target.value,
                  city: 'All',
                  department: stateFilters.selectedDepartment,
                }),
              )
            }
            className="rounded-2xl border border-indigo-200 bg-white px-3 py-2 text-sm text-indigo-900 outline-none"
          >
            {allStates.map((stateName) => (
              <option key={stateName} value={stateName}>
                {stateName}
              </option>
            ))}
          </select>

          <select
            value={stateFilters.selectedCity}
            onChange={(event) =>
              dispatch(
                setDoctorFilters({
                  state: stateFilters.selectedState,
                  city: event.target.value,
                  department: stateFilters.selectedDepartment,
                }),
              )
            }
            className="rounded-2xl border border-indigo-200 bg-white px-3 py-2 text-sm text-indigo-900 outline-none"
          >
            {cityOptions.map((cityName) => (
              <option key={cityName} value={cityName}>
                {cityName}
              </option>
            ))}
          </select>

          <select
            value={stateFilters.selectedDepartment}
            onChange={(event) =>
              dispatch(
                setDoctorFilters({
                  state: stateFilters.selectedState,
                  city: stateFilters.selectedCity,
                  department: event.target.value,
                }),
              )
            }
            className="rounded-2xl border border-indigo-200 bg-white px-3 py-2 text-sm text-indigo-900 outline-none"
          >
            {departmentOptions.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>
        </div>
      </section>

      <section className="mb-4 flex items-center justify-between rounded-2xl border border-indigo-100 bg-white px-4 py-3">
        <p className="text-sm text-indigo-800">
          <span className="font-semibold text-indigo-900">{filteredDoctors.length}</span> doctors available
        </p>
        <p className="inline-flex items-center gap-1 text-xs font-medium text-indigo-700">
          <FiMapPin /> {stateFilters.selectedCity === 'All' ? 'All cities' : stateFilters.selectedCity}
        </p>
      </section>

      {filteredDoctors.length === 0 ? (
        <section className="glass-card mb-5 p-7 text-center">
          <h2 className="text-xl font-semibold text-indigo-900">No doctors found</h2>
          <p className="mt-2 text-sm text-indigo-700">Try changing city or department filters.</p>
        </section>
      ) : (
        <section className="mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredDoctors.map((doctor) => (
            <article key={doctor.id} className="overflow-hidden rounded-2xl border border-indigo-100 bg-white shadow-sm">
              <img src={doctor.image} alt={doctor.name} className="h-40 w-full object-cover" />
              <div className="space-y-2 p-4">
                <p className="text-base font-semibold text-indigo-900">{doctor.name}</p>
                <p className="text-sm text-indigo-700">{doctor.specialty}</p>
                <p className="text-xs text-indigo-700">
                  {doctor.clinic} - {doctor.city}, {doctor.state}
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs text-indigo-800">
                  <p className="inline-flex items-center gap-1">
                    <FiStar className="text-amber-500" /> {doctor.rating}
                  </p>
                  <p>Rs. {doctor.fees}</p>
                  <p>{doctor.experience}</p>
                  <p className="inline-flex items-center gap-1">
                    <FiMapPin /> {doctor.distance} km
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    to={`/doctor/${doctor.id}`}
                    className="rounded-xl border border-indigo-200 bg-white px-3 py-2 text-center text-sm font-semibold text-indigo-800"
                  >
                    View Profile
                  </Link>
                  <Link
                    to={`/booking/${doctor.id}`}
                    className="rounded-xl bg-indigo-700 px-3 py-2 text-center text-sm font-semibold text-white"
                  >
                    Book Appointment
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}

      <Footer />
    </DashboardLayout>
  )
}

export default SearchPage

