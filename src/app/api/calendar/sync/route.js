import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { getCalendarEvents, extractBusySlots } from '@/lib/google-calendar'
import { addDays } from 'date-fns'

function db() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  )
}

export async function POST() {
  const now    = new Date()
  const cutoff = addDays(now, 30)

  try {
    const events    = await getCalendarEvents(now, cutoff)
    const busySlots = extractBusySlots(events)
    const sb        = db()

    await sb
      .from('blocked_slots')
      .delete()
      .eq('source', 'google_calendar')
      .gte('blocked_date', now.toISOString().split('T')[0])

    if (busySlots.length) {
      await sb.from('blocked_slots').insert(busySlots)
    }

    return NextResponse.json({ synced: busySlots.length })
  } catch (err) {
    console.error('[CalendarSync]', err.message)
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
