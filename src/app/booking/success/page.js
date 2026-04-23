'use client'

import { CheckCircle, Mail } from 'lucide-react'
import Link from 'next/link'

export default function BookingSuccessPage() {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4">
      <div className="max-w-sm w-full text-center">
        <div className="w-20 h-20 bg-sage-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={40} strokeWidth={1.5} className="text-sage-600" />
        </div>

        <h1 className="font-serif text-3xl text-stone-800 mb-3">Slot Reserved!</h1>
        <p className="font-sans text-sm text-stone-500 leading-relaxed mb-8">
          Your ₱200 deposit was received. Check your email — we sent a link to set up your account and access your dashboard.
        </p>

        <div className="p-5 bg-white border border-stone-200 rounded-2xl mb-6 text-left">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
              <Mail size={17} strokeWidth={1.5} className="text-blue-500" />
            </div>
            <div>
              <p className="font-sans text-sm font-semibold text-stone-700 mb-0.5">Check your inbox</p>
              <p className="font-sans text-xs text-stone-400 leading-relaxed">
                Click the link in the email to complete your patient intake form and view your appointment details.
              </p>
            </div>
          </div>
        </div>

        <p className="font-sans text-xs text-stone-400 mb-4">Already have an account?</p>
        <Link
          href="/login"
          className="inline-flex items-center px-6 py-3 bg-sage-600 hover:bg-sage-700 text-white rounded-xl font-sans text-sm font-semibold transition-colors"
        >
          Sign In to Dashboard
        </Link>
      </div>
    </div>
  )
}
