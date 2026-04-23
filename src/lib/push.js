import webpush from 'web-push'

let _configured = false
function ensureConfigured() {
  if (_configured) return
  webpush.setVapidDetails(
    `mailto:${process.env.VAPID_EMAIL ?? 'hello@ptlyle.com'}`,
    process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY ?? '',
    process.env.VAPID_PRIVATE_KEY ?? ''
  )
  _configured = true
}

/**
 * Send a Web Push notification to a stored subscription.
 * Returns { success, expired } — expired=true means the sub should be removed.
 */
export async function sendPush(subscription, payload) {
  ensureConfigured()
  try {
    await webpush.sendNotification(subscription, JSON.stringify(payload))
    return { success: true }
  } catch (err) {
    if (err.statusCode === 410 || err.statusCode === 404) {
      return { success: false, expired: true }
    }
    throw err
  }
}

/** Helper: build a waitlist slot-available notification payload */
export function buildSlotPayload(date, time, claimUrl) {
  return {
    title:   'Slot Available — PT Lyle',
    body:    `A session just opened for ${date} at ${time}. Claim it now!`,
    icon:    '/icon-192.png',
    badge:   '/icon-192.png',
    url:     claimUrl,
    actions: [{ action: 'claim', title: '⚡ Claim Slot' }],
  }
}
