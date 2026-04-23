'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Clock, ShieldCheck, AlertTriangle, ExternalLink, Loader2 } from 'lucide-react'

const TIMER_SECS = 15 * 60

function fmt(secs) {
  const m = String(Math.floor(secs / 60)).padStart(2, '0')
  const s = String(secs % 60).padStart(2, '0')
  return `${m}:${s}`
}

export default function CommitmentFeeModal({ open, bookingData, onClose }) {
  const [timeLeft,    setTimeLeft]    = useState(TIMER_SECS)
  const [loading,     setLoading]     = useState(false)
  const [checkoutUrl, setCheckoutUrl] = useState(null)
  const [error,       setError]       = useState(null)

  const createIntent = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res  = await fetch('/api/payments/intent', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ appointmentData: bookingData }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? 'Payment setup failed')
      setCheckoutUrl(data.checkoutUrl)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [bookingData])

  // Reset & create intent whenever modal opens
  useEffect(() => {
    if (!open) return
    setTimeLeft(TIMER_SECS)
    setCheckoutUrl(null)
    setError(null)
    createIntent()
  }, [open, createIntent])

  // Countdown tick
  useEffect(() => {
    if (!open || timeLeft <= 0) return
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [open, timeLeft])

  const expired  = timeLeft <= 0
  const urgent   = timeLeft < 120
  const timerCls = expired ? 'bg-red-50'    : urgent ? 'bg-amber-50' : 'bg-sage-50'
  const iconBg   = expired ? 'bg-red-100'   : urgent ? 'bg-amber-100' : 'bg-sage-100'
  const textCls  = expired ? 'text-red-600' : urgent ? 'text-amber-600' : 'text-sage-700'

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 48, scale: 0.97 }}
            animate={{ opacity: 1, y: 0,  scale: 1     }}
            exit={{   opacity: 0, y: 48, scale: 0.97  }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            className="fixed inset-x-4 bottom-0 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:bottom-8 sm:w-full sm:max-w-md bg-cream rounded-t-3xl sm:rounded-3xl shadow-2xl z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-stone-100">
              <div className="flex items-center gap-2">
                <ShieldCheck size={18} strokeWidth={1.5} className="text-sage-600" />
                <span className="font-serif text-lg font-semibold text-stone-800">Reserve Your Slot</span>
              </div>
              <button onClick={onClose} className="p-1.5 hover:bg-stone-100 rounded-xl transition-colors">
                <X size={18} className="text-stone-400" />
              </button>
            </div>

            <div className="px-6 py-5 space-y-4">
              {/* Timer */}
              <div className={`flex items-center gap-3 p-4 rounded-2xl ${timerCls}`}>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${iconBg}`}>
                  <Clock size={20} strokeWidth={1.5} className={textCls} />
                </div>
                <div>
                  <p className={`font-serif text-2xl font-semibold ${textCls}`}>
                    {expired ? 'Slot Released' : fmt(timeLeft)}
                  </p>
                  <p className="font-sans text-xs text-stone-500">
                    {expired
                      ? 'Your reservation expired. Please start over.'
                      : 'Your slot is held — complete the deposit to confirm'}
                  </p>
                </div>
              </div>

              {/* Fee breakdown */}
              <div className="bg-white border border-stone-200 rounded-2xl p-4">
                <p className="font-sans text-xs text-stone-400 uppercase tracking-wide mb-3">Commitment Fee</p>
                <div className="flex items-center justify-between mb-1">
                  <span className="font-sans text-sm text-stone-600">Reservation Deposit</span>
                  <span className="font-serif text-2xl font-semibold text-stone-800">₱200</span>
                </div>
                <p className="font-sans text-xs text-stone-400">
                  Applied to your session · Refundable if Lyle cancels
                </p>
              </div>

              {/* Payment methods */}
              <div className="flex gap-2">
                {['GCash', 'Maya', 'GrabPay', 'Card'].map((m) => (
                  <div key={m} className="flex-1 text-center py-2 bg-white border border-stone-200 rounded-xl font-sans text-xs text-stone-500 font-medium">
                    {m}
                  </div>
                ))}
              </div>

              {/* Error */}
              {error && (
                <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl">
                  <AlertTriangle size={14} strokeWidth={2} className="text-red-500 flex-shrink-0" />
                  <p className="font-sans text-xs text-red-600">{error}</p>
                </div>
              )}

              {/* CTA */}
              {!expired && (
                loading ? (
                  <div className="flex items-center justify-center py-5">
                    <Loader2 size={22} strokeWidth={1.5} className="animate-spin text-sage-500" />
                    <span className="font-sans text-sm text-stone-400 ml-2">Setting up payment…</span>
                  </div>
                ) : checkoutUrl ? (
                  <a
                    href={checkoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-4 bg-sage-600 hover:bg-sage-700 text-white font-sans font-semibold text-base rounded-2xl transition-colors shadow-md"
                  >
                    Pay ₱200 to Confirm Slot
                    <ExternalLink size={16} strokeWidth={2} />
                  </a>
                ) : null
              )}

              {expired && (
                <button
                  onClick={onClose}
                  className="w-full py-4 bg-stone-200 text-stone-600 font-sans font-semibold text-base rounded-2xl hover:bg-stone-300 transition-colors"
                >
                  Start Over
                </button>
              )}

              <p className="font-sans text-center text-xs text-stone-400">
                Secured by PayMongo · GCash · Maya · GrabPay · Cards
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
