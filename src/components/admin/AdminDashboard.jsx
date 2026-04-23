'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { format, parseISO } from 'date-fns'
import {
  Calendar, Package, Bell, CheckCircle, XCircle,
  Clock, AlertTriangle, RefreshCw, LogOut,
} from 'lucide-react'

// ── Helpers ──────────────────────────────────────────────────────────

const STATUS_CFG = {
  confirmed:       { label: 'Confirmed',        cls: 'bg-emerald-50 text-emerald-700' },
  pending_payment: { label: 'Pending Payment',  cls: 'bg-amber-50   text-amber-700'  },
  completed:       { label: 'Completed',        cls: 'bg-stone-100  text-stone-500'  },
  cancelled:       { label: 'Cancelled',        cls: 'bg-red-50     text-red-500'    },
  no_show:         { label: 'No Show',          cls: 'bg-orange-50  text-orange-600' },
}

function Badge({ status }) {
  const cfg = STATUS_CFG[status] ?? STATUS_CFG.pending_payment
  return (
    <span className={`font-sans text-xs font-medium px-2.5 py-1 rounded-full ${cfg.cls}`}>
      {cfg.label}
    </span>
  )
}

// ── Appointment card ──────────────────────────────────────────────────

function ApptCard({ appt, onAction, loadingId }) {
  const busy    = loadingId === appt.id
  const dateStr = format(parseISO(appt.appointment_date), 'EEE, MMM d')

  const actions = {
    confirmed:       [['complete','Mark Complete','bg-sage-600 text-white', CheckCircle], ['cancel','Cancel','bg-red-50 text-red-600 border border-red-200', XCircle]],
    pending_payment: [['cancel','Cancel','bg-red-50 text-red-600 border border-red-200', XCircle]],
    completed:       [],
    cancelled:       [],
  }[appt.status] ?? []

  return (
    <div className="bg-white border border-stone-200 rounded-2xl p-5 hover:border-sage-200 transition-all">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <p className="font-serif text-base font-semibold text-stone-800">
            {appt.patient?.full_name ?? 'Unknown Patient'}
          </p>
          <p className="font-sans text-sm text-stone-500 mt-0.5">
            {dateStr} · {appt.appointment_time} · {appt.city}
          </p>
          {appt.session_pack && (
            <p className="font-sans text-xs text-sage-600 mt-1">
              {appt.session_pack.remaining_sessions} sessions remaining after this
            </p>
          )}
        </div>
        <Badge status={appt.status} />
      </div>

      {actions.length > 0 && (
        <div className="flex gap-2 flex-wrap">
          {actions.map(([action, label, cls, Icon]) => (
            <button
              key={action}
              onClick={() => onAction(appt.id, action)}
              disabled={busy}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl font-sans text-xs font-semibold transition-all disabled:opacity-50 ${cls}`}
            >
              <Icon size={13} strokeWidth={2} />
              {busy ? 'Processing…' : label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// ── Session Pack row ──────────────────────────────────────────────────

function PackRow({ pack }) {
  const pct  = pack.remaining_sessions / pack.total_sessions
  const isLow = pack.remaining_sessions <= 2

  return (
    <div className={`bg-white border rounded-2xl p-5 ${isLow ? 'border-amber-300' : 'border-stone-200'}`}>
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="font-serif text-sm font-semibold text-stone-800">
            {pack.patient?.full_name ?? 'Patient'}
          </p>
          <p className="font-sans text-xs text-stone-400 mt-0.5">{pack.package_name}</p>
        </div>
        {isLow && (
          <span className="flex items-center gap-1 px-2.5 py-1 bg-amber-50 text-amber-600 rounded-full font-sans text-xs font-semibold">
            <AlertTriangle size={11} strokeWidth={2} /> Low
          </span>
        )}
      </div>
      <div className="h-2 bg-stone-100 rounded-full overflow-hidden mb-2">
        <motion.div
          className={`h-full rounded-full ${isLow ? 'bg-amber-400' : 'bg-sage-500'}`}
          initial={{ width: 0 }}
          animate={{ width: `${pct * 100}%` }}
          transition={{ duration: 0.8 }}
        />
      </div>
      <p className="font-sans text-xs text-stone-400">
        {pack.remaining_sessions} of {pack.total_sessions} sessions remaining
      </p>
    </div>
  )
}

// ── Main component ────────────────────────────────────────────────────

const TABS = [
  { id: 'appointments', label: 'Appointments', Icon: Calendar },
  { id: 'packs',        label: 'Session Packs', Icon: Package },
  { id: 'waitlist',     label: 'Waitlist',      Icon: Bell    },
]

export default function AdminDashboard({ appointments = [], packs = [], waitlist = [] }) {
  const [tab,       setTab]       = useState('appointments')
  const [loadingId, setLoadingId] = useState(null)
  const [syncing,   setSyncing]   = useState(false)

  const todayStr  = new Date().toISOString().split('T')[0]
  const today     = appointments.filter((a) => a.appointment_date === todayStr)
  const upcoming  = appointments.filter((a) => a.appointment_date >  todayStr)

  async function handleAction(id, action) {
    setLoadingId(id)
    const endpoint = action === 'complete' ? '/api/appointments/complete' : '/api/appointments/cancel'
    await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ appointmentId: id }) })
    setLoadingId(null)
    window.location.reload()
  }

  async function syncCalendar() {
    setSyncing(true)
    try {
      const r = await fetch('/api/calendar/sync', { method: 'POST' })
      const d = await r.json()
      alert(r.ok ? `✅ Synced ${d.synced} calendar block(s)` : `❌ Sync failed: ${d.error}`)
    } finally {
      setSyncing(false)
    }
  }

  async function signOut() {
    const { createClient } = await import('@/lib/supabase')
    await createClient().auth.signOut()
    window.location.href = '/'
  }

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <header className="bg-white border-b border-stone-100 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <p className="font-serif text-lg font-semibold text-stone-800">Admin Panel</p>
            <p className="font-sans text-xs text-stone-400">{format(new Date(), 'EEEE, MMMM d, yyyy')}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={syncCalendar}
              disabled={syncing}
              className="flex items-center gap-1.5 px-3 py-2 bg-white border border-stone-200 rounded-xl font-sans text-xs text-stone-600 hover:border-sage-300 transition-all disabled:opacity-50"
            >
              <RefreshCw size={13} strokeWidth={1.5} className={syncing ? 'animate-spin' : ''} />
              {syncing ? 'Syncing…' : 'Sync Calendar'}
            </button>
            <button
              onClick={signOut}
              className="p-2 text-stone-400 hover:text-stone-600 hover:bg-stone-100 rounded-xl transition-all"
              aria-label="Sign out"
            >
              <LogOut size={16} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Today',      value: today.length,                                           color: 'text-sage-600'    },
            { label: 'Confirmed',  value: today.filter((a) => a.status === 'confirmed').length,   color: 'text-emerald-600' },
            { label: 'Waitlisted', value: waitlist.length,                                        color: 'text-amber-600'   },
          ].map(({ label, value, color }) => (
            <div key={label} className="bg-white border border-stone-200 rounded-2xl p-4 text-center">
              <p className={`font-serif text-3xl font-semibold ${color}`}>{value}</p>
              <p className="font-sans text-xs text-stone-400 mt-1">{label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-stone-100 rounded-2xl p-1">
          {TABS.map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl font-sans text-sm font-medium transition-all ${
                tab === id ? 'bg-white text-sage-700 shadow-sm' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <Icon size={14} strokeWidth={1.5} />
              <span className="hidden sm:inline">{label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="space-y-6"
          >
            {tab === 'appointments' && (
              <>
                {today.length > 0 && (
                  <div>
                    <h2 className="font-serif text-lg text-stone-700 mb-3">Today</h2>
                    <div className="space-y-3">
                      {today.map((a) => <ApptCard key={a.id} appt={a} onAction={handleAction} loadingId={loadingId} />)}
                    </div>
                  </div>
                )}
                {upcoming.length > 0 && (
                  <div>
                    <h2 className="font-serif text-lg text-stone-400 mb-3">Upcoming</h2>
                    <div className="space-y-3">
                      {upcoming.map((a) => <ApptCard key={a.id} appt={a} onAction={handleAction} loadingId={loadingId} />)}
                    </div>
                  </div>
                )}
                {!appointments.length && (
                  <div className="text-center py-16">
                    <Calendar size={32} strokeWidth={1.5} className="text-stone-300 mx-auto mb-3" />
                    <p className="font-sans text-stone-400">No appointments yet</p>
                  </div>
                )}
              </>
            )}

            {tab === 'packs' && (
              <div className="space-y-3">
                {packs.map((p) => <PackRow key={p.id} pack={p} />)}
                {!packs.length && (
                  <div className="text-center py-16">
                    <Package size={32} strokeWidth={1.5} className="text-stone-300 mx-auto mb-3" />
                    <p className="font-sans text-stone-400">No active session packs</p>
                  </div>
                )}
              </div>
            )}

            {tab === 'waitlist' && (
              <div className="space-y-3">
                {waitlist.map((e) => (
                  <div key={e.id} className="bg-white border border-stone-200 rounded-2xl p-4">
                    <p className="font-serif text-sm font-semibold text-stone-800">
                      {e.patient?.full_name ?? 'Patient'}
                    </p>
                    <p className="font-sans text-xs text-stone-500 mt-0.5">
                      {e.patient?.phone} · Joined {format(parseISO(e.created_at), 'MMM d')}
                    </p>
                    <div className="flex items-center gap-1.5 mt-2">
                      <span className="font-sans text-xs text-stone-400">Urgency</span>
                      <div className="flex gap-0.5">
                        {Array.from({ length: 10 }, (_, i) => (
                          <div
                            key={i}
                            className={`w-2.5 h-2.5 rounded-sm ${i < e.urgency_level ? 'bg-amber-400' : 'bg-stone-100'}`}
                          />
                        ))}
                      </div>
                      <span className="font-sans text-xs text-stone-500">{e.urgency_level}/10</span>
                    </div>
                  </div>
                ))}
                {!waitlist.length && (
                  <div className="text-center py-16">
                    <Bell size={32} strokeWidth={1.5} className="text-stone-300 mx-auto mb-3" />
                    <p className="font-sans text-stone-400">Waitlist is empty</p>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
