const toMinutes = (value) => {
  const [hours, minutes] = value.split(':').map(Number)
  return hours * 60 + minutes
}

const toLabel = (totalMinutes) => {
  const hours24 = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60
  const suffix = hours24 >= 12 ? 'PM' : 'AM'
  const hours12 = hours24 % 12 || 12
  return `${String(hours12).padStart(2, '0')}:${String(minutes).padStart(2, '0')} ${suffix}`
}

export const getWeekDates = (baseDate = new Date()) => {
  const start = new Date(baseDate)
  const weekday = start.getDay()
  const distanceToMonday = (weekday + 6) % 7
  start.setDate(start.getDate() - distanceToMonday)

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(start)
    date.setDate(start.getDate() + index)
    const iso = date.toISOString().slice(0, 10)
    return {
      iso,
      dayShort: date.toLocaleDateString('en-US', { weekday: 'short' }),
      dayNumber: date.getDate(),
    }
  })
}

export const getDoctorDaySlots = (doctor, isoDate) => {
  const slotPolicy = doctor.slotPolicy || { startTime: '09:00', endTime: '12:00', baseUnavailable: [] }
  const startMinutes = toMinutes(slotPolicy.startTime)
  const endMinutes = toMinutes(slotPolicy.endTime)

  const intervals = []
  for (let cursor = startMinutes; cursor < endMinutes; cursor += 30) {
    intervals.push(cursor)
  }

  const date = new Date(isoDate)
  const weekday = String(date.getDay())

  const generatedUnavailable = intervals
    .filter((_, index) => (index + doctor.id + Number(weekday)) % 6 === 0)
    .slice(0, 2)
    .map((minutes) => toLabel(minutes))

  const blocked = new Set([
    ...(slotPolicy.baseUnavailable || []),
    ...(slotPolicy.unavailableByWeekday?.[weekday] || []),
    ...generatedUnavailable,
  ])

  return intervals.map((minutes) => {
    const label = toLabel(minutes)
    return {
      label,
      available: !blocked.has(label),
    }
  })
}
