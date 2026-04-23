'use client'

import { motion } from 'framer-motion'
import { CheckCircle, MapPin, Calendar, Target, Activity, ShieldCheck, MessageCircle } from 'lucide-react'
import { calculateTotalFee } from '@/lib/pricing'
import { format } from 'date-fns'

const GOAL_LABELS = {
  athlete:        'Athlete Recovery',
  'post-surgical':'Post-Surgical Rehab',
  chronic:        'Chronic Pain Management',
}

export default function StepSummary({ data, onPay }) {
  const { totalFee, breakdown, zone } = calculateTotalFee(data.city ?? 'Manila')
  const appointmentDate = data.date ? new Date(data.date) : null

  const bodyPartsDisplay = (data.bodyParts ?? [])
    .map((p) => p.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()))
    .join(', ')

  // WhatsApp fallback (no-account path)
  const waText = [
    `Hi Lyle! I'd like to book a Physical Therapy session.`,
    ``,
    `📅 Date: ${appointmentDate ? format(appointmentDate, 'EEEE, MMMM d, yyyy') : 'TBD'}`,
    `⏰ Time: ${data.time ?? 'TBD'}`,
    `📍 Location: ${data.city ?? 'TBD'}`,
    ``,
    `🩺 Concern: ${bodyPartsDisplay || 'Not specified'}`,
    `💢 Pain Level: ${data.painScale}/10`,
    `🎯 Goal: ${GOAL_LABELS[data.goal] ?? data.goal ?? 'TBD'}`,
    data.description ? `📝 Notes: ${data.description}` : '',
  ].filter(Boolean).join('\n')

  const waHref = `https://wa.me/639XXXXXXXXX?text=${encodeURIComponent(waText)}`

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="text-center pb-2">
        <motion.div
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0   }}
          transition={{ type: 'spring', stiffness: 200, damping: 16 }}
          className="inline-flex items-center justify-center w-16 h-16 bg-sage-50 rounded-full mb-4"
        >
          <CheckCircle size={32} strokeWidth={1.5} className="text-sage-600" />
        </motion.div>
        <h3 className="font-serif text-2xl text-stone-800 mb-1">Your Assessment Summary</h3>
        <p className="font-sans text-sm text-stone-400">Review your details below</p>
      </div>

      {/* Concern */}
      <div className="flex items-start gap-4 p-4 bg-white border border-stone-200 rounded-2xl">
        <Activity size={17} strokeWidth={1.5} className="text-sage-500 mt-0.5 flex-shrink-0" />
        <div>
          <p className="font-sans text-xs text-stone-400 uppercase tracking-wide mb-1">Concern</p>
          <p className="font-sans text-sm font-medium text-stone-700">{bodyPartsDisplay || '—'}</p>
          <p className="font-sans text-sm text-stone-500 mt-0.5">Pain level: {data.painScale}/10</p>
          {data.description && (
            <p className="font-sans text-xs text-stone-400 mt-1 italic line-clamp-2">"{data.description}"</p>
          )}
        </div>
      </div>

      {/* Goal */}
      <div className="flex items-start gap-4 p-4 bg-white border border-stone-200 rounded-2xl">
        <Target size={17} strokeWidth={1.5} className="text-sage-500 mt-0.5 flex-shrink-0" />
        <div>
          <p className="font-sans text-xs text-stone-400 uppercase tracking-wide mb-1">Goal</p>
          <p className="font-sans text-sm font-medium text-stone-700">{GOAL_LABELS[data.goal] ?? data.goal ?? '—'}</p>
        </div>
      </div>

      {/* Appointment */}
      <div className="flex items-start gap-4 p-4 bg-white border border-stone-200 rounded-2xl">
        <Calendar size={17} strokeWidth={1.5} className="text-sage-500 mt-0.5 flex-shrink-0" />
        <div>
          <p className="font-sans text-xs text-stone-400 uppercase tracking-wide mb-1">Appointment</p>
          <p className="font-sans text-sm font-medium text-stone-700">
            {appointmentDate ? format(appointmentDate, 'EEEE, MMMM d, yyyy') : '—'}
          </p>
          <p className="font-sans text-sm text-stone-500 mt-0.5">{data.time ?? '—'}</p>
        </div>
      </div>

      {/* Location */}
      <div className="flex items-start gap-4 p-4 bg-white border border-stone-200 rounded-2xl">
        <MapPin size={17} strokeWidth={1.5} className="text-sage-500 mt-0.5 flex-shrink-0" />
        <div>
          <p className="font-sans text-xs text-stone-400 uppercase tracking-wide mb-1">Location</p>
          <p className="font-sans text-sm font-medium text-stone-700">{data.city ?? '—'}</p>
          {zone && <p className="font-sans text-xs text-stone-400 mt-0.5">{zone.name} — {zone.label.split('—')[0].trim()}</p>}
        </div>
      </div>

      {/* Fee */}
      <div className="p-5 bg-sage-600 rounded-2xl text-white">
        <p className="font-sans text-xs uppercase tracking-wider text-sage-200 mb-3">Session Fee</p>
        <div className="space-y-2">
          {breakdown.map(({ label, amount, isFree }) => (
            <div key={label} className="flex items-center justify-between">
              <span className="font-sans text-sm text-sage-100">{label}</span>
              <span className="font-sans text-sm font-medium">
                {isFree ? <span className="text-emerald-300 font-semibold">FREE</span> : `₱${amount.toLocaleString()}`}
              </span>
            </div>
          ))}
        </div>
        <div className="border-t border-sage-500 mt-4 pt-4 flex items-center justify-between">
          <span className="font-serif text-lg text-white">Total Due</span>
          <span className="font-serif text-3xl font-semibold text-white">₱{totalFee.toLocaleString()}</span>
        </div>
      </div>

      {/* Primary CTA — Commitment Fee */}
      <button
        onClick={onPay}
        className="flex items-center justify-center gap-2 w-full py-4 bg-sage-600 hover:bg-sage-700 text-white font-sans font-semibold text-base rounded-2xl transition-colors shadow-md"
      >
        <ShieldCheck size={18} strokeWidth={1.5} />
        Pay ₱200 Deposit &amp; Confirm Slot
      </button>

      <p className="font-sans text-center text-xs text-stone-400">
        A ₱200 commitment fee reserves your slot · Balance paid at session
      </p>

      {/* WhatsApp fallback */}
      <div className="border-t border-stone-200 pt-4">
        <p className="font-sans text-center text-xs text-stone-400 mb-3">Prefer to confirm manually?</p>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full py-3 bg-[#25D366] hover:bg-[#1ebe5b] text-white rounded-2xl font-sans font-semibold text-sm transition-colors"
        >
          <MessageCircle size={17} strokeWidth={1.5} />
          Send via WhatsApp instead
        </a>
      </div>
    </div>
  )
}
