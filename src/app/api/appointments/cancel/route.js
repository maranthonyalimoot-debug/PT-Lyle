import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

function db() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  )
}

export async function POST(req) {
  const { appointmentId } = await req.json()
  const sb = db()

  const { data: appt } = await sb
    .from('appointments')
    .select('appointment_date, appointment_time')
    .eq('id', appointmentId)
    .single()

  if (!appt) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  await sb.from('appointments').update({ status: 'cancelled' }).eq('id', appointmentId)

  fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/waitlist/notify`, {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify({ date: appt.appointment_date, time: appt.appointment_time }),
  }).catch(() => {})

  return NextResponse.json({ success: true })
}
