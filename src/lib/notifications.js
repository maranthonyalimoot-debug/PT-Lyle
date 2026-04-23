import twilio from 'twilio'

let _client = null
function client() {
  if (!_client) _client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN)
  return _client
}

const WA_FROM = () => process.env.TWILIO_WHATSAPP_NUMBER ?? 'whatsapp:+14155238886'
const SMS_FROM = () => process.env.TWILIO_PHONE_NUMBER

/** Send WhatsApp message via Twilio Business API */
export async function sendWhatsApp(to, body) {
  try {
    const msg = await client().messages.create({ from: WA_FROM(), to: `whatsapp:${to}`, body })
    return { success: true, sid: msg.sid }
  } catch (err) {
    console.error('[WhatsApp]', err.message)
    return { success: false, error: err.message }
  }
}

/** Send plain SMS */
export async function sendSMS(to, body) {
  try {
    const msg = await client().messages.create({ from: SMS_FROM(), to, body })
    return { success: true, sid: msg.sid }
  } catch (err) {
    console.error('[SMS]', err.message)
    return { success: false, error: err.message }
  }
}

// ─── Message builders ────────────────────────────────────────────────

export function msgLowBalance(name, remaining, renewUrl) {
  return `Hi ${name}! 👋\n\nYou have *${remaining} session remaining* in your PT package with Lyle.\n\nDon't lose your momentum — renew now:\n👉 ${renewUrl}\n\n— Lyle George Barrios, PTRP`
}

export function msgWaitlistSlot(name, date, time, claimUrl) {
  return `Hi ${name}! 🌟\n\nA slot just opened up:\n📅 *${date}* at *${time}*\n\nWant to move your session up and get relief sooner?\n👉 [Claim This Slot] ${claimUrl}\n\n⏳ Offer expires in 30 minutes.\n— Lyle George Barrios, PTRP`
}

export function msgConfirmation(name, date, time, city) {
  return `Hi ${name}! ✅\n\nYour session is *confirmed*:\n📅 ${date} at ${time}\n📍 ${city}\n\nPlease be ready 5 minutes before your appointment. Need to reschedule? Just reply here.\n— Lyle George Barrios, PTRP`
}
