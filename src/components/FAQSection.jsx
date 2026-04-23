'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'

const FAQS = [
  {
    q: 'Do I need a referral to see a physical therapist?',
    a: 'No referral is needed. You can book directly and Lyle will conduct a thorough initial assessment to understand your condition and design a personalised treatment plan from your very first session.',
  },
  {
    q: 'How many sessions will I need?',
    a: "Every patient is different. Simple acute injuries may resolve in 4–6 sessions, while complex post-surgical cases or chronic conditions typically require 8–16 or more. Lyle will give you a realistic timeline after your initial assessment.",
  },
  {
    q: 'What conditions do you treat?',
    a: 'Lyle treats a wide range of musculoskeletal and sports-related conditions: sprains and strains, post-surgical rehabilitation (ACL, rotator cuff, joint replacement), chronic back and neck pain, sports injuries, postural dysfunction, and more.',
  },
  {
    q: 'Do you accept HMO?',
    a: 'HMO coverage varies by provider and plan. Please reach out before booking to confirm whether your specific HMO and benefit tier covers physical therapy with an independent practitioner.',
  },
  {
    q: 'Do you offer home visits or teleconsultations?',
    a: 'Yes. Home visits are available within Metro Manila for patients with mobility limitations or post-surgical restrictions. Teleconsultation is also available for initial screenings, progress reviews, and exercise coaching.',
  },
]

export default function FAQSection() {
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="py-28 px-4 bg-stone-50 border-t border-stone-100">
      <div className="max-w-5xl mx-auto">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">

          {/* ── Left: label + heading + clinic image ── */}
          <div>
            <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-sage-500 mb-3 inline-block">
              Frequently Asked
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-semibold text-stone-900 mb-8 leading-tight">
              Questions
            </h2>

            {/* Clinic interior photo */}
            <div className="relative rounded-3xl overflow-hidden shadow-xl shadow-stone-300/20 h-64 md:h-80 bg-stone-100">
              <Image
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?fit=crop&w=800&q=80"
                alt="Physical therapy clinic interior"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* ── Right: accordion ── */}
          <div className="space-y-0 divide-y divide-stone-200 border-t border-stone-200">
            {FAQS.map((faq, i) => (
              <div key={i}>
                <button
                  onClick={() => setOpen(open === i ? -1 : i)}
                  className="w-full flex items-center justify-between py-5 text-left group"
                >
                  <span className="font-sans text-sm font-medium text-stone-800 group-hover:text-sage-700 transition-colors pr-4 leading-snug">
                    {faq.q}
                  </span>
                  <span className={`flex-shrink-0 w-6 h-6 rounded-full border border-stone-300 flex items-center justify-center font-sans text-base text-stone-500 transition-all duration-200 ${open === i ? 'bg-stone-800 border-stone-800 text-white rotate-45' : ''}`}>
                    +
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{   height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] }}
                      className="overflow-hidden"
                    >
                      <p className="font-sans text-sm text-stone-500 leading-relaxed pb-5">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}

            <div className="pt-6">
              <button
                onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-1.5 px-6 py-3 border-2 border-stone-800 text-stone-800 font-sans text-sm font-medium rounded-full hover:bg-stone-800 hover:text-white transition-all duration-200"
              >
                Book a Consultation &rsaquo;
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
