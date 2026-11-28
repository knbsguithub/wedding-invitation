const ring = (n) => Array.from({ length: n }, (_, i) => (360 / n) * i)

export function Mandala({ className = '' }) {
  return (
    <svg className={`mandala ${className}`} viewBox="-100 -100 200 200" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="0.8">
        {[96, 90, 62, 34, 12].map((r) => <circle key={r} r={r} />)}
        {ring(24).map((a) => <path key={a} transform={`rotate(${a})`} d="M0-62C10-72 9-82 0-90C-9-82-10-72 0-62Z" />)}
        {ring(12).map((a) => <path key={a} transform={`rotate(${a})`} d="M0-34C16-44 14-54 0-62C-14-54-16-44 0-34Z" />)}
        {ring(8).map((a) => <path key={a} transform={`rotate(${a})`} d="M0-12C10-18 9-27 0-34C-9-27-10-18 0-12Z" />)}
        {ring(36).map((a) => <circle key={a} transform={`rotate(${a})`} cy="-93" r="1.4" />)}
      </g>
    </svg>
  )
}

export function Divider() {
  return (
    <svg className="divider" viewBox="0 0 240 24" aria-hidden="true">
      <path d="M8 12H90M150 12H232" stroke="currentColor" strokeWidth="1" />
      <path d="M120 2C126 8 126 16 120 22C114 16 114 8 120 2ZM116 12C108 4 100 8 96 12C100 16 108 20 116 12ZM124 12C132 4 140 8 144 12C140 16 132 20 124 12Z" fill="currentColor" />
      <circle cx="4" cy="12" r="2.5" fill="currentColor" />
      <circle cx="236" cy="12" r="2.5" fill="currentColor" />
    </svg>
  )
}

// Door hanging of marigolds and mango leaves
export function Toran() {
  return (
    <div className="toran" aria-hidden="true">
      {Array.from({ length: 40 }, (_, i) => (
        <svg key={i} viewBox="0 0 30 60" width="30" height="60">
          <path d="M0 5H30" stroke="#e9c46a" strokeWidth="2" />
          {i % 2 === 0 ? (
            <path d="M15 6C26 22 24 40 15 56C6 40 4 22 15 6ZM15 8V52" fill="#2f6b2f" stroke="#8fbf5a" strokeWidth="0.8" />
          ) : (
            <>
              <circle cx="15" cy="12" r="7" fill="#f59f00" />
              <circle cx="15" cy="24" r="6" fill="#ffc933" />
              <circle cx="15" cy="34" r="5" fill="#f59f00" />
            </>
          )}
        </svg>
      ))}
    </div>
  )
}

export function Diya() {
  return (
    <svg className="diya" viewBox="0 0 60 56" aria-hidden="true">
      <path className="flame" d="M30 4C40 18 39 28 30 30C21 28 20 18 30 4Z" fill="#ffb627" />
      <path d="M6 32H54C50 46 40 50 30 50C20 50 10 46 6 32Z" fill="currentColor" />
      <path d="M20 53H40" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}
