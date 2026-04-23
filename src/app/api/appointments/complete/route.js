import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { sendWhatsApp, msgLowBalance } from '@/lib/notifications'
import { sendPush } from '@/lib/push'

function db() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  )
}

export async function POST(req) {
  const { appointmentId } = await req.json()
  const sb = db()

  const { data: appt, error } = await sb
    .from('appointments')
    .select('*, patient:patients(*), session_pack:session_packs(*)')
    .eq('id', appointmentId)
    .single()

  if (error || !appt) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  await sb.from('appointments').update({ status: 'completed' }).eq('id', appointmentId)

  let lowBalanceAlert = false

  if (appt.session_pack_id && appt.session_pack) {
    const remaining = appt.session_pack.remaining_sessions - 1
    await sb.from('session_packs').update({ remaining_sessions: remaining }).eq('id', appt.session_pack_id)

    if (remaining === 1) {
      lowBalanceAlert = true
      const patient  = appt.patient
      const renewUrl = appt.session_pack.gcash_payment_link
        ?? `${process.env.NEXT_PUBLIC_APP_URL}/renew`

      if (patient?.whatsapp) {
        await sendWhatsApp(patient.whatsapp, msgLowBalance(patient.full_name, remaining, renewUrl))
      }

      const { data: subs } = await sb
        .from('push_subscriptions')
        .select('endpoint, auth, p256dh')
        .eq('patient_id', patient.id)

      for (const sub of subs ?? []) {
        const result = await sendPush(
          { endpoint: sub.endpoint, keys: { auth: sub.auth, p256dh: sub.p256dh } },
          { title: '⚠️ Last Session', body: `1 session remaining. Tap to renew your package.`, url: renewUrl }
        )
        if (result.expired) {
          await sb.from('push_subscriptions').delete().eq('endpoint', sub.endpoint)
        }
      }

      await sb.from('notifications').insert({
        patient_id: patient.id,
        type:       'low_balance',
        message:    msgLowBalance(patient.full_name, remaining, renewUrl),
        sent_via:   'whatsapp+push',
      })
    }
  }

  return NextResponse.json({ success: true, lowBalanceAlert })
}
