const BASE   = 'https://api.paymongo.com/v1'
const SECRET = () => process.env.PAYMONGO_SECRET_KEY

function auth() {
  return `Basic ${Buffer.from(SECRET() + ':').toString('base64')}`
}

async function pm(path, init = {}) {
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', Authorization: auth(), ...init.headers },
  })
  const json = await res.json()
  if (!res.ok) throw new Error(json.errors?.[0]?.detail ?? `PayMongo ${res.status}`)
  return json
}

/**
 * Creates a PayMongo Checkout Session.
 * Returns { checkoutUrl, sessionId }
 */
export async function createCheckoutSession({ amount, description, appointmentId, successUrl, cancelUrl }) {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL
  const json = await pm('/checkout_sessions', {
    method: 'POST',
    body: JSON.stringify({
      data: {
        attributes: {
          line_items: [{
            currency: 'PHP',
            amount,             // in centavos  e.g. 20000 = ₱200
            name:        'Commitment Fee — PT Lyle',
            description,
            quantity:    1,
          }],
          payment_method_types: ['gcash', 'paymaya', 'grab_pay', 'card'],
          success_url: successUrl ?? `${appUrl}/booking/success?appt=${appointmentId}`,
          cancel_url:  cancelUrl  ?? `${appUrl}/booking/cancelled`,
          reference_number: appointmentId,
          metadata: { appointment_id: appointmentId },
          description,
        },
      },
    }),
  })
  return {
    checkoutUrl: json.data.attributes.checkout_url,
    sessionId:   json.data.id,
  }
}

/** Verify PayMongo webhook signature */
export function verifyWebhookSignature(rawBody, sigHeader) {
  const secret = process.env.PAYMONGO_WEBHOOK_SECRET ?? ''
  const crypto = require('crypto')
  const expected = crypto.createHmac('sha256', secret).update(rawBody).digest('hex')
  return sigHeader === expected
}
