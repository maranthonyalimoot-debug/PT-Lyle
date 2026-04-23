import { createServerClient } from '@supabase/ssr'
import { NextResponse } from 'next/server'

// ─── In-memory rate limiter (per-instance; adequate for single-server / MVP) ───
const hits = new Map() // ip → { count, resetAt }

function isRateLimited(ip, limit, windowMs) {
  const now = Date.now()
  const rec = hits.get(ip)
  if (!rec || now > rec.resetAt) {
    hits.set(ip, { count: 1, resetAt: now + windowMs })
    return false
  }
  rec.count++
  if (rec.count > limit) return true
  return false
}

export async function middleware(request) {
  const { pathname } = request.nextUrl
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'

  // ─── Rate limiting ─────────────────────────────────────────────────────────
  if (pathname.startsWith('/api/payments/')) {
    // 10 payment requests per minute per IP
    if (isRateLimited(`pay:${ip}`, 10, 60_000)) {
      return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
    }
  } else if (pathname.startsWith('/api/')) {
    // 60 general API requests per minute per IP
    if (isRateLimited(`api:${ip}`, 60, 60_000)) {
      return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
    }
  }

  // ─── Auth-protected routes ─────────────────────────────────────────────────
  if (!pathname.startsWith('/dashboard') && !pathname.startsWith('/admin') && !pathname.startsWith('/intake')) {
    return NextResponse.next()
  }

  let response = NextResponse.next({ request: { headers: request.headers } })

  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    if (pathname.startsWith('/dashboard') || pathname.startsWith('/intake')) {
      return NextResponse.redirect(new URL('/login', request.url))
    }
    // /admin is accessible without Supabase configured
    return response
  }

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        get:    (n)       => request.cookies.get(n)?.value,
        set:    (n, v, o) => {
          request.cookies.set({ name: n, value: v, ...o })
          response = NextResponse.next({ request: { headers: request.headers } })
          response.cookies.set({ name: n, value: v, ...o })
        },
        remove: (n, o)    => {
          request.cookies.set({ name: n, value: '', ...o })
          response = NextResponse.next({ request: { headers: request.headers } })
          response.cookies.set({ name: n, value: '', ...o })
        },
      },
    }
  )

  const { data: { user } } = await supabase.auth.getUser()

  if ((pathname.startsWith('/dashboard') || pathname.startsWith('/intake')) && !user) {
    return NextResponse.redirect(new URL(`/login?redirect=${pathname}`, request.url))
  }

  if (pathname.startsWith('/admin')) {
    if (!user) return NextResponse.redirect(new URL('/login?redirect=/admin', request.url))
    if (user.user_metadata?.role !== 'admin') return NextResponse.redirect(new URL('/', request.url))
  }

  return response
}

export const config = {
  matcher: ['/dashboard/:path*', '/admin/:path*', '/intake/:path*', '/api/:path*'],
}
