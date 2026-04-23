'use client'

export const dynamic = 'force-dynamic'

import { useState, useEffect } from 'react'
import { createClient }     from '@/lib/supabase'
import SessionPackCard      from '@/components/dashboard/SessionPackCard'
import AppointmentList      from '@/components/dashboard/AppointmentList'
import WaitlistCard         from '@/components/dashboard/WaitlistCard'
import { User }             from 'lucide-react'
import Link                 from 'next/link'

export default function DashboardPage() {
  const [user,          setUser]          = useState(null)
  const [patient,       setPatient]       = useState(null)
  const [pack,          setPack]          = useState(null)
  const [appointments,  setAppointments]  = useState([])
  const [waitlistEntry, setWaitlistEntry] = useState(null)
  const [loading,       setLoading]       = useState(true)

  useEffect(() => { loadData() }, [])

  async function loadData() {
    const sb = createClient()
    if (!sb) { window.location.href = '/login?redirect=/dashboard'; return }
    const { data: { user } } = await sb.auth.getUser()
    if (!user) { window.location.href = '/login?redirect=/dashboard'; return }
    setUser(user)

    const [pRes, packRes, apptRes, wRes] = await Promise.all([
      sb.from('patients').select('*').eq('id', user.id).single(),
      sb.from('session_packs').select('*').eq('patient_id', user.id).eq('is_active', true).order('created_at', { ascending: false }).limit(1).maybeSingle(),
      sb.from('appointments').select('*').eq('patient_id', user.id).order('appointment_date', { ascending: false }),
      sb.from('waitlist').select('*').eq('patient_id', user.id).eq('is_active', true).maybeSingle(),
    ])

    setPatient(pRes.data)
    setPack(packRes.data)
    setAppointments(apptRes.data ?? [])
    setWaitlistEntry(wRes.data)
    setLoading(false)
  }

  async function joinWaitlist() {
    if (!user) return
    const sb = createClient()
    await sb.from('waitlist').insert({ patient_id: user.id, urgency_level: 5, is_active: true })
    loadData()
  }

  async function leaveWaitlist() {
    if (!waitlistEntry) return
    const sb = createClient()
    await sb.from('waitlist').update({ is_active: false }).eq('id', waitlistEntry.id)
    loadData()
  }

  async function signOut() {
    const sb = createClient()
    await sb.auth.signOut()
    window.location.href = '/'
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-sage-600 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  const firstName = patient?.full_name?.split(' ')[0] ?? 'Welcome'

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <header className="bg-white border-b border-stone-100 sticky top-0 z-10">
        <div className="max-w-lg mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-sage-100 rounded-xl flex items-center justify-center">
              <User size={18} strokeWidth={1.5} className="text-sage-600" />
            </div>
            <div>
              <p className="font-serif text-sm font-semibold text-stone-800">
                {patient?.full_name ?? user?.email}
              </p>
              <p className="font-sans text-xs text-stone-400">Patient Portal</p>
            </div>
          </div>
          <button
            onClick={signOut}
            className="font-sans text-xs text-stone-400 hover:text-stone-600 transition-colors"
          >
            Sign out
          </button>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-lg mx-auto px-4 py-8 space-y-5">
        <div>
          <span className="font-sans text-xs uppercase tracking-widest text-sage-500">Recovery Dashboard</span>
          <h1 className="font-serif text-3xl font-semibold text-stone-800 mt-1">
            Hi, {firstName} 👋
          </h1>
        </div>

        <SessionPackCard
          pack={pack}
          onRenew={() => window.open(process.env.NEXT_PUBLIC_GCASH_RENEW_LINK ?? '/', '_blank')}
        />

        <WaitlistCard
          entry={waitlistEntry}
          onJoin={joinWaitlist}
          onLeave={leaveWaitlist}
        />

        <AppointmentList appointments={appointments} />

        <div className="text-center pt-4">
          <Link href="/" className="font-sans text-sm text-sage-500 hover:text-sage-700 transition-colors">
            ← Book another session
          </Link>
        </div>
      </div>
    </div>
  )
}
