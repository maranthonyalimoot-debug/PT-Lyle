'use client'

import { Phone, Mail, User } from 'lucide-react'

export default function StepContact({ data, onChange }) {
  const set = (key) => (e) => onChange({ [key]: e.target.value })

  return (
    <div className="space-y-5">
      <div>
        <h3 className="font-serif text-2xl text-stone-800 mb-1">Let's get started</h3>
        <p className="font-sans text-sm text-stone-400">
          Just your name and number — medical details come after your slot is reserved.
        </p>
      </div>

      <label className="block">
        <span className="font-sans text-xs uppercase tracking-widest text-stone-400 mb-2 block">Full Name *</span>
        <div className="relative">
          <User size={15} strokeWidth={1.5} className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={data.contactName ?? ''}
            onChange={set('contactName')}
            placeholder="e.g. Juan dela Cruz"
            className="w-full pl-10 pr-4 py-3.5 bg-white border border-stone-200 rounded-xl font-sans text-sm text-stone-700 placeholder:text-stone-300 focus:outline-none focus:ring-2 focus:ring-sage-300 focus:border-sage-400 transition"
          />
        </div>
      </label>

      <label className="block">
        <span className="font-sans text-xs uppercase tracking-widest text-stone-400 mb-2 block">Email Address *</span>
        <div className="relative">
          <Mail size={15} strokeWidth={1.5} className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            type="email"
            value={data.contactEmail ?? ''}
            onChange={set('contactEmail')}
            placeholder="you@example.com"
            className="w-full pl-10 pr-4 py-3.5 bg-white border border-stone-200 rounded-xl font-sans text-sm text-stone-700 placeholder:text-stone-300 focus:outline-none focus:ring-2 focus:ring-sage-300 focus:border-sage-400 transition"
          />
        </div>
        <p className="font-sans text-xs text-stone-400 mt-1.5">Your booking confirmation and login link will be sent here.</p>
      </label>

      <label className="block">
        <span className="font-sans text-xs uppercase tracking-widest text-stone-400 mb-2 block">WhatsApp Number <span className="normal-case text-stone-300">(optional)</span></span>
        <div className="relative">
          <Phone size={15} strokeWidth={1.5} className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            type="tel"
            value={data.contactWhatsapp ?? ''}
            onChange={set('contactWhatsapp')}
            placeholder="09XXXXXXXXX"
            className="w-full pl-10 pr-4 py-3.5 bg-white border border-stone-200 rounded-xl font-sans text-sm text-stone-700 placeholder:text-stone-300 focus:outline-none focus:ring-2 focus:ring-sage-300 focus:border-sage-400 transition"
          />
        </div>
        <p className="font-sans text-xs text-stone-400 mt-1.5">For appointment reminders via WhatsApp.</p>
      </label>

      <div className="p-4 bg-sage-50 border border-sage-100 rounded-xl">
        <p className="font-sans text-xs text-sage-700 leading-relaxed">
          <strong>Your privacy matters.</strong> This information is only used to confirm your appointment and send reminders. We never share your data.
        </p>
      </div>
    </div>
  )
}
