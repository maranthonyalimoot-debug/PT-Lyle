import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { verifyWebhookSignature } from '@/lib/paymongo'
import { sendWhatsApp, msgConfirmation } from '@/lib/notifications'
import { format, parseISO } from 'date-fns'

function db() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  )
}

export async function POST(req) {
  const rawBody  = await req.text()
  const sigHeader = req.headers.get('paymongo-signature') ?? req.headers.get('x-paymongo-signature') ?? ''

  // Verify signature — reject tampered/forged webhooks
  if (process.env.PAYMONGO_WEBHOOK_SECRET && !verifyWebhookSignature(rawBody, sigHeader)) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 })
  }

  const body      = JSON.parse(rawBody)
  const eventType = body.data?.attributes?.type

  if (eventType === 'payment.paid' || eventType === 'checkout_session.payment.paid') {
    const attrs         = body.data?.attributes?.data?.attributes ?? body.data?.attributes
    const appointmentId = attrs?.metadata?.appointment_id ?? attrs?.reference_number

    if (!appointmentId) return NextResponse.json({ error: 'No appointment_id' }, { status: 400 })

    const sb = db()
    const { data: appt } = await sb
      .from('appointments')
      .update({
        status:              'confirmed',
        commitment_fee_paid:  true,
        paymongo_payment_id:  body.data?.attributes?.data?.id ?? body.data?.id,
      })
      .eq('id', appointmentId)
      .select('*, patient:patients(*)')
      .single()

    if (!appt) return NextResponse.json({ received: true })

    // Send WhatsApp to linked patient if available
    const whatsapp = appt.patient?.whatsapp ?? appt.contact_whatsapp
    const name     = appt.patient?.full_name ?? appt.contact_name

    if (whatsapp && name) {
      const dateStr = format(parseISO(appt.appointment_date), 'EEEE, MMMM d, yyyy')
      await sendWhatsApp(whatsapp, msgConfirmation(name, dateStr, appt.appointment_time, appt.city))
    }

    // If no linked patient yet, send magic link via Supabase so they can access dashboard
    if (!appt.patient_id && appt.contact_email) {
      await sb.auth.admin.generateLink({
        type:       'magiclink',
        email:      appt.contact_email,
        options:    { redirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/intake?appt=${appointmentId}` },
      })
      // Note: generateLink returns the link — in production pipe it through your email provider.
      // Supabase also sends an email automatically when using inviteUserByEmail.
      await sb.auth.admin.inviteUserByEmail(appt.contact_email, {
        redirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/intake?appt=${appointmentId}`,
        data: { full_name: appt.contact_name },
      }).catch(() => {}) // already invited → no-op
    }
  }

  return NextResponse.json({ received: true })
}
