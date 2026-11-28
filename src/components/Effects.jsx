import { useEffect, useMemo, useRef, useState } from 'react'

export function Petals() {
  const petals = useMemo(
    () =>
      Array.from({ length: 18 }, () => ({
        left: `${Math.random() * 100}%`,
        animationDelay: `${-Math.random() * 14}s`,
        animationDuration: `${9 + Math.random() * 8}s`,
        scale: String(0.6 + Math.random() * 0.7),
      })),
    [],
  )
  return (
    <div className="petals" aria-hidden="true">
      {petals.map((style, i) => <span key={i} style={style} />)}
    </div>
  )
}

// Fades a section in when it scrolls into view
export function Reveal({ children, className = '', ...rest }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShown(true)
        observer.disconnect()
      }
    })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return (
    <section ref={ref} className={`card reveal ${shown ? 'shown' : ''} ${className}`} {...rest}>
      {children}
    </section>
  )
}
