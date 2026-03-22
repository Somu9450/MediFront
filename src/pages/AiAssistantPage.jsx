import { useEffect, useMemo, useRef, useState } from 'react'
import { FiGlobe, FiMessageCircle, FiPaperclip, FiSend, FiStar } from 'react-icons/fi'
import { useDispatch, useSelector } from 'react-redux'
import Footer from '../components/Footer'
import DashboardLayout from '../components/layout/DashboardLayout'
import { doctorsData } from '../data/doctors'
import { setAiLanguage } from '../features/uiSlice'

const storageKey = 'medi-ai-history'
const languageOptions = ['English', 'Hindi', 'Hinglish']

const defaultHistory = [
  {
    date: new Date().toISOString().slice(0, 10),
    messages: [
      {
        id: 1,
        role: 'assistant',
        text: 'Share your symptoms and duration. I can help suggest if doctor consultation is needed.',
        department: 'General Medicine',
        needsDoctor: 'Depends on severity',
        urgency: 'Moderate',
      },
    ],
  },
]

const resolveSymptom = (inputText) => {
  const normalized = inputText.toLowerCase()
  if (normalized.includes('fever') || normalized.includes('bukhar')) {
    return {
      department: 'General Medicine',
      needsDoctor: 'Yes',
      urgency: 'Moderate',
      doctors: doctorsData.filter((doctor) => doctor.specialty === 'Cardiology').slice(0, 2),
    }
  }

  if (normalized.includes('tooth') || normalized.includes('dant')) {
    return {
      department: 'Dental',
      needsDoctor: 'Yes',
      urgency: 'Low',
      doctors: doctorsData.filter((doctor) => doctor.specialty === 'Dental').slice(0, 2),
    }
  }

  if (normalized.includes('preg') || normalized.includes('period')) {
    return {
      department: 'Gyano',
      needsDoctor: 'Yes',
      urgency: 'Moderate',
      doctors: doctorsData.filter((doctor) => doctor.specialty === 'Gyano').slice(0, 2),
    }
  }

  return {
    department: 'General Medicine',
    needsDoctor: 'Maybe',
    urgency: 'Low',
    doctors: doctorsData.slice(0, 2),
  }
}

const languagePrefix = {
  English: 'Guidance',
  Hindi: 'Salah',
  Hinglish: 'Advice',
}

