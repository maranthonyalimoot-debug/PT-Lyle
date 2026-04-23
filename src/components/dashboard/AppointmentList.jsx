'use client'

import { format, parseISO } from 'date-fns'
import { Calendar, MapPin, CheckCircle, Clock, XCircle } from 'lucide-react'

const STATUS = {
  confirmed:       { label: 'Confirmed',       cls: 'bg-emerald-50 text-emerald-700', Icon: CheckCircle },
  pending_payment: { label: 'Awaiting Payment', cls: 'bg-amber-50   text-amber-700',   Icon: Clock       },
  completed:       { label: 'Completed',        cls: 'bg-stone-100  text-stone-500',   Icon: CheckCircle },
  cancelled:       { label: 'Cancelled',        cls: 'bg-red-50     text-red-500',     Icon: XCircle     },
}

function Card({ appt }) {
  const cfg     = STATUS[appt.status] ?? STATUS.pending_payment
  const dateStr = format(parseISO(appt.appointment_date), 'EEE, MMM d, yyyy')

  return (
    <div className="bg-white border border-stone-200 rounded-2xl p-4 hover:border-sage-200 transition-all">
      <div className="flex items-center gap-2 mb-3">
        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-sans text-xs font-medium ${cfg.cls}`}>
          <cfg.Icon size={11} strokeWidth={2} />
          {cfg.label}
        </span>
      </div>
      <div className="flex items-center gap-2 text-stone-700 mb-1.5">
        <Calendar size={14} strokeWidth={1.5} className="text-sage-500 flex-shrink-0" />
        <span className="font-sans text-sm font-medium">{dateStr}</span>
        <span className="font-sans text-sm text-stone-400">· {appt.appointment_time}</span>
      </div>
      <div className="flex items-center gap-2 text-stone-500">
        <MapPin size={14} strokeWidth={1.5} className="text-sage-500 flex-shrink-0" />
        <span className="font-sans text-sm">{appt.city}</span>
      </div>
    </div>
  )
}

export default function AppointmentList({ appointments = [] }) {
  if (!appointments.length) {
    return (
      <div className="bg-white border border-stone-200 rounded-2xl p-8 text-center">
        <Calendar size={28} strokeWidth={1.5} className="text-stone-300 mx-auto mb-3" />
        <p className="font-sans text-sm text-stone-400">No appointments yet</p>
      </div>
    )
  }

  const upcoming = appointments.filter((a) => ['confirmed', 'pending_payment'].includes(a.status))
  const past     = appointments.filter((a) => ['completed', 'cancelled'].includes(a.status))

  return (
    <div className="space-y-6">
      {upcoming.length > 0 && (
        <div>
          <h3 className="font-serif text-lg text-stone-700 mb-3">Upcoming</h3>
          <div className="space-y-2.5">{upcoming.map((a) => <Card key={a.id} appt={a} />)}</div>
        </div>
      )}
      {past.length > 0 && (
        <div>
          <h3 className="font-serif text-lg text-stone-400 mb-3">History</h3>
          <div className="space-y-2 opacity-60">{past.map((a) => <Card key={a.id} appt={a} />)}</div>
        </div>
      )}
    </div>
  )
}
