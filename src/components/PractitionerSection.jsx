'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

function Sphere({ size, top, left, right, bottom, type = 'chrome', delay = 0 }) {
  return (
    <motion.div
      aria-hidden
      className={`absolute pointer-events-none ${type === 'chrome' ? 'sphere-chrome' : 'sphere-lavender'}`}
      style={{ width: size, height: size, top, left, right, bottom }}
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 5 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
    />
  )
}

const CREDENTIALS = [
  'PRC Licensed Physical Therapist (PTRP)',
  'Sports Rehabilitation Specialist',
  'Certified Dry Needling Practitioner',
  'Manual Therapy & Corrective Exercise',
  'Post-Surgical Rehabilitation',
]

export default function PractitionerSection() {
  return (
    <section id="practitioner" className="relative py-28 px-4 bg-stone-50 overflow-hidden border-t border-stone-100">

      {/* Decorative spheres */}
      <Sphere size={52} type="chrome"   top="8%"   left="2%"   delay={0}   />
      <Sphere size={40} type="lavender" bottom="10%" right="3%" delay={1.2} />

      <div className="max-w-5xl mx-auto">

        {/* Section label */}
        <div className="text-center mb-16">
          <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-sage-500">
            The Practitioner
          </span>
        </div>

        {/* Split layout */}
        <div className="flex flex-col md:flex-row gap-10 md:gap-16 items-center">

          {/* ── Left: Photo card ── */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex-shrink-0 w-full md:w-[340px] lg:w-[400px]"
          >
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl shadow-stone-400/20">
              <div className="relative h-[420px] md:h-[480px]">
                <Image
                  src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?fit=crop&w=600&q=85"
                  alt="Lyle George Barrios, Physical Therapist"
                  fill
                  className="object-cover object-top"
                />
              </div>

              {/* Name badge */}
              <div className="absolute top-5 left-5 bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2.5 shadow-sm">
                <p className="font-sans text-[10px] uppercase tracking-widest text-stone-400 mb-0.5">
                  Licensed PTRP
                </p>
                <p className="font-serif text-sm font-semibold text-stone-800">
                  Lyle George Barrios
                </p>
              </div>
            </div>
          </motion.div>

          {/* ── Right: Bio content ── */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
            className="flex-1"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-semibold text-stone-900 leading-[1.1] mb-6">
              Shaping Recovery,<br />
              <span className="italic text-sage-600">Pioneering Results</span>
            </h2>

            <p className="font-sans text-stone-500 leading-relaxed mb-6 text-base">
              "As a physical therapist, I believe every patient deserves a treatment plan built around
              their unique anatomy, lifestyle, and goals — not a generic protocol ..."
            </p>

            {/* Pull quote */}
            <div className="flex items-start gap-4 bg-white rounded-2xl p-5 mb-6 border border-stone-100 shadow-sm">
              <span className="font-serif text-5xl text-sage-200 leading-none select-none mt-1">"</span>
              <blockquote className="font-serif text-lg md:text-xl italic text-stone-700 leading-snug">
                I wanted to make it my life's mission to restore movement — and with it, confidence — to every patient I treat.
              </blockquote>
            </div>

            <p className="font-sans text-stone-500 leading-relaxed mb-8 text-sm">
              ... Lyle George Barrios is a PRC-licensed Physical Therapist specialising in sports
              rehabilitation, manual therapy, and post-surgical recovery across Metro Manila.
              With extensive clinical experience treating athletes and complex orthopedic cases,
              Lyle combines evidence-based science with a patient-first approach.
            </p>

            {/* Credentials list */}
            <ul className="space-y-2 mb-8">
              {CREDENTIALS.map((c) => (
                <li key={c} className="flex items-center gap-2.5 font-sans text-sm text-stone-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-sage-500 flex-shrink-0" />
                  {c}
                </li>
              ))}
            </ul>

            <button
              onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 px-7 py-3 border-2 border-stone-800 text-stone-800 font-sans text-sm font-medium rounded-full hover:bg-stone-800 hover:text-white transition-all duration-200"
            >
              Book with Lyle &rsaquo;
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
