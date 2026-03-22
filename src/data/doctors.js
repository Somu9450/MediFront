const baseDoctorsData = [
  {
    id: 1,
    name: 'Dr. Ananya Kapoor',
    specialty: 'Cardiology',
    rating: 4.9,
    experience: '12 years',
    education: 'MBBS, MD (Cardiology), AIIMS Delhi',
    languages: ['English', 'Hindi', 'Punjabi'],
    fees: 900,
    distance: 1.8,
    clinic: 'Green Valley Multispeciality',
    image:
      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=80',
    banner:
      'https://images.unsplash.com/photo-1516549655669-df22a6b45d4d?auto=format&fit=crop&w=1400&q=80',
    about:
      'Dr. Ananya Kapoor focuses on preventive cardiology, heart rhythm management, and long-term lifestyle coaching. Her treatment plans combine evidence-led medication strategy with practical daily recovery goals for each patient.',
    clinicImages: [
      'https://images.unsplash.com/photo-1587351021759-3e566b3db4f1?auto=format&fit=crop&w=1100&q=80',
      'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1100&q=80',
      'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1100&q=80',
    ],
    reviews: [
      {
        patient: 'Ritika S.',
        rating: 5,
        text: 'She explained every test in simple language and helped me improve my daily routine.',
      },
      {
        patient: 'Vivek M.',
        rating: 5,
        text: 'Very structured follow-up plan. Appointment started on time and felt reassuring.',
      },
      {
        patient: 'Sonal P.',
        rating: 4,
        text: 'Clinic team is supportive and reports are delivered quickly in app.',
      },
    ],
    slots: ['10:00 AM', '11:30 AM', '01:00 PM', '04:15 PM', '06:30 PM'],
  },
  {
    id: 2,
    name: 'Dr. Rohan Sethi',
    specialty: 'Ortho',
    rating: 4.8,
    experience: '10 years',
    education: 'MBBS, MS (Orthopedics), KGMU Lucknow',
    languages: ['English', 'Hindi'],
    fees: 800,
    distance: 2.4,
    clinic: 'Motion Plus Ortho Center',
    image:
      'https://images.unsplash.com/photo-1612531386530-97286d97c2d2?auto=format&fit=crop&w=900&q=80',
    banner:
      'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=1400&q=80',
    about:
      'Dr. Rohan Sethi specializes in sports injuries, ligament rehabilitation, and post-fracture mobility care with patient-first rehab planning.',
    clinicImages: [
      'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1100&q=80',
      'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1100&q=80',
      'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1100&q=80',
    ],
    reviews: [
      { patient: 'Aman B.', rating: 5, text: 'Excellent for knee pain treatment and exercise guidance.' },
      { patient: 'Neha T.', rating: 4, text: 'Clear diagnosis and realistic recovery timeline.' },
    ],
    slots: ['09:30 AM', '12:00 PM', '03:30 PM', '07:00 PM'],
  },
  {
    id: 3,
    name: 'Dr. Meera Bansal',
    specialty: 'Gyano',
    rating: 4.7,
    experience: '9 years',
    education: 'MBBS, DGO, Lady Hardinge Medical College',
    languages: ['English', 'Hindi', 'Bengali'],
    fees: 700,
    distance: 3.1,
    clinic: 'WellSpring Women Care',
    image:
      'https://images.unsplash.com/photo-1594824475317-6f2f4f9f4b2c?auto=format&fit=crop&w=900&q=80',
    banner:
      'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1400&q=80',
    about:
      'Dr. Meera Bansal supports women through preventive screenings, prenatal counseling, and hormonal wellness programs.',
    clinicImages: [
      'https://images.unsplash.com/photo-1666214280557-f1b5022eb634?auto=format&fit=crop&w=1100&q=80',
      'https://images.unsplash.com/photo-1579684385152-2eec4e7a0eb0?auto=format&fit=crop&w=1100&q=80',
      'https://images.unsplash.com/photo-1666214276664-595e334a8798?auto=format&fit=crop&w=1100&q=80',
    ],
    reviews: [
      { patient: 'Kriti R.', rating: 5, text: 'Very kind and explains treatment options clearly.' },
      { patient: 'Ira D.', rating: 4, text: 'Helpful team and smooth appointment booking.' },
    ],
    slots: ['10:30 AM', '01:30 PM', '05:00 PM'],
  },
  {
    id: 4,
    name: 'Dr. Vivek Sharma',
    specialty: 'Dental',
    rating: 4.8,
    experience: '8 years',
    education: 'BDS, MDS (Prosthodontics), Manipal University',
    languages: ['English', 'Hindi'],
    fees: 600,
    distance: 1.2,
    clinic: 'CityCare Dental Hub',
    image:
      'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=900&q=80',
    banner:
      'https://images.unsplash.com/photo-1588776814546-daab30f310ce?auto=format&fit=crop&w=1400&q=80',
    about:
      'Dr. Vivek Sharma is known for smile design, painless root canal treatment, and preventive oral health planning.',
    clinicImages: [
      'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1100&q=80',
      'https://images.unsplash.com/photo-1606813902527-4f8f6f95f59a?auto=format&fit=crop&w=1100&q=80',
      'https://images.unsplash.com/photo-1580281657527-47f249e8f4df?auto=format&fit=crop&w=1100&q=80',
    ],
    reviews: [
      { patient: 'Rohan G.', rating: 5, text: 'Procedure was smooth, quick, and very comfortable.' },
      { patient: 'Maya S.', rating: 4, text: 'Clinic hygiene and staff support are excellent.' },
    ],
    slots: ['09:00 AM', '11:00 AM', '02:30 PM', '06:00 PM'],
  },
  {
    id: 5,
    name: 'Dr. Isha Rao',
    specialty: 'Cardiology',
    rating: 4.6,
    experience: '7 years',
    education: 'MBBS, DNB (Cardiology), PGI Chandigarh',
    languages: ['English', 'Hindi', 'Marathi'],
    fees: 500,
    distance: 4.2,
    clinic: 'Pulse Heart Institute',
    image:
      'https://images.unsplash.com/photo-1651008376595-8e573ff95f85?auto=format&fit=crop&w=900&q=80',
    banner:
      'https://images.unsplash.com/photo-1486825586573-7131f7991bdd?auto=format&fit=crop&w=1400&q=80',
    about:
      'Dr. Isha Rao handles early heart risk assessment and chronic disease management through data-backed treatment planning.',
    clinicImages: [
      'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1100&q=80',
      'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1100&q=80',
      'https://images.unsplash.com/photo-1583912267550-df7f48c0f6f4?auto=format&fit=crop&w=1100&q=80',
    ],
    reviews: [
      { patient: 'Anuj T.', rating: 4, text: 'Good consultation and practical diet advice.' },
    ],
    slots: ['12:30 PM', '03:00 PM', '05:45 PM'],
  },
  {
    id: 6,
    name: 'Dr. Kunal Arora',
    specialty: 'Ortho',
    rating: 4.5,
    experience: '11 years',
    education: 'MBBS, MS (Orthopedics), AFMC Pune',
    languages: ['English', 'Hindi'],
    fees: 1000,
    distance: 5.3,
    clinic: 'Prime Bone & Joint Clinic',
    image:
      'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=900&q=80',
    banner:
      'https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&w=1400&q=80',
    about:
      'Dr. Kunal Arora consults on complex trauma, spine pain, and movement recovery with structured physical therapy support.',
    clinicImages: [
      'https://images.unsplash.com/photo-1666214280445-fd2bbf15f5f0?auto=format&fit=crop&w=1100&q=80',
      'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1100&q=80',
      'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1100&q=80',
    ],
    reviews: [
      { patient: 'Gaurav R.', rating: 5, text: 'Clear rehab strategy after shoulder injury.' },
    ],
    slots: ['10:00 AM', '12:45 PM', '04:00 PM'],
  },
  {
    id: 7,
    name: 'Dr. Neha Trivedi',
    specialty: 'Dental',
    rating: 4.9,
    experience: '6 years',
    education: 'BDS, MDS (Conservative Dentistry), BHU',
    languages: ['English', 'Hindi', 'Gujarati'],
    fees: 550,
    distance: 2.7,
    clinic: 'BrightSmile Dental Lounge',
    image:
      'https://images.unsplash.com/photo-1606813902758-e8a8358733d4?auto=format&fit=crop&w=900&q=80',
    banner:
      'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=80',
    about:
      'Dr. Neha Trivedi provides restorative care and preventive oral consultations with family-focused treatment plans.',
    clinicImages: [
      'https://images.unsplash.com/photo-1606813902527-4f8f6f95f59a?auto=format&fit=crop&w=1100&q=80',
      'https://images.unsplash.com/photo-1580281657527-47f249e8f4df?auto=format&fit=crop&w=1100&q=80',
      'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1100&q=80',
    ],
    reviews: [
      { patient: 'Sana L.', rating: 5, text: 'Wonderful with first-time patients and detailed after-care tips.' },
    ],
    slots: ['09:15 AM', '11:45 AM', '03:15 PM', '06:45 PM'],
  },
  {
    id: 8,
    name: 'Dr. Priya Menon',
    specialty: 'Gyano',
    rating: 4.8,
    experience: '13 years',
    education: 'MBBS, MD (Obstetrics & Gynecology), CMC Vellore',
    languages: ['English', 'Hindi', 'Malayalam'],
    fees: 1200,
    distance: 3.8,
    clinic: 'Mother & Care Specialists',
    image:
      'https://images.unsplash.com/photo-1666214276664-595e334a8798?auto=format&fit=crop&w=900&q=80',
    banner:
      'https://images.unsplash.com/photo-1581595219315-a187dd40c322?auto=format&fit=crop&w=1400&q=80',
    about:
      'Dr. Priya Menon offers maternity planning, adolescent health support, and high-risk pregnancy consultations.',
    clinicImages: [
      'https://images.unsplash.com/photo-1666214280557-f1b5022eb634?auto=format&fit=crop&w=1100&q=80',
      'https://images.unsplash.com/photo-1579684385152-2eec4e7a0eb0?auto=format&fit=crop&w=1100&q=80',
      'https://images.unsplash.com/photo-1666214276664-595e334a8798?auto=format&fit=crop&w=1100&q=80',
    ],
    reviews: [
      { patient: 'Mitali V.', rating: 5, text: 'Extremely patient and clear throughout my prenatal care plan.' },
    ],
    slots: ['10:45 AM', '01:15 PM', '05:30 PM'],
  },
]

