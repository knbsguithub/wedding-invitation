import { invite } from './data'

const couple = `${invite.groom.short} & ${invite.bride.short}`
const place = `${invite.venue.name}, ${invite.venue.address}`
const stamp = (iso) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(invite.venue.mapQuery)}`

export const googleCalendarUrl = (event) =>
  'https://calendar.google.com/calendar/render?' +
  new URLSearchParams({
    action: 'TEMPLATE',
    text: `${event.title}: ${couple}`,
    dates: `${stamp(event.start)}/${stamp(event.end)}`,
    location: place,
  })

// .ics file with both events, for Apple Calendar / Outlook
export function downloadIcs() {
  const esc = (s) => s.replace(/[\;,]/g, (c) => '\\' + c)
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wedding Invitation//EN']
  invite.events.forEach((e) => {
    lines.push(
      'BEGIN:VEVENT',
      `UID:${e.id}-20261206@wedding-invitation`,
      `DTSTAMP:${stamp(new Date().toISOString())}`,
      `DTSTART:${stamp(e.start)}`,
      `DTEND:${stamp(e.end)}`,
      `SUMMARY:${esc(`${e.title}: ${couple}`)}`,
      `LOCATION:${esc(place)}`,
      'END:VEVENT',
    )
  })
  lines.push('END:VCALENDAR')
  const url = URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/calendar' }))
  const a = Object.assign(document.createElement('a'), { href: url, download: 'wedding.ics' })
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

const shareText = () => {
  const [reception, muhurtham] = invite.events
  return [
    `You are invited to the wedding of ${couple}!`,
    `Reception: ${reception.date}, ${reception.time}`,
    `Muhurtham: ${muhurtham.date}, ${muhurtham.time}`,
    `Venue: ${place}`,
  ].join('\n')
}

// Include the page link only when the site is actually online
const pageUrl = () => (window.location.protocol.startsWith('http') ? window.location.href : '')

export const whatsappShare = () =>
  window.open(`https://wa.me/?text=${encodeURIComponent(`${shareText()}\n${pageUrl()}`.trim())}`, '_blank', 'noopener')
