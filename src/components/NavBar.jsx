'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { createClient } from '@/lib/supabase'
import { LayoutDashboard } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Services',     href: '#services'      },
  { label: 'About',        href: '#practitioner'  },
  { label: 'Testimonials', href: '#testimonials'  },
  { label: 'FAQ',          href: '#faq'           },
]

export default function NavBar() {
  const [user,     setUser]     = useState(undefined)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const supabase = createClient()
    if (!supabase) { setUser(null); return }
    supabase.auth.getUser().then(({ data }) => setUser(data.user ?? null))
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => {
      setUser(session?.user ?? null)
    })
    return () => subscription.unsubscribe()
  }, [])

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const isAdmin = user?.user_metadata?.role === 'admin'

  function smoothScroll(href) {
    if (!href.startsWith('#')) return
    document.getElementById(href.slice(1))?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.nav
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-cream/92 backdrop-blur-md border-b border-stone-200/60 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between gap-6">

        {/* Logo */}
        <Link href="/" className="font-serif text-lg font-semibold text-stone-800 hover:text-sage-700 transition-colors flex-shrink-0">
          PT Lyle
        </Link>

        {/* Nav links — hidden on mobile */}
        <div className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map(({ label, href }) => (
            <button
              key={label}
              onClick={() => smoothScroll(href)}
              className="font-sans text-sm text-stone-500 hover:text-stone-800 transition-colors"
            >
              {label}
            </button>
          ))}
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-3 flex-shrink-0">
          {user === undefined ? (
            <div className="w-32 h-9 bg-stone-100 rounded-full animate-pulse" />
          ) : user ? (
            <Link
              href={isAdmin ? '/admin' : '/dashboard'}
              className="flex items-center gap-1.5 px-4 py-2.5 bg-sage-600 text-white font-sans text-xs font-semibold rounded-full hover:bg-sage-700 transition-colors"
            >
              <LayoutDashboard size={13} strokeWidth={1.5} />
              {isAdmin ? 'Admin' : 'Dashboard'}
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="font-sans text-sm text-stone-500 hover:text-stone-800 transition-colors hidden sm:block"
              >
                Sign In
              </Link>
              <button
                onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-5 py-2.5 bg-sage-600 text-white font-sans text-xs font-semibold rounded-full hover:bg-sage-700 transition-colors shadow-sm whitespace-nowrap"
              >
                Book an Appointment
              </button>
            </>
          )}
        </div>
      </div>
    </motion.nav>
  )
}
