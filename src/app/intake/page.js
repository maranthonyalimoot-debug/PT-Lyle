'use client'

export const dynamic = 'force-dynamic'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase'
import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import { ClipboardList, CheckCircle, ChevronDown } from 'lucide-react'

const CONDITIONS = [
  'Hypertension', 'Diabetes', 'Heart Disease', 'Asthma', 'Arthritis',
  'Osteoporosis', 'Scoliosis', 'Herniated Disc', 'Previous Fractures', 'None',
]

const ACTIVITY_LEVELS = [
  { value: 'sedentary',  label: 'Sedentary',  desc: 'Little to no exercise' },
  { value: 'light',      label: 'Light',       desc: '1–2 days/week' },
  { value: 'moderate',   label: 'Moderate',    desc: '3–4 days/week' },
  { value: 'active',     label: 'Active',      desc: '5+ days/week' },
  { value: 'athlete',    label: 'Athlete',     desc: 'Daily training' },
]

function IntakeForm() {
  const params = useSearchParams()
  const apptId = params.get('appt')

  const [user,      setUser]      = useState(null)
  const [form,      setForm]      = useState({
    emergency_contact_name:  '',
    emergency_contact_phone: '',
    known_conditions:        [],
    current_medications:     '',
    previous_surgeries:      '',
    allergies:               '',
    primary_doctor:          '',
    activity_level:          '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [saving,    setSaving]    = useState(false)

  useEffect(() => {
    const sb = createClient()
    if (!sb) return
    sb.auth.getUser().then(({ data }) => setUser(data.user ?? null))
  }, [])

  function set(key) {
    return (e) => setForm((p) => ({ ...p, [key]: e.target.value }))
  }

  function toggleCondition(c) {
    setForm((p) => ({
      ...p,
      known_conditions: p.known_conditions.includes(c)
        ? p.known_conditions.filter((x) => x !== c)
        : [...p.known_conditions, c],
    }))
  }

  async function submit(e) {
    e.preventDefault()
    if (!user) return
    setSaving(true)
    const sb = createClient()
    await sb.from('intake_forms').insert({
      patient_id:     user.id,
      appointment_id: apptId ?? null,
      ...form,
    })
    setSaving(false)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <div className="w-16 h-16 bg-sage-50 rounded-full flex items-center justify-center mx-auto mb-5">
            <CheckCircle size={32} strokeWidth={1.5} className="text-sage-600" />
          </div>
          <h1 className="font-serif text-3xl text-stone-800 mb-3">All done!</h1>
          <p className="font-sans text-sm text-stone-400 mb-6">
            Lyle will review your intake form before your session. See you soon.
          </p>
          <a
            href="/dashboard"
            className="inline-flex items-center px-6 py-3 bg-sage-600 text-white rounded-xl font-sans text-sm font-semibold hover:bg-sage-700 transition-colors"
          >
            Go to Dashboard
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-lg mx-auto px-4 py-16">
        <div className="mb-10">
          <div className="w-11 h-11 bg-sage-100 rounded-xl flex items-center justify-center mb-4">
            <ClipboardList size={20} strokeWidth={1.5} className="text-sage-600" />
          </div>
          <span className="font-sans text-xs uppercase tracking-widest text-sage-500">Step 2 of 2</span>
          <h1 className="font-serif text-3xl text-stone-800 mt-2 mb-2">Patient Intake Form</h1>
          <p className="font-sans text-sm text-stone-400 leading-relaxed">
            This helps Lyle prepare a personalised treatment plan for your session. Takes about 2 minutes.
          </p>
        </div>

        <form onSubmit={submit} className="space-y-6">
          {/* Emergency Contact */}
          <div className="p-5 bg-white border border-stone-200 rounded-2xl space-y-4">
            <h2 className="font-serif text-base font-semibold text-stone-800">Emergency Contact</h2>
            <label className="block">
              <span className="font-sans text-xs text-stone-400 uppercase tracking-wide mb-1.5 block">Name</span>
              <input
                type="text"
                value={form.emergency_contact_name}
                onChange={set('emergency_contact_name')}
                placeholder="Contact person's full name"
                className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl font-sans text-sm text-stone-700 placeholder:text-stone-300 focus:outline-none focus:ring-2 focus:ring-sage-300 focus:border-sage-400 transition"
              />
            </label>
            <label className="block">
              <span className="font-sans text-xs text-stone-400 uppercase tracking-wide mb-1.5 block">Phone / WhatsApp</span>
              <input
                type="tel"
                value={form.emergency_contact_phone}
                onChange={set('emergency_contact_phone')}
                placeholder="09XXXXXXXXX"
                className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl font-sans text-sm text-stone-700 placeholder:text-stone-300 focus:outline-none focus:ring-2 focus:ring-sage-300 focus:border-sage-400 transition"
              />
            </label>
          </div>

          {/* Medical History */}
          <div className="p-5 bg-white border border-stone-200 rounded-2xl space-y-4">
            <h2 className="font-serif text-base font-semibold text-stone-800">Medical History</h2>
            <div>
              <span className="font-sans text-xs text-stone-400 uppercase tracking-wide mb-3 block">Known Conditions (select all that apply)</span>
              <div className="flex flex-wrap gap-2">
                {CONDITIONS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => toggleCondition(c)}
                    className={`px-3 py-1.5 rounded-full font-sans text-xs font-medium border transition-all ${
                      form.known_conditions.includes(c)
                        ? 'bg-sage-600 text-white border-sage-600'
                        : 'bg-white text-stone-600 border-stone-200 hover:border-sage-300'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {[
              { key: 'current_medications', label: 'Current Medications', placeholder: 'e.g. Amlodipine 5mg, Metformin 500mg (or None)' },
              { key: 'previous_surgeries',  label: 'Previous Surgeries', placeholder: 'e.g. ACL reconstruction 2022 (or None)' },
              { key: 'allergies',           label: 'Allergies',          placeholder: 'e.g. Penicillin, NSAIDs (or None)' },
              { key: 'primary_doctor',      label: 'Primary / Referring Doctor', placeholder: 'Name and clinic (optional)' },
            ].map(({ key, label, placeholder }) => (
              <label key={key} className="block">
                <span className="font-sans text-xs text-stone-400 uppercase tracking-wide mb-1.5 block">{label}</span>
                <textarea
                  rows={2}
                  value={form[key]}
                  onChange={set(key)}
                  placeholder={placeholder}
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl font-sans text-sm text-stone-700 placeholder:text-stone-300 focus:outline-none focus:ring-2 focus:ring-sage-300 focus:border-sage-400 transition resize-none"
                />
              </label>
            ))}
          </div>

          {/* Activity Level */}
          <div className="p-5 bg-white border border-stone-200 rounded-2xl">
            <h2 className="font-serif text-base font-semibold text-stone-800 mb-3">Activity Level</h2>
            <div className="grid grid-cols-1 gap-2">
              {ACTIVITY_LEVELS.map(({ value, label, desc }) => (
                <label
                  key={value}
                  className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                    form.activity_level === value
                      ? 'border-sage-400 bg-sage-50'
                      : 'border-stone-200 bg-white hover:border-stone-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="activity_level"
                    value={value}
                    checked={form.activity_level === value}
                    onChange={set('activity_level')}
                    className="accent-sage-600"
                  />
                  <div>
                    <p className="font-sans text-sm font-medium text-stone-700">{label}</p>
                    <p className="font-sans text-xs text-stone-400">{desc}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full py-4 bg-sage-600 hover:bg-sage-700 disabled:bg-stone-300 text-white font-sans font-semibold text-base rounded-2xl transition-colors shadow-md"
          >
            {saving ? 'Saving…' : 'Submit Intake Form'}
          </button>

          <p className="font-sans text-center text-xs text-stone-400">
            You can also skip this and fill it in later from your dashboard.
          </p>
          <div className="text-center">
            <a href="/dashboard" className="font-sans text-xs text-stone-400 hover:text-stone-600 transition-colors">
              Skip for now →
            </a>
          </div>
        </form>
      </div>
    </div>
  )
}

export default function IntakePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-cream flex items-center justify-center"><div className="w-8 h-8 border-2 border-sage-600 border-t-transparent rounded-full animate-spin" /></div>}>
      <IntakeForm />
    </Suspense>
  )
}
