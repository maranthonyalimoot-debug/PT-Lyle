import { google } from 'googleapis'

function getAuth() {
  const auth = new google.auth.OAuth2(
    process.env.GOOGLE_CALENDAR_CLIENT_ID,
    process.env.GOOGLE_CALENDAR_CLIENT_SECRET,
    process.env.GOOGLE_CALENDAR_REDIRECT_URI
  )
  auth.setCredentials({ refresh_token: process.env.GOOGLE_CALENDAR_REFRESH_TOKEN })
  return auth
}

/** Fetch all events from the primary calendar in a date range */
export async function getCalendarEvents(start, end) {
  const cal = google.calendar({ version: 'v3', auth: getAuth() })
  const res = await cal.events.list({
    calendarId:  'primary',
    timeMin:     start.toISOString(),
    timeMax:     end.toISOString(),
    singleEvents: true,
    orderBy:      'startTime',
  })
  return res.data.items ?? []
}

/** Register a Google Calendar push-notification watch channel */
export async function watchCalendar(webhookUrl, channelId) {
  const cal = google.calendar({ version: 'v3', auth: getAuth() })
  const res = await cal.events.watch({
    calendarId: 'primary',
    requestBody: {
      id:         channelId,
      type:       'web_hook',
      address:    webhookUrl,
      expiration: String(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
    },
  })
  return res.data
}

/** Extract "busy" (non-transparent, non-cancelled) events → blocked-slot rows */
export function extractBusySlots(events) {
  return events
    .filter((e) => e.status !== 'cancelled' && e.transparency !== 'transparent')
    .flatMap((e) => {
      const start = new Date(e.start?.dateTime ?? e.start?.date)
      const end   = new Date(e.end?.dateTime   ?? e.end?.date)
      return [{
        google_event_id: e.id,
        blocked_date:    start.toISOString().split('T')[0],
        blocked_start:   start.toTimeString().slice(0, 5),
        blocked_end:     end.toTimeString().slice(0, 5),
        source:          'google_calendar',
      }]
    })
}
