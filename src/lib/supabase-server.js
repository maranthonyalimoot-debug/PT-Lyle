import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

function cookieHandlers() {
  const store = cookies()
  return {
    get:    (n)       => store.get(n)?.value,
    set:    (n, v, o) => store.set({ name: n, value: v, ...o }),
    remove: (n, o)    => store.set({ name: n, value: '', ...o }),
  }
}

/** Standard anon client — respects RLS */
export function createServerSupabase() {
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    { cookies: cookieHandlers() }
  )
}

/** Service-role client — bypasses RLS (API routes only) */
export function createServiceClient() {
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY,
    { cookies: cookieHandlers() }
  )
}
