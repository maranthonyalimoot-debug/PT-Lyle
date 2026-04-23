'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight, ChevronLeft } from 'lucide-react'
import StepContact        from './steps/StepContact'
import StepPain           from './steps/StepPain'
import StepGoal           from './steps/StepGoal'
import StepLogistics      from './steps/StepLogistics'
import StepAppointment    from './steps/StepAppointment'
import StepSummary        from './steps/StepSummary'
import CommitmentFeeModal from './booking/CommitmentFeeModal'

const STEPS = [
  { id: 'pain',        label: 'The Pain',  Component: StepPain        },
  { id: 'goal',        label: 'The Goal',  Component: StepGoal        },
  { id: 'location',    label: 'Location',  Component: StepLogistics   },
  { id: 'appointment', label: 'Schedule',  Component: StepAppointment },
  { id: 'contact',     label: 'Your Info', Component: StepContact     },
]

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function canAdvance(stepIdx, data) {
  switch (stepIdx) {
    case 0: return (data.bodyParts?.length ?? 0) > 0 && !!data.painScale
    case 1: return !!data.goal
    case 2: return !!data.city
    case 3: return !!data.date && !!data.time
    case 4: return !!data.contactName?.trim() && EMAIL_RE.test(data.contactEmail ?? '')
    default: return true
  }
}

const variants = {
  enter:  (dir) => ({ x: dir > 0 ?  48 : -48, opacity: 0 }),
  center:           ({ x: 0,                    opacity: 1 }),
  exit:   (dir) => ({ x: dir < 0 ?  48 : -48, opacity: 0 }),
}
const transition = { duration: 0.32, ease: [0.25, 0.46, 0.45, 0.94] }

export default function BookingFlow() {
  const [step,        setStep]        = useState(0)
  const [direction,   setDirection]   = useState(1)
  const [showSummary, setShowSummary] = useState(false)
  const [showPayment, setShowPayment] = useState(false)
  const [formData,    setFormData]    = useState({ painScale: 5, bodyParts: [] })
  const sectionRef = useRef(null)

  function update(patch) { setFormData((prev) => ({ ...prev, ...patch })) }

  function scrollTop() {
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function goNext() {
    if (step < STEPS.length - 1) {
      setDirection(1); setStep((s) => s + 1); scrollTop()
    } else {
      setShowSummary(true); scrollTop()
    }
  }

  function goBack() {
    if (showSummary) { setShowSummary(false); return }
    if (step > 0)    { setDirection(-1); setStep((s) => s - 1); scrollTop() }
  }

  const { Component: CurrentStep } = STEPS[step] ?? {}
  const progressPct = showSummary ? 100 : (step / STEPS.length) * 100

  return (
    <>
      <section
        id="booking"
        ref={sectionRef}
        className="min-h-screen bg-cream px-4 py-24 flex flex-col items-center scroll-mt-0"
      >
        <div className="w-full max-w-lg">

          {/* Section header */}
          <div className="text-center mb-12">
            <span className="inline-block font-sans text-xs uppercase tracking-widest text-sage-500 mb-3">
              Free Initial Assessment
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-semibold text-stone-800">
              Book a Session
            </h2>
            <p className="font-sans text-sm text-stone-400 mt-3 max-w-xs mx-auto">
              Answer a few quick questions so Lyle can prepare a personalised treatment plan.
            </p>
          </div>

          {/* Step progress */}
          {!showSummary && (
            <div className="mb-10">
              <div className="flex items-start justify-between mb-4 px-1">
                {STEPS.map(({ id, label }, i) => (
                  <div key={id} className="flex flex-col items-center gap-1.5 flex-1">
                    <div className={[
                      'w-8 h-8 rounded-full flex items-center justify-center font-sans text-xs font-semibold transition-all duration-300',
                      i < step   ? 'bg-sage-600 text-white' : '',
                      i === step ? 'bg-sage-600 text-white ring-4 ring-sage-100 shadow-md' : '',
                      i > step   ? 'bg-stone-200 text-stone-400' : '',
                    ].join(' ')}>
                      {i < step ? '✓' : i + 1}
                    </div>
                    <span className={`hidden sm:block font-sans text-xs text-center max-w-[60px] leading-tight ${i === step ? 'text-sage-600 font-medium' : 'text-stone-400'}`}>
                      {label}
                    </span>
                  </div>
                ))}
              </div>
              <div className="h-1 bg-stone-200 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-sage-600 rounded-full"
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 0.4, ease: 'easeInOut' }}
                />
              </div>
            </div>
          )}

          {/* Step content */}
          <div className="min-h-[420px]">
            <AnimatePresence mode="wait" custom={direction}>
              {showSummary ? (
                <motion.div
                  key="summary"
                  custom={1}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={transition}
                >
                  <StepSummary data={formData} onPay={() => setShowPayment(true)} />
                </motion.div>
              ) : (
                <motion.div
                  key={step}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={transition}
                >
                  {CurrentStep && <CurrentStep data={formData} onChange={update} />}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Navigation */}
          {!showSummary && (
            <div className="flex items-center justify-between mt-10 pt-6 border-t border-stone-100">
              <button
                onClick={goBack}
                className={`flex items-center gap-1.5 px-5 py-3 rounded-xl font-sans text-sm transition-all ${
                  step === 0 ? 'invisible pointer-events-none' : 'text-stone-500 hover:text-stone-700 hover:bg-stone-100'
                }`}
              >
                <ChevronLeft size={16} /> Back
              </button>

              <motion.button
                onClick={goNext}
                disabled={!canAdvance(step, formData)}
                whileTap={canAdvance(step, formData) ? { scale: 0.97 } : {}}
                className={`flex items-center gap-2 px-8 py-3.5 rounded-xl font-sans text-sm font-semibold transition-all ${
                  canAdvance(step, formData)
                    ? 'bg-sage-600 text-white hover:bg-sage-700 shadow-md shadow-sage-900/10'
                    : 'bg-stone-200 text-stone-400 cursor-not-allowed'
                }`}
              >
                {step === STEPS.length - 1 ? 'Review Booking' : 'Continue'}
                <ChevronRight size={16} />
              </motion.button>
            </div>
          )}

          {/* Back from summary */}
          {showSummary && (
            <div className="mt-8 text-center">
              <button
                onClick={goBack}
                className="font-sans text-sm text-stone-400 hover:text-stone-600 transition-colors"
              >
                ← Edit booking details
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Commitment Fee Modal — rendered outside the section to avoid clipping */}
      <CommitmentFeeModal
        open={showPayment}
        bookingData={formData}
        onClose={() => setShowPayment(false)}
      />
    </>
  )
}
