import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { sendWhatsApp, msgWaitlistSlot } from '@/lib/notifications'
import { sendPush, buildSlotPayload } from '@/lib/push'
import { format, parseISO } from 'date-fns'

function db() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  )
}

export async function POST(req) {
  const { date, time } = await req.json()
  const sb   = db()
  const appUrl = process.env.NEXT_PUBLIC_APP_URL

  const { data: entries } = await sb
    .from('waitlist')
    .select('*, patient:patients(id, full_name, whatsapp)')
    .eq('is_active', true)
    .or(`notified_at.is.null,notified_at.lt.${new Date(Date.now() - 30 * 60 * 1000).toISOString()}`)
    .order('urgency_level', { ascending: false })
    .limit(3)

  if (!entries?.length) return NextResponse.json({ notified: 0 })

  const slotDate = format(parseISO(date), 'EEEE, MMMM d')
  const claimUrl = `${appUrl}/claim-slot?date=${date}&time=${encodeURIComponent(time)}`
  let notified   = 0

  for (const entry of entries) {
    const patient = entry.patient
    if (!patient) continue

    if (patient.whatsapp) {
      const r = await sendWhatsApp(patient.whatsapp, msgWaitlistSlot(patient.full_name, slotDate, time, claimUrl))
      if (r.success) notified++
    }

    const { data: subs } = await sb
      .from('push_subscriptions')
      .select('endpoint, auth, p256dh')
      .eq('patient_id', patient.id)

    for (const sub of subs ?? []) {
      const r = await sendPush(
        { endpoint: sub.endpoint, keys: { auth: sub.auth, p256dh: sub.p256dh } },
        buildSlotPayload(slotDate, time, claimUrl)
      )
      if (r.expired) await sb.from('push_subscriptions').delete().eq('endpoint', sub.endpoint)
    }

    await sb.from('waitlist').update({ notified_at: new Date().toISOString() }).eq('id', entry.id)
    await sb.from('notifications').insert({
      patient_id: patient.id,
      type:       'waitlist_slot',
      message:    msgWaitlistSlot(patient.full_name, slotDate, time, claimUrl),
      sent_via:   'whatsapp+push',
    })
  }

  return NextResponse.json({ notified, date, time })
}
