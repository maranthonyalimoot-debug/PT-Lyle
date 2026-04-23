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
      transition={{ duration: 4 + delay * 0.8, repeat: Infinity, ease: 'easeInOut', delay }}
    />
  )
}

const TRUST_BADGES = [
  'PRC Licensed PTRP',
  'Sports Rehab Specialist',
  'Evidence-Based Practice',
]

export default function Hero() {
  function scrollTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative bg-cream overflow-hidden">

      {/* ── Floating sphere decorations ── */}
      <Sphere size={38}  type="chrome"   top="18%"  left="7%"  delay={0}   />
      <Sphere size={70}  type="chrome"   top="9%"   left="38%" delay={0.9} />
      <Sphere size={96}  type="lavender" top="6%"   right="7%" delay={0.4} />
      <Sphere size={30}  type="chrome"   top="34%"  left="19%" delay={1.3} />
      <Sphere size={54}  type="lavender" top="5%"   right="26%"delay={0.7} />

      {/* ── Hero headline + CTA ── */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[60vh] pt-32 pb-14 px-4 text-center">

        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25, duration: 0.7 }}
          className="font-sans text-[11px] uppercase tracking-[0.22em] text-sage-500 mb-6"
        >
          Physical Therapy &amp; Sports Rehabilitation · Metro Manila
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
          className="font-serif font-semibold text-stone-900 leading-[1.05] mb-10 select-none"
          style={{ fontSize: 'clamp(2.8rem, 8vw, 5.5rem)' }}
        >
          Move{' '}
          <span className="italic text-sage-600">Better.</span>
          <br />
          Live{' '}
          <span className="italic text-sage-600">Stronger.</span>
        </motion.h1>

        <motion.button
          onClick={() => scrollTo('practitioner')}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex items-center gap-2.5 px-7 py-3 border-2 border-stone-800 text-stone-800 font-sans font-medium rounded-full hover:bg-stone-800 hover:text-white transition-all duration-200 text-sm"
        >
          <span className="w-5 h-5 bg-stone-800 text-white rounded-full flex items-center justify-center text-[9px] leading-none">▶</span>
          About Lyle
        </motion.button>
      </div>

      {/* ── Hero image / photo section ── */}
      <div className="relative w-full overflow-hidden" style={{ minHeight: 340, height: '42vh' }}>

        <Image
          src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?fit=crop&w=1400&q=85"
          alt="Physical therapy session"
          fill
          className="object-cover object-top"
          priority
        />

        {/* ── Welcome card overlay ── */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.85, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="absolute bottom-7 left-5 md:left-10 max-w-[300px] md:max-w-sm bg-stone-900/88 backdrop-blur-sm rounded-2xl p-5 md:p-6 border border-white/10"
        >
          <h3 className="font-serif text-white text-base font-semibold mb-1.5">
            Welcome to PT Lyle
          </h3>
          <p className="font-sans text-stone-300 text-xs leading-relaxed">
            Evidence-based physical therapy dedicated to restoring movement, rebuilding strength, and enhancing performance for athletes and patients across Metro Manila.
          </p>
        </motion.div>

        {/* ── Trust badges — bottom-right ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.6 }}
          className="absolute bottom-7 right-5 md:right-10 flex flex-col gap-1.5 items-end"
        >
          {TRUST_BADGES.map((b) => (
            <span
              key={b}
              className="font-sans text-[11px] bg-white/80 backdrop-blur-sm text-stone-600 px-3 py-1 rounded-full border border-stone-200/60 whitespace-nowrap"
            >
              {b}
            </span>
          ))}
        </motion.div>
      </div>

      {/* ── Book CTA bar ── */}
      <div className="relative z-10 flex justify-center py-8 bg-cream">
        <motion.button
          onClick={() => scrollTo('booking')}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.5 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className="px-9 py-4 bg-sage-600 text-white font-sans font-semibold rounded-full shadow-lg shadow-sage-900/20 hover:bg-sage-700 transition-colors text-sm tracking-wide"
        >
          Book an Assessment
        </motion.button>
      </div>

    </section>
  )
}
