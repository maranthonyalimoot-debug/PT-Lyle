'use client'

import { useState, Suspense } from 'react'
import { useSearchParams }    from 'next/navigation'
import { motion }             from 'framer-motion'
import { createClient }       from '@/lib/supabase'
import { Mail, Lock, Loader2, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

function LoginForm() {
  const params   = useSearchParams()
  const redirect = params.get('redirect') ?? '/dashboard'

  const [email,   setEmail]   = useState('')
  const [password,setPassword]= useState('')
  const [mode,    setMode]    = useState('login') // 'login' | 'signup' | 'magic'
  const [loading, setLoading] = useState(false)
  const [msg,     setMsg]     = useState(null)

  const sb = createClient()

  async function submit(e) {
    e.preventDefault()
    setLoading(true)
    setMsg(null)
    try {
      if (mode === 'magic') {
        const { error } = await sb.auth.signInWithOtp({
          email,
          options: { emailRedirectTo: window.location.origin + redirect },
        })
        if (error) throw error
        setMsg({ ok: true, text: 'Check your email for a sign-in link!' })
      } else if (mode === 'login') {
        const { error } = await sb.auth.signInWithPassword({ email, password })
        if (error) throw error
        window.location.href = redirect
      } else {
        const { error } = await sb.auth.signUp({
          email, password,
          options: { emailRedirectTo: window.location.origin + redirect },
        })
        if (error) throw error
        setMsg({ ok: true, text: 'Account created! Check your email to verify.' })
      }
    } catch (err) {
      setMsg({ ok: false, text: err.message })
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0  }}
      className="w-full max-w-sm"
    >
      <Link href="/" className="inline-flex items-center gap-1.5 text-stone-400 hover:text-stone-600 font-sans text-sm mb-8 transition-colors">
        <ArrowLeft size={14} /> Back to site
      </Link>

      <h1 className="font-serif text-3xl font-semibold text-stone-800 mb-1">
        {mode === 'signup' ? 'Create Account' : 'Welcome Back'}
      </h1>
      <p className="font-sans text-sm text-stone-400 mb-8">
        {mode === 'signup' ? 'Track your recovery journey' : 'Access your patient dashboard'}
      </p>

      <form onSubmit={submit} className="space-y-4">
        <div className="relative">
          <Mail size={15} strokeWidth={1.5} className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            type="email" value={email} onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address" required
            className="w-full pl-10 pr-4 py-3.5 bg-white border border-stone-200 rounded-2xl font-sans text-sm text-stone-700 placeholder:text-stone-300 focus:outline-none focus:ring-2 focus:ring-sage-400 focus:border-transparent"
          />
        </div>

        {mode !== 'magic' && (
          <div className="relative">
            <Lock size={15} strokeWidth={1.5} className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="password" value={password} onChange={(e) => setPassword(e.target.value)}
              placeholder="Password" required
              className="w-full pl-10 pr-4 py-3.5 bg-white border border-stone-200 rounded-2xl font-sans text-sm text-stone-700 placeholder:text-stone-300 focus:outline-none focus:ring-2 focus:ring-sage-400 focus:border-transparent"
            />
          </div>
        )}

        {msg && (
          <div className={`p-3 rounded-xl font-sans text-sm ${msg.ok ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'}`}>
            {msg.text}
          </div>
        )}

        <button
          type="submit" disabled={loading}
          className="w-full py-4 bg-sage-600 text-white font-sans font-semibold rounded-2xl hover:bg-sage-700 transition-colors shadow-md disabled:opacity-60 flex items-center justify-center gap-2"
        >
          {loading && <Loader2 size={17} strokeWidth={1.5} className="animate-spin" />}
          {mode === 'signup' ? 'Create Account' : mode === 'magic' ? 'Send Sign-in Link' : 'Sign In'}
        </button>
      </form>

      <div className="mt-6 space-y-3 text-center">
        <button
          onClick={() => { setMode(mode === 'signup' ? 'login' : 'signup'); setMsg(null) }}
          className="font-sans text-sm text-stone-400 hover:text-stone-600 transition-colors"
        >
          {mode === 'signup' ? 'Already have an account? Sign in' : "Don't have an account? Sign up"}
        </button>
        <div>
          <button
            onClick={() => { setMode('magic'); setMsg(null) }}
            className="font-sans text-sm text-sage-500 hover:text-sage-700 transition-colors"
          >
            {mode === 'magic' ? '← Back to password login' : 'Sign in with email link →'}
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-cream flex flex-col items-center justify-center px-4">
      <Suspense>
        <LoginForm />
      </Suspense>
    </div>
  )
}
