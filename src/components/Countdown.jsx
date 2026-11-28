import { useEffect, useState } from 'react'

export default function Countdown({ start, end }) {
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])

  const left = new Date(start).getTime() - now
  if (left <= 0) {
    return (
      <p className="script countdown-done">
        {now < new Date(end).getTime() ? 'The Muhurtham is now!' : 'Happily married. Thank you for your blessings!'}
      </p>
    )
  }

  const seconds = Math.floor(left / 1000)
  const units = [
    ['Days', Math.floor(seconds / 86400)],
    ['Hours', Math.floor(seconds / 3600) % 24],
    ['Mins', Math.floor(seconds / 60) % 60],
    ['Secs', seconds % 60],
  ]
  return (
    <div className="countdown">
      {units.map(([label, value]) => (
        <div key={label}>
          <strong>{String(value).padStart(2, '0')}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  )
}
