'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react'
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameDay,
  isToday,
  addMonths,
  subMonths,
  getDay,
  isSunday,
} from 'date-fns'

const TIME_SLOTS = [
  '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM',
  '1:00 PM', '2:00 PM', '3:00 PM',  '4:00 PM', '5:00 PM',
]

/** Deterministic "booked" marker — never random so it's stable on re-render */
function isSlotBooked(date, time) {
  const hash = (date.getDate() * 7 + date.getMonth() * 31 + time.charCodeAt(0)) % 4
  return hash === 0
}

function isDayAvailable(date) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  return d > today && !isSunday(date)
}

const DAY_HEADERS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

export default function StepAppointment({ data, onChange }) {
  const [currentMonth, setCurrentMonth] = useState(new Date())

  const selectedDate = data.date ? new Date(data.date) : null
  const selectedTime = data.time  || null

  const calendarDays = useMemo(() => {
    const start  = startOfMonth(currentMonth)
    const end    = endOfMonth(currentMonth)
    const days   = eachDayOfInterval({ start, end })
    const prefix = Array(getDay(start)).fill(null) // Sunday-aligned padding
    return [...prefix, ...days]
  }, [currentMonth])

  function handleDayClick(day) {
    if (!isDayAvailable(day)) return
    onChange({ date: day.toISOString(), time: null })
  }

  function handleTimeClick(time) {
    if (!selectedDate || isSlotBooked(selectedDate, time)) return
    onChange({ time })
  }

  return (
    <div className="space-y-8">

      {/* ── Calendar ── */}
      <div>
        <h3 className="font-serif text-xl text-stone-700 mb-1">Choose a date</h3>
        <p className="font-sans text-sm text-stone-400 mb-5">Available Monday – Saturday</p>

        <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden">

          {/* Month nav */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-stone-100">
            <button
              onClick={() => setCurrentMonth((m) => subMonths(m, 1))}
              className="p-2 hover:bg-sage-50 rounded-xl transition-colors"
              aria-label="Previous month"
            >
              <ChevronLeft size={18} className="text-stone-500" />
            </button>
            <span className="font-serif text-base font-semibold text-stone-700">
              {format(currentMonth, 'MMMM yyyy')}
            </span>
            <button
              onClick={() => setCurrentMonth((m) => addMonths(m, 1))}
              className="p-2 hover:bg-sage-50 rounded-xl transition-colors"
              aria-label="Next month"
            >
              <ChevronRight size={18} className="text-stone-500" />
            </button>
          </div>

          {/* Day headers */}
          <div className="grid grid-cols-7 border-b border-stone-100">
            {DAY_HEADERS.map((d) => (
              <div
                key={d}
                className={`py-2.5 text-center font-sans text-xs font-medium ${
                  d === 'Su' ? 'text-stone-300' : 'text-stone-400'
                }`}
              >
                {d}
              </div>
            ))}
          </div>

          {/* Days */}
          <div className="grid grid-cols-7 gap-px p-3">
            {calendarDays.map((day, i) => {
              if (!day) return <div key={`pad-${i}`} />

              const available = isDayAvailable(day)
              const active    = selectedDate && isSameDay(day, selectedDate)
              const today     = isToday(day)
              const sunday    = isSunday(day)

              return (
                <button
                  key={day.toISOString()}
                  onClick={() => handleDayClick(day)}
                  disabled={!available}
                  className={[
                    'aspect-square flex items-center justify-center rounded-xl font-sans text-sm transition-all',
                    active    ? 'bg-sage-600 text-white font-semibold shadow-md' : '',
                    !active && today   ? 'ring-1 ring-sage-400 text-sage-600 font-semibold' : '',
                    !active && available && !today ? 'hover:bg-sage-50 text-stone-700 cursor-pointer' : '',
                    !available ? 'text-stone-300 cursor-not-allowed' : '',
                    sunday && !active ? 'text-stone-200' : '',
                  ].join(' ')}
                >
                  {format(day, 'd')}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* ── Time Slots ── */}
      <AnimatePresence>
        {selectedDate && (
          <motion.div
            key="slots"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0  }}
            exit={{   opacity: 0, y: 18  }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Clock size={16} strokeWidth={1.5} className="text-sage-500" />
              <h3 className="font-serif text-xl text-stone-700">
                Times for{' '}
                <span className="text-sage-600">{format(selectedDate, 'EEE, MMM d')}</span>
              </h3>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {TIME_SLOTS.map((time) => {
                const booked = isSlotBooked(selectedDate, time)
                const active = selectedTime === time
                return (
                  <motion.button
                    key={time}
                    onClick={() => handleTimeClick(time)}
                    disabled={booked}
                    whileTap={!booked ? { scale: 0.95 } : {}}
                    className={[
                      'py-3 px-2 text-center rounded-xl font-sans text-sm transition-all',
                      active  ? 'bg-sage-600 text-white font-semibold shadow-md' : '',
                      booked  ? 'bg-stone-100 text-stone-300 cursor-not-allowed line-through' : '',
                      !active && !booked
                        ? 'bg-white border border-stone-200 text-stone-700 hover:border-sage-400 hover:text-sage-700'
                        : '',
                    ].join(' ')}
                  >
                    {time}
                  </motion.button>
                )
              })}
            </div>

            <p className="font-sans text-xs text-stone-400 mt-3 text-center">
              Strikethrough slots are already booked
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
