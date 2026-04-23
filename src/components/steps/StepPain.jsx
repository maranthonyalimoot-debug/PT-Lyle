'use client'

import { motion } from 'framer-motion'
import {
  Brain, Zap, Dumbbell, Heart, Hand, PersonStanding, Activity,
} from 'lucide-react'

const BODY_PARTS = [
  { id: 'head-neck',   label: 'Head & Neck',     icon: Brain },
  { id: 'shoulder',    label: 'Shoulder',         icon: Activity },
  { id: 'upper-back',  label: 'Upper Back',       icon: Dumbbell },
  { id: 'lower-back',  label: 'Lower Back',       icon: Zap },
  { id: 'chest',       label: 'Chest',            icon: Heart },
  { id: 'core',        label: 'Core / Abdomen',   icon: Zap },
  { id: 'hip-pelvis',  label: 'Hip & Pelvis',     icon: PersonStanding },
  { id: 'knee',        label: 'Knee',             icon: Activity },
  { id: 'elbow-wrist', label: 'Elbow & Wrist',    icon: Hand },
  { id: 'ankle-foot',  label: 'Ankle & Foot',     icon: Activity },
]

const PAIN_LABELS = {
  1: 'Barely noticeable',
  2: 'Mild discomfort',
  3: 'Uncomfortable',
  4: 'Moderate',
  5: 'Distracting',
  6: 'Significant',
  7: 'Severe',
  8: 'Very severe',
  9: 'Excruciating',
  10: 'Unbearable',
}

const PAIN_COLORS = {
  1:  'text-emerald-500',
  2:  'text-emerald-500',
  3:  'text-lime-500',
  4:  'text-yellow-500',
  5:  'text-yellow-500',
  6:  'text-orange-500',
  7:  'text-orange-600',
  8:  'text-red-500',
  9:  'text-red-600',
  10: 'text-red-700',
}

export default function StepPain({ data, onChange }) {
  const selected  = data.bodyParts  || []
  const painScale = data.painScale  || 5
  const desc      = data.description || ''

  function togglePart(id) {
    const next = selected.includes(id)
      ? selected.filter((p) => p !== id)
      : [...selected, id]
    onChange({ bodyParts: next })
  }

  return (
    <div className="space-y-10">

      {/* ── Body Part Grid ── */}
      <div>
        <h3 className="font-serif text-xl text-stone-700 mb-1">Where does it hurt?</h3>
        <p className="font-sans text-sm text-stone-400 mb-5">Select all that apply</p>
        <div className="grid grid-cols-2 gap-2.5">
          {BODY_PARTS.map(({ id, label, icon: Icon }) => {
            const active = selected.includes(id)
            return (
              <motion.button
                key={id}
                onClick={() => togglePart(id)}
                whileTap={{ scale: 0.96 }}
                className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl border text-left transition-all duration-200 ${
                  active
                    ? 'bg-sage-600 border-sage-600 text-white shadow-md'
                    : 'bg-white border-stone-200 text-stone-600 hover:border-sage-300 hover:bg-sage-50'
                }`}
              >
                <Icon
                  size={17}
                  strokeWidth={1.5}
                  className={active ? 'text-sage-200 flex-shrink-0' : 'text-sage-500 flex-shrink-0'}
                />
                <span className="font-sans text-sm font-medium leading-tight">{label}</span>
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* ── Pain Scale ── */}
      <div>
        <h3 className="font-serif text-xl text-stone-700 mb-4">Pain intensity</h3>
        <div className="flex items-baseline justify-between mb-5">
          <span className={`font-serif text-6xl font-semibold leading-none ${PAIN_COLORS[painScale]}`}>
            {painScale}
          </span>
          <span className="font-sans text-sm text-stone-400 italic">{PAIN_LABELS[painScale]}</span>
        </div>
        <input
          type="range"
          min={1}
          max={10}
          value={painScale}
          onChange={(e) => onChange({ painScale: Number(e.target.value) })}
        />
        <div className="flex justify-between font-sans text-xs text-stone-400 mt-2">
          <span>Mild (1)</span>
          <span>Severe (10)</span>
        </div>
      </div>

      {/* ── Description ── */}
      <div>
        <h3 className="font-serif text-xl text-stone-700 mb-1">What happened?</h3>
        <p className="font-sans text-sm text-stone-400 mb-4">
          Describe your symptoms or how the injury occurred
        </p>
        <textarea
          value={desc}
          onChange={(e) => onChange({ description: e.target.value })}
          placeholder="e.g., I twisted my ankle during basketball 3 days ago — it's been swelling and I can't bear full weight..."
          rows={4}
          className="w-full px-5 py-4 bg-white border border-stone-200 rounded-2xl font-sans text-sm text-stone-700 placeholder:text-stone-300 focus:outline-none focus:ring-2 focus:ring-sage-400 focus:border-transparent resize-none transition-all"
        />
      </div>
    </div>
  )
}
