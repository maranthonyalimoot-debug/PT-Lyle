'use client'

import { Bell, Clock } from 'lucide-react'

export default function WaitlistCard({ entry, onJoin, onLeave }) {
  if (!entry) {
    return (
      <div className="bg-white border border-stone-200 rounded-2xl p-5">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-sage-50 rounded-xl flex items-center justify-center flex-shrink-0">
            <Bell size={18} strokeWidth={1.5} className="text-sage-600" />
          </div>
          <div className="flex-1">
            <h3 className="font-serif text-base font-semibold text-stone-800 mb-1">Smart Waitlist</h3>
            <p className="font-sans text-sm text-stone-500 leading-relaxed mb-3">
              Get a WhatsApp alert the instant an earlier slot opens. Move your session up and get relief sooner.
            </p>
            <button
              onClick={onJoin}
              className="px-4 py-2 bg-sage-50 text-sage-700 font-sans text-sm font-semibold rounded-xl border border-sage-200 hover:bg-sage-100 transition-colors"
            >
              Join Waitlist
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-sage-50 border border-sage-200 rounded-2xl p-5">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 bg-sage-100 rounded-xl flex items-center justify-center flex-shrink-0">
          <Clock size={18} strokeWidth={1.5} className="text-sage-600" />
        </div>
        <div className="flex-1">
          <h3 className="font-serif text-base font-semibold text-stone-800 mb-1">
            You're on the waitlist ✓
          </h3>
          <p className="font-sans text-sm text-stone-500 leading-relaxed mb-3">
            We'll WhatsApp you instantly when an earlier slot becomes available.
          </p>
          <button
            onClick={onLeave}
            className="font-sans text-xs text-stone-400 hover:text-red-500 transition-colors"
          >
            Leave waitlist
          </button>
        </div>
      </div>
    </div>
  )
}
