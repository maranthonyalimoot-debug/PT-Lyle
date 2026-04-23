import { NextResponse } from 'next/server'

// Google sends a POST when calendar data changes.
// We simply trigger our sync endpoint.
export async function POST(req) {
  const state = req.headers.get('x-goog-resource-state')

  // 'sync' is the initial verification ping — just acknowledge it
  if (state === 'sync') return new NextResponse(null, { status: 200 })

  // Any other state = calendar data changed → re-sync
  fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/calendar/sync`, { method: 'POST' }).catch(() => {})

  return new NextResponse(null, { status: 200 })
}

// Allow Google to verify the endpoint
export async function GET() {
  return NextResponse.json({ status: 'ok' })
}
