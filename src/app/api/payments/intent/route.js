import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { createCheckoutSession } from '@/lib/paymongo'

function db() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  )
}

const COMMITMENT_FEE = 20000 // ₱200 in centavos

export async function POST(req) {
  const { appointmentData } = await req.json()
  const sb = db()

  const contactName     = appointmentData.contactName?.trim()     ?? ''
  const contactEmail    = appointmentData.contactEmail?.trim()    ?? ''
  const contactWhatsapp = appointmentData.contactWhatsapp?.trim() ?? ''

  if (!contactName || !contactEmail) {
    return NextResponse.json({ error: 'Name and email are required' }, { status: 400 })
  }

  // Find or invite patient by email
  const { data: existing } = await sb
    .from('patients')
    .select('id')
    .eq('email_hint', contactEmail)
    .maybeSingle()

  const patientId = existing?.id ?? null

  const { data: appt, error } = await sb
    .from('appointments')
    .insert({
      patient_id:        patientId,
      contact_name:      contactName,
      contact_email:     contactEmail,
      contact_whatsapp:  contactWhatsapp,
      appointment_date:  appointmentData.date?.split('T')[0],
      appointment_time:  appointmentData.time,
      city:              appointmentData.city,
      goal:              appointmentData.goal,
      body_parts:        appointmentData.bodyParts ?? [],
      pain_scale:        appointmentData.painScale,
      description:       appointmentData.description,
      status:            'pending_payment',
    })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  try {
    const { checkoutUrl } = await createCheckoutSession({
      amount:        COMMITMENT_FEE,
      description:   `Commitment Fee — PT Session ${appointmentData.date?.split('T')[0]}`,
      appointmentId: appt.id,
    })

    return NextResponse.json({
      appointmentId: appt.id,
      checkoutUrl,
      expiresAt: Date.now() + 15 * 60 * 1000,
    })
  } catch (err) {
    await sb.from('appointments').delete().eq('id', appt.id)
    return NextResponse.json({ error: err.message }, { status: 502 })
  }
}
