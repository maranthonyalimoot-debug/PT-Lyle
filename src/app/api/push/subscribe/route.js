import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

function db() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  )
}

export async function POST(req) {
  const { subscription, patientId } = await req.json()

  if (!subscription?.endpoint || !subscription?.keys?.auth || !subscription?.keys?.p256dh) {
    return NextResponse.json({ error: 'Invalid subscription object' }, { status: 400 })
  }

  await db().from('push_subscriptions').upsert(
    {
      patient_id: patientId ?? null,
      endpoint:   subscription.endpoint,
      auth:       subscription.keys.auth,
      p256dh:     subscription.keys.p256dh,
    },
    { onConflict: 'endpoint' }
  )

  return NextResponse.json({ success: true })
}
