'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, Phone, X, HelpCircle } from 'lucide-react'

const PHONE_NUMBER = '+639XXXXXXXXX'
const WA_NUMBER   = '639XXXXXXXXX'
const WA_GREETING = encodeURIComponent(
  "Hi Lyle! I have a question about my injury and I'd like to consult with you."
)

export default function FloatingContact() {
  const [open, setOpen] = useState(false)

  return (
    <div className="fixed bottom-6 right-5 z-50 flex flex-col items-end gap-3">

      {/* ── Expanded options ── */}
      <AnimatePresence>
        {open && (
          <>
            {/* WhatsApp */}
            <motion.a
              key="wa"
              href={`https://wa.me/${WA_NUMBER}?text=${WA_GREETING}`}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 12, scale: 0.9 }}
              animate={{ opacity: 1, y: 0,  scale: 1   }}
              exit={{   opacity: 0, y: 12, scale: 0.9  }}
              transition={{ delay: 0.05, duration: 0.2 }}
              className="flex items-center gap-3 bg-white border border-stone-200 rounded-2xl px-4 py-3 shadow-xl hover:shadow-2xl transition-shadow"
            >
              <div className="w-9 h-9 bg-[#25D366] rounded-xl flex items-center justify-center flex-shrink-0">
                <MessageCircle size={18} strokeWidth={1.5} className="text-white" />
              </div>
              <div className="pr-1">
                <p className="font-sans text-xs font-semibold text-stone-700 leading-tight">
                  Message on WhatsApp
                </p>
                <p className="font-sans text-xs text-stone-400 leading-tight">Quick response guaranteed</p>
              </div>
            </motion.a>

            {/* Phone */}
            <motion.a
              key="phone"
              href={`tel:${PHONE_NUMBER}`}
              initial={{ opacity: 0, y: 12, scale: 0.9 }}
              animate={{ opacity: 1, y: 0,  scale: 1   }}
              exit={{   opacity: 0, y: 12, scale: 0.9  }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-3 bg-white border border-stone-200 rounded-2xl px-4 py-3 shadow-xl hover:shadow-2xl transition-shadow"
            >
              <div className="w-9 h-9 bg-sage-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <Phone size={18} strokeWidth={1.5} className="text-white" />
              </div>
              <div className="pr-1">
                <p className="font-sans text-xs font-semibold text-stone-700 leading-tight">Call Lyle</p>
                <p className="font-sans text-xs text-stone-400 leading-tight">For urgent concerns</p>
              </div>
            </motion.a>
          </>
        )}
      </AnimatePresence>

      {/* ── FAB ── */}
      <div className="relative">
        {/* Pulse ring when closed */}
        {!open && (
          <motion.div
            className="absolute inset-0 rounded-full bg-sage-600 opacity-25"
            animate={{ scale: [1, 1.5, 1.5], opacity: [0.25, 0, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeOut' }}
          />
        )}

        <motion.button
          onClick={() => setOpen((o) => !o)}
          whileTap={{ scale: 0.93 }}
          className="relative z-10 w-14 h-14 bg-sage-600 text-white rounded-full flex items-center justify-center shadow-xl hover:bg-sage-700 transition-colors"
          aria-label={open ? 'Close contact options' : 'Contact Lyle'}
        >
          <AnimatePresence mode="wait">
            {open ? (
              <motion.div
                key="x"
                initial={{ rotate: -80, opacity: 0 }}
                animate={{ rotate: 0,   opacity: 1 }}
                exit={{   rotate:  80, opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <X size={22} strokeWidth={1.5} />
              </motion.div>
            ) : (
              <motion.div
                key="help"
                initial={{ rotate: 80,  opacity: 0 }}
                animate={{ rotate: 0,   opacity: 1 }}
                exit={{   rotate: -80, opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <HelpCircle size={22} strokeWidth={1.5} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* "Need help?" micro-label */}
      <AnimatePresence>
        {!open && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{   opacity: 0 }}
            className="font-sans text-[11px] text-stone-400 -mt-1"
          >
            Need help?
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  )
}
