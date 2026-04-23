'use client'

import { motion } from 'framer-motion'
import { RefreshCw, Package, AlertTriangle } from 'lucide-react'

function ProgressRing({ remaining, total, size = 148 }) {
  const r             = (size - 16) / 2
  const circumference = 2 * Math.PI * r
  const pct           = Math.max(0, Math.min(remaining / total, 1))
  const offset        = circumference * (1 - pct)
  const color         = remaining <= 1 ? '#ef4444' : remaining <= 3 ? '#f59e0b' : '#4F5D4C'

  return (
    <svg width={size} height={size} className="-rotate-90" aria-hidden>
      {/* Track */}
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e6ede5" strokeWidth={10} />
      {/* Progress */}
      <motion.circle
        cx={size / 2} cy={size / 2} r={r}
        fill="none" stroke={color} strokeWidth={10} strokeLinecap="round"
        strokeDasharray={circumference}
        initial={{ strokeDashoffset: circumference }}
        animate={{ strokeDashoffset: offset }}
        transition={{ duration: 1, ease: 'easeOut' }}
      />
    </svg>
  )
}

export default function SessionPackCard({ pack, onRenew }) {
  if (!pack) {
    return (
      <div className="bg-white border border-stone-200 rounded-2xl p-6 text-center">
        <Package size={28} strokeWidth={1.5} className="text-stone-300 mx-auto mb-3" />
        <p className="font-serif text-base text-stone-600 mb-1">No active session package</p>
        <p className="font-sans text-sm text-stone-400 mb-4">Purchase a package to start tracking your recovery.</p>
        <button
          onClick={onRenew}
          className="px-5 py-2.5 bg-sage-600 text-white font-sans text-sm font-semibold rounded-xl hover:bg-sage-700 transition-colors"
        >
          Purchase a Package
        </button>
      </div>
    )
  }

  const { remaining_sessions: rem, total_sessions: total, package_name, gcash_payment_link } = pack
  const isLow      = rem <= 3
  const isCritical = rem <= 1

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0  }}
      className={`rounded-2xl p-5 border ${
        isCritical ? 'bg-red-50 border-red-200' : isLow ? 'bg-amber-50 border-amber-200' : 'bg-white border-stone-200'
      }`}
    >
      {/* Low-balance alert banner */}
      {isLow && (
        <div className={`flex items-center gap-2 mb-4 px-3 py-2.5 rounded-xl ${isCritical ? 'bg-red-100' : 'bg-amber-100'}`}>
          <AlertTriangle size={14} strokeWidth={2} className={isCritical ? 'text-red-500' : 'text-amber-500'} />
          <p className={`font-sans text-xs font-semibold ${isCritical ? 'text-red-700' : 'text-amber-700'}`}>
            {isCritical ? 'Last session remaining! Renew to continue your recovery.' : `Only ${rem} sessions left — renew soon.`}
          </p>
        </div>
      )}

      <div className="flex items-center gap-5">
        {/* Donut ring */}
        <div className="relative flex-shrink-0">
          <ProgressRing remaining={rem} total={total} />
          <div className="absolute inset-0 flex flex-col items-center justify-center rotate-0 pointer-events-none">
            <span className="font-serif text-3xl font-bold text-stone-800 leading-none">{rem}</span>
            <span className="font-sans text-[11px] text-stone-400 mt-0.5">of {total}</span>
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <p className="font-sans text-xs text-stone-400 uppercase tracking-wide mb-1">Session Balance</p>
          <h3 className="font-serif text-xl font-semibold text-stone-800 mb-0.5 truncate">{package_name}</h3>
          <p className="font-sans text-sm text-stone-500 mb-4">
            {rem} session{rem !== 1 ? 's' : ''} remaining
          </p>
          <button
            onClick={() =>
              gcash_payment_link ? window.open(gcash_payment_link, '_blank') : onRenew?.()
            }
            className="flex items-center gap-2 px-4 py-2 bg-sage-600 text-white font-sans text-sm font-semibold rounded-xl hover:bg-sage-700 transition-colors"
          >
            <RefreshCw size={14} strokeWidth={2} />
            Renew Package
          </button>
        </div>
      </div>
    </motion.div>
  )
}
