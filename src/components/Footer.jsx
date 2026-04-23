'use client'

export default function Footer() {
  return (
    <>
      {/* ── Dark CTA section (Belo-inspired) ── */}
      <section className="px-4 py-4 bg-cream">
        <div className="max-w-4xl mx-auto rounded-[2.5rem] overflow-hidden bg-stone-900 py-20 px-8 text-center relative"
          style={{
            background: 'radial-gradient(ellipse 120% 90% at 50% 110%, #2a2a3a 0%, #111118 55%)',
          }}
        >
          {/* Subtle inner glow */}
          <div
            aria-hidden
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(79,93,76,0.18) 0%, transparent 70%)',
            }}
          />

          <div className="relative z-10">
            <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-stone-400 mb-4">
              Start Your Recovery
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-white mb-4 leading-tight">
              Begin Your Journey Today
            </h2>
            <p className="font-sans text-stone-400 text-sm leading-relaxed max-w-md mx-auto mb-8">
              Need guidance? Lyle and his team are here to help. Click the button below
              to book your first session and take the first step toward pain-free movement.
            </p>
            <button
              onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-block px-8 py-3.5 bg-sage-500/90 hover:bg-sage-500 text-white font-sans text-sm font-semibold rounded-full transition-colors shadow-lg shadow-sage-900/30"
            >
              Book an Assessment
            </button>
          </div>
        </div>
      </section>

      {/* ── Minimal footer ── */}
      <footer className="py-10 px-4 border-t border-stone-200 bg-cream">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="font-serif text-base font-semibold text-stone-700">Lyle George Barrios</p>
            <p className="font-sans text-xs text-stone-400 mt-0.5">
              Physical Therapist · PTRP · Metro Manila
            </p>
          </div>
          <div className="flex flex-col items-center sm:items-end gap-1">
            <p className="font-sans text-xs text-stone-400" suppressHydrationWarning>
              © {new Date().getFullYear()} All rights reserved
            </p>
            <p className="font-sans text-xs text-stone-300">
              For medical emergencies, please call 911
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}