function AiAssistantPage() {
  const dispatch = useDispatch()
  const fileInputRef = useRef(null)
  const messageIdRef = useRef(100)
  const selectedAiLanguage = useSelector((state) => state.ui.selectedAiLanguage)

  const [histories, setHistories] = useState(() => {
    const raw = window.localStorage.getItem(storageKey)
    if (!raw) {
      return defaultHistory
    }

    try {
      const parsed = JSON.parse(raw)
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : defaultHistory
    } catch {
      return defaultHistory
    }
  })
  const [activeDate, setActiveDate] = useState(() => histories[0]?.date || new Date().toISOString().slice(0, 10))
  const [input, setInput] = useState('')
  const [attachedFiles, setAttachedFiles] = useState([])

  useEffect(() => {
    // TODO backend chat history
    // TODO: replace with API call
    // TODO: connect Supabase later
    window.localStorage.setItem(storageKey, JSON.stringify(histories))
  }, [histories])

  const currentConversation = useMemo(
    () => histories.find((item) => item.date === activeDate) || histories[0],
    [activeDate, histories],
  )

  const sendMessage = () => {
    const messageText = input.trim()
    if (!messageText && attachedFiles.length === 0) {
      return
    }

    const symptom = resolveSymptom(messageText)
    const nextMessageId = () => {
      const nextId = messageIdRef.current
      messageIdRef.current += 1
      return nextId
    }

    const nextMessages = [
      ...currentConversation.messages,
      {
        id: nextMessageId(),
        role: 'user',
        text: messageText || 'Uploaded medical file',
        attachments: attachedFiles.map((item) => item.name),
      },
      {
        id: nextMessageId(),
        role: 'assistant',
        text: `${languagePrefix[selectedAiLanguage]}: Please monitor symptoms and consult ${symptom.department} if discomfort continues.`,
        department: symptom.department,
        needsDoctor: symptom.needsDoctor,
        urgency: symptom.urgency,
        doctors: symptom.doctors,
      },
    ]

    const today = new Date().toISOString().slice(0, 10)
    const dateIndex = histories.findIndex((item) => item.date === today)
    if (dateIndex === -1) {
      setHistories([{ date: today, messages: nextMessages }, ...histories])
      setActiveDate(today)
    } else {
      const updated = histories.map((item, index) =>
        index === dateIndex ? { ...item, messages: nextMessages } : item,
      )
      setHistories(updated)
    }

    setInput('')
    setAttachedFiles([])
  }

  return (
    <DashboardLayout>

      <section className="hero-blend glass-card mb-5 px-5 py-6 text-white sm:px-6">
        <p className="text-xs uppercase tracking-wide text-indigo-100">AI View</p>
        <h1 className="mt-2 text-2xl font-bold sm:text-3xl">Multilingual Symptom Guide</h1>
        <p className="mt-2 max-w-2xl text-sm text-indigo-50">
          Hindi, English, or Hinglish input is supported. AI output language follows your selected preference.
        </p>
      </section>

      <section className="mb-5 grid gap-5 lg:grid-cols-[260px_1fr]">
        <aside className="glass-card p-4">
          <p className="mb-2 text-sm font-semibold text-indigo-900">Chat History (Date-wise)</p>
          <div className="space-y-2">
            {histories.map((item) => (
              <button
                key={item.date}
                type="button"
                onClick={() => setActiveDate(item.date)}
                className={`w-full rounded-xl border px-3 py-2 text-left text-sm ${
                  activeDate === item.date
                    ? 'border-indigo-700 bg-indigo-100 text-indigo-900'
                    : 'border-indigo-100 bg-white text-indigo-800'
                }`}
              >
                {item.date}
              </button>
            ))}
          </div>
        </aside>

        <article className="glass-card p-4 sm:p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-semibold text-indigo-900">Conversation - {activeDate}</p>
            <label className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-white px-3 py-2 text-sm text-indigo-900">
              <FiGlobe className="text-indigo-700" />
              <select
                value={selectedAiLanguage}
                onChange={(event) => dispatch(setAiLanguage(event.target.value))}
                className="bg-transparent outline-none"
              >
                {languageOptions.map((language) => (
                  <option key={language}>{language}</option>
                ))}
              </select>
            </label>
          </div>

          <div className="max-h-[420px] space-y-3 overflow-y-auto rounded-2xl border border-indigo-100 bg-white p-3">
            {currentConversation.messages.map((message) => (
              <div key={message.id}>
                <div className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[92%] rounded-2xl px-4 py-3 text-sm leading-6 sm:max-w-[80%] ${
                      message.role === 'user'
                        ? 'rounded-br-md bg-indigo-700 text-white'
                        : 'rounded-bl-md bg-indigo-50 text-indigo-900'
                    }`}
                  >
                    {message.text}
                    {Array.isArray(message.attachments) && message.attachments.length > 0 && (
                      <p className="mt-2 text-xs opacity-90">Attachments: {message.attachments.join(', ')}</p>
                    )}
                  </div>
                </div>

                {message.role === 'assistant' && (
                  <div className="mt-2 rounded-xl border border-indigo-100 bg-indigo-50/60 p-3 text-xs text-indigo-900">
                    <p>
                      <span className="font-semibold">Urgency:</span> {message.urgency}
                    </p>
                    <p>
                      <span className="font-semibold">Need Doctor:</span> {message.needsDoctor}
                    </p>
                    <p>
                      <span className="font-semibold">Suggested Department:</span> {message.department}
                    </p>
                    <p className="mt-1 text-[11px] text-indigo-700">
                      This is guidance only and not a medical diagnosis.
                    </p>

                    {Array.isArray(message.doctors) && message.doctors.length > 0 && (
                      <div className="mt-2 grid gap-2 sm:grid-cols-2">
                        {message.doctors.map((doctor) => (
                          <article key={`${message.id}-${doctor.id}`} className="rounded-xl border border-indigo-100 bg-white p-2">
                            <p className="text-sm font-semibold text-indigo-900">{doctor.name}</p>
                            <p className="text-xs text-indigo-700">{doctor.specialty}</p>
                            <p className="mt-1 inline-flex items-center gap-1 text-xs text-amber-600">
                              <FiStar size={12} /> {doctor.rating}
                            </p>
                          </article>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-2xl border border-indigo-200 bg-white p-2">
            <div className="mb-2 flex flex-wrap gap-2">
              {attachedFiles.map((file) => (
                <span key={file.name} className="rounded-full bg-indigo-100 px-3 py-1 text-xs text-indigo-900">
                  {file.name}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <FiMessageCircle className="ml-2 text-indigo-700" />
              <input
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Type symptoms in Hindi, English, or Hinglish"
                className="w-full bg-transparent text-sm text-indigo-900 outline-none"
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    sendMessage()
                  }
                }}
              />

              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                multiple
                accept="image/*,.pdf"
                onChange={(event) => {
                  const files = Array.from(event.target.files || [])
                  setAttachedFiles(files)
                }}
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="rounded-xl border border-indigo-200 px-3 py-2 text-indigo-700"
                aria-label="Attach report or image"
              >
                <FiPaperclip size={14} />
              </button>

              <button
                type="button"
                onClick={sendMessage}
                className="rounded-xl bg-indigo-700 px-4 py-2 text-sm font-semibold text-white"
              >
                <span className="inline-flex items-center gap-1">
                  Send <FiSend size={14} />
                </span>
              </button>
            </div>
            <p className="mt-2 text-xs text-indigo-700">
              {/* TODO connect OpenRouter */}
              {/* TODO backend chat history */}
              {/* TODO connect Cloudinary later */}
              Attach reports or injury images for AI-assisted guidance.
            </p>
          </div>
        </article>
      </section>

      <Footer />
    </DashboardLayout>
  )
}

export default AiAssistantPage