const doctorLocationMeta = {
  1: { state: 'Uttar Pradesh', city: 'Noida', district: 'Gautam Buddha Nagar' },
  2: { state: 'Uttar Pradesh', city: 'Ghaziabad', district: 'Ghaziabad' },
  3: { state: 'Uttar Pradesh', city: 'Ghaziabad', district: 'Ghaziabad' },
  4: { state: 'Delhi', city: 'New Delhi', district: 'South Delhi' },
  5: { state: 'Delhi', city: 'New Delhi', district: 'Central Delhi' },
  6: { state: 'Uttar Pradesh', city: 'Noida', district: 'Gautam Buddha Nagar' },
  7: { state: 'Uttar Pradesh', city: 'Noida', district: 'Gautam Buddha Nagar' },
  8: { state: 'Delhi', city: 'New Delhi', district: 'South Delhi' },
}

const doctorSlotMeta = {
  1: {
    slotPolicy: {
      startTime: '09:30',
      endTime: '13:30',
      baseUnavailable: ['11:00 AM'],
      unavailableByWeekday: { 0: ['10:30 AM'], 3: ['12:30 PM'] },
    },
  },
  2: {
    slotPolicy: {
      startTime: '10:00',
      endTime: '16:00',
      baseUnavailable: ['12:00 PM'],
      unavailableByWeekday: { 2: ['03:00 PM'], 5: ['10:30 AM'] },
    },
  },
  3: {
    slotPolicy: {
      startTime: '08:30',
      endTime: '12:30',
      baseUnavailable: ['09:30 AM'],
      unavailableByWeekday: { 1: ['11:30 AM'], 4: ['10:00 AM'] },
    },
  },
  4: {
    slotPolicy: {
      startTime: '11:00',
      endTime: '17:00',
      baseUnavailable: ['01:00 PM'],
      unavailableByWeekday: { 2: ['04:00 PM'], 6: ['11:30 AM'] },
    },
  },
  5: {
    slotPolicy: {
      startTime: '10:30',
      endTime: '14:30',
      baseUnavailable: ['12:30 PM'],
      unavailableByWeekday: { 0: ['01:30 PM'], 3: ['11:30 AM'] },
    },
  },
  6: {
    slotPolicy: {
      startTime: '09:00',
      endTime: '15:00',
      baseUnavailable: ['12:00 PM'],
      unavailableByWeekday: { 1: ['02:00 PM'], 4: ['10:00 AM'] },
    },
  },
  7: {
    slotPolicy: {
      startTime: '12:00',
      endTime: '18:00',
      baseUnavailable: ['03:00 PM'],
      unavailableByWeekday: { 2: ['12:30 PM'], 5: ['05:30 PM'] },
    },
  },
  8: {
    slotPolicy: {
      startTime: '09:30',
      endTime: '14:30',
      baseUnavailable: ['11:30 AM'],
      unavailableByWeekday: { 1: ['01:00 PM'], 6: ['10:00 AM'] },
    },
  },
}

// TODO: backend data here
// TODO: replace with API call
// TODO: connect Supabase later
export const doctorsData = baseDoctorsData.map((doctor) => ({
  ...doctor,
  ...doctorLocationMeta[doctor.id],
  ...doctorSlotMeta[doctor.id],
}))
