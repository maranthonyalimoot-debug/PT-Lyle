'use client'

import { motion } from 'framer-motion'
import { Dumbbell, Stethoscope, Clock } from 'lucide-react'

const GOALS = [
  {
    id: 'athlete',
    icon: Dumbbell,
    title: 'Athlete Recovery',
    subtitle: 'Sports performance & return to play',
    description:
      'For competitive athletes and fitness enthusiasts recovering from sports-related injuries. Includes strength-deficit analysis and sport-specific rehab protocols.',
  },
  {
    id: 'post-surgical',
    icon: Stethoscope,
    title: 'Post-Surgical Rehab',
    subtitle: 'Recovery after orthopedic procedures',
    description:
      'Structured rehabilitation following ACL reconstruction, joint replacement, rotator cuff repair, spinal surgeries, and more.',
  },
  {
    id: 'chronic',
    icon: Clock,
    title: 'Chronic Pain Management',
    subtitle: 'Long-term relief for persistent conditions',
    description:
      'Targeted therapy for recurring back pain, arthritis, fibromyalgia, postural dysfunction, and other ongoing musculoskeletal conditions.',
  },
]

export default function StepGoal({ data, onChange }) {
  const selected = data.goal || null

  return (
    <div className="space-y-4">
      <div className="mb-8">
        <h3 className="font-serif text-xl text-stone-700 mb-1">What is your primary goal?</h3>
        <p className="font-sans text-sm text-stone-400">
          This helps Lyle prepare the right protocol for your session
        </p>
      </div>

      {GOALS.map(({ id, icon: Icon, title, subtitle, description }) => {
        const active = selected === id
        return (
          <motion.button
            key={id}
            onClick={() => onChange({ goal: id })}
            whileTap={{ scale: 0.99 }}
            className={`w-full text-left p-6 rounded-2xl border transition-all duration-200 ${
              active
                ? 'bg-sage-600 border-sage-600 shadow-lg shadow-sage-900/10'
                : 'bg-white border-stone-200 hover:border-sage-300 hover:shadow-sm'
            }`}
          >
            <div className="flex items-start gap-4">
              <div
                className={`p-2.5 rounded-xl flex-shrink-0 ${
                  active ? 'bg-sage-500' : 'bg-sage-50'
                }`}
              >
                <Icon
                  size={22}
                  strokeWidth={1.5}
                  className={active ? 'text-white' : 'text-sage-600'}
                />
              </div>
              <div className="flex-1 min-w-0">
                <h4
                  className={`font-serif text-lg font-semibold mb-0.5 ${
                    active ? 'text-white' : 'text-stone-800'
                  }`}
                >
                  {title}
                </h4>
                <p
                  className={`font-sans text-sm font-medium mb-2 ${
                    active ? 'text-sage-200' : 'text-sage-600'
                  }`}
                >
                  {subtitle}
                </p>
                <p
                  className={`font-sans text-sm leading-relaxed ${
                    active ? 'text-sage-100' : 'text-stone-500'
                  }`}
                >
                  {description}
                </p>
              </div>
            </div>
          </motion.button>
        )
      })}
    </div>
  )
}
