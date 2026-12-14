import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import {
  PLACEHOLDERS,
  aboutImage,
  galleryImages,
  hours,
  savoryCrepes,
  sweetCrepes,
} from './data'
import './App.css'

const navLinks = [
  { href: '#menu', label: 'Menu' },
  { href: '#about', label: 'About' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#visit', label: 'Visit' },
  { href: '#contact', label: 'Order' },
]

function App() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
    event.currentTarget.reset()
  }

  return (
    <>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <a className="logo" href="#top" onClick={closeMenu}>
          Dream <span>Crepes</span>
        </a>
        <nav className="nav" aria-label="Primary">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <a className="nav-cta" href="#contact">
            Order ahead
          </a>
        </nav>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
        </button>
      </header>

      <nav
        id="mobile-nav"
        className={`mobile-nav${menuOpen ? ' is-open' : ''}`}
        aria-label="Mobile"
      >
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={closeMenu}>
            {link.label}
          </a>
        ))}
        <a href="#contact" onClick={closeMenu}>
          Order ahead
        </a>
      </nav>

      <main id="top">
        <section className="hero" aria-label="Welcome">
          <div className="hero-media">
            <img
              src="/images/hero.jpg"
              alt="Golden crepes with strawberry jam and cream (placeholder photo)"
              width={1800}
              height={1200}
              fetchPriority="high"
            />
          </div>
          <div className="hero-content">
            <h1 className="brand-mark">Dream Crepes</h1>
            <p className="hero-lead">
              Thin, golden crepes folded fresh to order — sweet comfort and savory
              favorites in every bite.
            </p>
            <div className="cta-row">
              <a className="btn btn-primary" href="#menu">
                View the menu
              </a>
              <a className="btn btn-ghost" href="#contact">
                Order ahead
              </a>
            </div>
          </div>
        </section>

        <aside className="placeholder-banner" aria-label="Content placeholders">
          <strong>Placeholder content:</strong> menu prices, hours, address, phone,
          email, and photography below are temporary stand-ins until real shop
          details are provided. See the README for the full list.
        </aside>

        <section id="menu" className="section">
          <div className="section-head">
            <p className="eyebrow">Menu</p>
            <h2>Sweet folds & savory classics</h2>
            <p>
              Every crepe starts with our light batter, cooked thin on a hot plate,
              then finished with fillings you can taste.
            </p>
          </div>
          <div className="menu-grid">
            <div className="menu-column">
              <h3>Sweet</h3>
              <ul className="menu-list">
                {sweetCrepes.map((item) => (
                  <li className="menu-item" key={item.name}>
                    <h4>{item.name}</h4>
                    <span className="price">{item.price}</span>
                    <p>{item.description}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="menu-column">
              <h3>Savory</h3>
              <ul className="menu-list">
                {savoryCrepes.map((item) => (
                  <li className="menu-item" key={item.name}>
                    <h4>{item.name}</h4>
                    <span className="price">{item.price}</span>
                    <p>{item.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="about">
            <div className="about-copy">
              <div className="section-head">
                <p className="eyebrow">About</p>
                <h2>A little French comfort, made for your neighborhood</h2>
              </div>
              <p>
                Dream Crepes began with a simple idea: a warm, unhurried crepe
                should feel like a small celebration. We mix batter daily, fold to
                order, and keep the menu focused so every plate stays special.
              </p>
              <p>
                Whether you stop in for a lemon-sugar classic or a ham and Gruyère
                lunch, we hope the first bite feels like something you dreamt of.
              </p>
            </div>
            <figure className="about-figure">
              <img
                src={aboutImage.src}
                alt={aboutImage.alt}
                width={900}
                height={1100}
                loading="lazy"
              />
            </figure>
          </div>
        </section>

        <section id="gallery" className="section">
          <div className="section-head">
            <p className="eyebrow">Gallery</p>
            <h2>Fresh off the griddle</h2>
            <p>
              A peek at the plates we love to fold — placeholder photos until your
              own crepe shots land.
            </p>
          </div>
          <div className="gallery-grid">
            {galleryImages.map((image) => (
              <figure key={image.src}>
                <img
                  src={image.src}
                  alt={image.alt}
                  width={600}
                  height={600}
                  loading="lazy"
                />
              </figure>
            ))}
          </div>
        </section>

        <section id="visit" className="section">
          <div className="section-head">
            <p className="eyebrow">Visit</p>
            <h2>Find us &amp; plan your stop</h2>
            <p>
              Swing by for dine-in, takeaway, or a quick order-ahead pickup when
              you are on the move.
            </p>
          </div>
          <div className="visit-grid">
            <div className="visit-block">
              <h3>Location</h3>
              <p>
                123 Batter Lane
                <br />
                Your City, ST 00000
                <br />
                (placeholder address)
              </p>
              <p style={{ marginTop: '1rem' }}>
                Phone: (555) 014-2737
                <br />
                Email: hello@dreamcrepes.example
              </p>
              <h3 style={{ marginTop: '1.75rem' }}>Hours</h3>
              <ul className="hours-list">
                {hours.map((row) => (
                  <li key={row.day}>
                    <strong>{row.day}</strong>
                    <span>{row.time}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="map-placeholder" role="img" aria-label="Map placeholder">
              <div>
                <strong>Map coming soon</strong>
                Drop in a Google Maps embed or storefront photo once the address
                is confirmed.
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="section-head">
            <p className="eyebrow">Contact &amp; order</p>
            <h2>Order ahead or say hello</h2>
            <p>
              Send a pickup request or a question. This form is a front-end demo —
              wire it to your email or ordering tool when ready.
            </p>
          </div>
          <div className="contact-panel">
            <div className="contact-aside">
              <p>
                Prefer to call? Reach us at{' '}
                <a href="tel:+15550142737">(555) 014-2737</a> during open hours.
              </p>
              <p>
                For catering or private events, email{' '}
                <a href="mailto:hello@dreamcrepes.example">
                  hello@dreamcrepes.example
                </a>
                .
              </p>
              <p>
                Still needed from you:{' '}
                {PLACEHOLDERS.slice(0, 3).join('; ').toLowerCase()}.
              </p>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="name">Name</label>
                <input id="name" name="name" type="text" required autoComplete="name" />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                />
              </div>
              <div className="field">
                <label htmlFor="order-type">I am looking to</label>
                <select id="order-type" name="orderType" defaultValue="pickup">
                  <option value="pickup">Order for pickup</option>
                  <option value="question">Ask a question</option>
                  <option value="catering">Plan catering</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  placeholder="Crepe favorites, pickup time, party size…"
                />
              </div>
              <button className="btn btn-solid" type="submit">
                Send message
              </button>
              <p className="form-note">
                Demo only — submissions stay in the browser and are not emailed yet.
              </p>
              {submitted ? (
                <p className="form-success" role="status">
                  Thanks! Your note was captured locally. Connect a form backend to
                  deliver real requests.
                </p>
              ) : null}
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <strong>Dream Crepes</strong>
        <span>Placeholder site · replace copy, menu, and photos with yours</span>
      </footer>
    </>
  )
}

export default App
