import { useEffect, useRef, useState } from 'react'
import { invite, themes, settings } from './data'
import { mapsUrl, googleCalendarUrl, downloadIcs, whatsappShare } from './utils'
import { Mandala, Divider, Toran, Diya } from './components/Ornaments'
import { Petals, Reveal } from './components/Effects'
import Countdown from './components/Countdown'

// A link such as  yoursite.com/?theme=ivory  also picks a colour
const initialTheme = () => {
  const asked = new URLSearchParams(window.location.search).get('theme')
  return themes.some((t) => t.id === asked) ? asked : settings.defaultTheme
}

export default function App() {
  const [opened, setOpened] = useState(false)
  const [theme, setTheme] = useState(initialTheme)
  const music = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [hasMusic, setHasMusic] = useState(true) // turns false if there is no music file
  const { invocation, blessings, hosts, groom, bride, venue, events } = invite
  const muhurtham = events.find((e) => e.id === 'muhurtham')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim()
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', bg)
  }, [theme])

  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden'
  }, [opened])

  // Browsers only allow sound after a tap, so this is called from button clicks
  const playMusic = () => music.current.play().catch(() => { })
  const toggleMusic = () => (music.current.paused ? playMusic() : music.current.pause())
  const openInvitation = () => {
    setOpened(true)
    playMusic()
  }

  // Stop the music when the guest switches to another app or tab
  useEffect(() => {
    let resume = false
    const onVisibility = () => {
      if (document.hidden) {
        resume = !music.current.paused
        music.current.pause()
      } else if (resume) playMusic()
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  return (
    <>
      <audio
        ref={music}
        src={`${import.meta.env.BASE_URL}music.mp3`}
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setHasMusic(false)}
      />
      {opened && hasMusic && (
        <button className="music" onClick={toggleMusic} aria-label={playing ? 'Pause music' : 'Play music'}>
          {playing ? '🔊' : '🔇'}
        </button>
      )}

      <div className={`cover ${opened ? 'open' : ''}`} inert={opened}>
        <div className="door left" />
        <div className="door right" />
        <div className="cover-content">
          <p className="invocation-line">|| {invocation[0]} ||</p>
          <div className="seal">
            <Mandala />
            <span className="script">V <small>&amp;</small> D</span>
          </div>
          <h2 className="script">{groom.short} weds {bride.short}</h2>
          <p>06 · 12 · 2026</p>
          <button className="btn primary" onClick={openInvitation}>Open Invitation</button>
        </div>
      </div>

      {opened && <Petals />}

      <main inert={!opened}>
        <Toran />

        <header className="hero">
          <Mandala className="backdrop" />
          <Diya />
          {invocation.map((line) => <p key={line} className="invocation-line">|| {line} ||</p>)}
          <h1 className="script">
            {groom.short}
            <span>weds</span>
            {bride.short}
          </h1>
          <p className="hero-date">{invite.weddingDate}</p>
          <a className="btn ghost" href="#invitation">View Details ↓</a>
        </header>

        <Reveal id="invitation">
          <h3>Blessings of</h3>
          <p className="name">{blessings.names}</p>
          <p className="small">{blessings.place}</p>
          <Divider />
          <p className="name">{hosts.names}</p>
          <p className="small">{hosts.roles}</p>
          <p className="small">{hosts.address}</p>
          <Divider />
          <p className="message">{invite.message}</p>
        </Reveal>

        <Reveal className="couple">
          <p className="person">{groom.name}</p>
          <p className="degree">{groom.degree}</p>
          <div className="union" role="img" aria-label="joined with">🤝</div>
          <p className="person">{bride.name}</p>
          <p className="degree">{bride.degree}</p>
          <p className="small">({bride.parents})</p>
          <p className="small">({bride.parentsRole})</p>
          <p className="small">{bride.address}</p>
        </Reveal>

        <Reveal>
          <h3>Save the Date</h3>
          <p className="message">On {invite.weddingDate}</p>
          <p className="name">at “{venue.name}”</p>
          <p className="small">{venue.address}</p>
          <Countdown start={muhurtham.start} end={muhurtham.end} />
          <div className="actions">
            <a className="btn primary" href={mapsUrl} target="_blank" rel="noreferrer">📍 Get Directions</a>
          </div>
        </Reveal>

        <Reveal id="events">
          <h3>Celebrations</h3>
          <div className="events">
            {events.map((event) => (
              <article key={event.id}>
                <h4>{event.title}</h4>
                <p className="name">{event.date}</p>
                <p>{event.time}</p>
                {event.extra && <p className="lagna">{event.extra}</p>}
                <a className="btn ghost" href={googleCalendarUrl(event)} target="_blank" rel="noreferrer">
                  + Google Calendar
                </a>
              </article>
            ))}
          </div>
          <button className="link" onClick={downloadIcs}>Apple / Outlook calendar (both events)</button>
        </Reveal>

        <Reveal>
          <h3>Yours</h3>
          {invite.yours.map((n) => <p key={n} className="name">{n}</p>)}
          <Divider />
          <h3>With Best Compliments From</h3>
          {invite.compliments.map((n) => <p key={n} className="compliment">{n}</p>)}
          <div className="actions">
            <button className="btn primary" onClick={whatsappShare}>Share on WhatsApp</button>
          </div>
        </Reveal>

        <footer>
          <Diya />
          <p className="invocation-line">|| {invocation[2]} ||</p>
        </footer>

        {settings.showThemePicker && (
          <div className="themes" role="group" aria-label="Colour theme">
            {themes.map((t) => (
              <button
                key={t.id}
                className={t.id === theme ? 'active' : ''}
                aria-pressed={t.id === theme}
                onClick={() => setTheme(t.id)}
              >
                <i style={{ background: `linear-gradient(135deg, ${t.swatch[0]} 50%, ${t.swatch[1]} 50%)` }} />
                {t.label}
              </button>
            ))}
          </div>
        )}



        <nav className="bar">
          <a href={mapsUrl} target="_blank" rel="noreferrer">📍<span>Venue</span></a>
          <a href="#events">📅<span>Events</span></a>
          <button onClick={whatsappShare}>💬<span>Share</span></button>
        </nav>


        <footer>
          <p className="credit">
            Created by{' '}
            <a href="https://www.instagram.com/karthik.bhardwaja18/" target="_blank" rel="noopener noreferrer">
              Karthik Bhardwaja
            </a>
          </p>
        </footer>
      </main>
    </>
  )
}