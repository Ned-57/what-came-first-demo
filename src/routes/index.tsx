import { Link, createFileRoute } from '@tanstack/react-router'
import {
  ArrowDownRight,
  ArrowRight,
  CalendarDays,
  Check,
  Clock3,
  Egg,
  Instagram,
  Leaf,
  MapPin,
  Scissors,
  ShoppingBag,
} from 'lucide-react'
import { useState, type FormEvent } from 'react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const services = [
  { name: 'The Good Cut', detail: 'Consultation, cut & finish', price: '$42', time: '45 min' },
  { name: 'Cut + Beard', detail: 'Full cut, beard shape & hot towel', price: '$58', time: '60 min' },
  { name: 'The Little Chick', detail: 'For ages 12 and under', price: '$28', time: '30 min' },
  { name: 'Just The Beard', detail: 'Shape, line-up & hot towel', price: '$26', time: '30 min' },
]

const plants = [
  {
    name: 'Swiss Cheese Plant',
    note: 'Big leaves, easy company',
    price: '$28',
    image: 'https://images.unsplash.com/photo-1614594575810-58f517a0be1c?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Prayer Plant',
    note: 'Painted leaves, pet friendly',
    price: '$18',
    image: 'https://images.unsplash.com/photo-1612363148951-15f16817648f?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Rubber Plant',
    note: 'Glossy, bold & low fuss',
    price: '$24',
    image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?auto=format&fit=crop&w=900&q=85',
  },
]

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  async function handleBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormStatus('submitting')
    const form = event.currentTarget
    const formData = new FormData(form)
    const encodedForm = new URLSearchParams()
    formData.forEach((value, key) => {
      if (typeof value === 'string') encodedForm.append(key, value)
    })

    try {
      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encodedForm.toString(),
      })

      if (!response.ok) throw new Error('Booking request failed')
      form.reset()
      setFormStatus('success')
    } catch {
      setFormStatus('error')
    }
  }

  return (
    <main>
      <header className="site-header">
        <a href="#top" className="brand-mark" aria-label="What Came First home">
          <span className="brand-question">?</span>
          <span>What Came First</span>
        </a>
        <button
          className="menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
          <span className="sr-only">Toggle navigation</span>
        </button>
        <nav id="site-nav" className={menuOpen ? 'site-nav is-open' : 'site-nav'}>
          <a href="#barber" onClick={() => setMenuOpen(false)}>The barber</a>
          <a href="#plants" onClick={() => setMenuOpen(false)}>House plants</a>
          <Link to="/welfare" onClick={() => setMenuOpen(false)}>Our rescued hens</Link>
          <a href="#visit" onClick={() => setMenuOpen(false)}>Visit</a>
          <a href="#book" className="nav-book" onClick={() => setMenuOpen(false)}>Book a chair</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <h1 className="sr-only">Trims, plants, and rescued chickens</h1>
        <a className="hero-panel hero-panel-trims" href="#barber">
          <img src="/images/barber-equipment.jpg" alt="Barber scissors, clippers, combs, and grooming equipment" />
          <div className="hero-panel-copy">
            <h2>TRIMS</h2>
            <p>Never leave disappointed</p>
          </div>
        </a>
        <a className="hero-panel hero-panel-plants" href="#plants">
          <img
            src="https://images.unsplash.com/photo-1614594575810-58f517a0be1c?auto=format&fit=crop&w=1200&q=90"
            alt="Lush houseplants filling a bright shop corner"
          />
          <div className="hero-panel-copy">
            <h2>PLANTS</h2>
            <p>Good-looking greenery, picked by hand.</p>
          </div>
        </a>
        <Link className="hero-panel hero-panel-rescued" to="/welfare">
          <img
            src="https://images.unsplash.com/photo-1569396116180-210c182bedb8?auto=format&fit=crop&w=1200&q=90"
            alt="Rescued chickens roaming freely outdoors"
          />
          <div className="hero-panel-copy">
            <h2>RESCUED</h2>
            <p>Roaming freely round the shop, be careful!</p>
          </div>
        </Link>
      </section>

      <div className="ticker" aria-label="Our specialties">
        <div>
          <span>Precision trims</span><i>✦</i><span>Exotic plants</span><i>✦</i><span>Rescued hens</span><i>✦</i>
          <span>Precision trims</span><i>✦</i><span>Exotic plants</span><i>✦</i><span>Rescued hens</span><i>✦</i>
        </div>
      </div>

      <section className="barber-section section-pad" id="barber">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow"><Scissors size={14} /> In the chair</p>
            <h2>A proper cut.<br />No nonsense.</h2>
          </div>
          <p>We cut hair with precision and care, always making sure every customer leaves with exactly what he needs. Inside you’ll also find some of the most exotic plants and a flock of loving hens, all looked after by our in-house botanists and hen carers, Corey and Ned.</p>
        </div>
        <div className="service-layout">
          <div className="service-image-wrap">
            <img src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1100&q=85" alt="Traditional barber tools and grooming products" />
            <span className="image-caption">Good conversation included free</span>
          </div>
          <div className="service-list">
            {services.map((service, index) => (
              <a href="#book" className="service-row" key={service.name}>
                <span className="service-number">0{index + 1}</span>
                <span className="service-name"><strong>{service.name}</strong><small>{service.detail}</small></span>
                <span className="service-time">{service.time}</span>
                <span className="service-price">{service.price}</span>
                <ArrowDownRight size={20} />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="plants-section section-pad" id="plants">
        <div className="plant-leaf" aria-hidden="true">☘</div>
        <div className="section-heading plants-heading">
          <p className="eyebrow light"><Leaf size={14} /> From our little greenhouse</p>
          <h2>Good-looking<br /><em>roommates.</em></h2>
          <p>Easy-going houseplants, hand-picked for real homes—not tropical glass palaces.</p>
        </div>
        <div className="plant-grid">
          {plants.map((plant, index) => (
            <article className={`plant-card plant-card-${index + 1}`} key={plant.name}>
              <div className="plant-image">
                <img src={plant.image} alt={plant.name} />
                <span className="plant-price">{plant.price}</span>
              </div>
              <div className="plant-meta">
                <div><h3>{plant.name}</h3><p>{plant.note}</p></div>
                <ShoppingBag size={20} />
              </div>
            </article>
          ))}
        </div>
        <p className="stock-note">Our shelf changes weekly. Pop in to see what’s growing.</p>
      </section>

      <section className="eggs-teaser section-pad">
        <div className="egg-illustration" aria-hidden="true"><span>WCF</span></div>
        <div className="eggs-copy">
          <p className="eyebrow"><Egg size={14} /> The honest egg</p>
          <h2>Good eggs come<br />from <em>good days.</em></h2>
          <p>Our hens scratch, dust-bathe, forage, flap, and generally do chicken things around the shop. If you find an egg, you can keep it.</p>
          <ul className="egg-facts">
            <li><Check size={17} /> Open pasture every day</li>
            <li><Check size={17} /> No cages, ever</li>
            <li><Check size={17} /> Collected and dated by hand</li>
          </ul>
          <Link className="button button-outline" to="/welfare">Read our welfare promise <ArrowRight size={18} /></Link>
        </div>
        <div className="eggs-image">
          <img src="https://images.unsplash.com/photo-1569396116180-210c182bedb8?auto=format&fit=crop&w=1100&q=85" alt="Free range hens exploring green pasture" />
          <span>Find one? Keep it.</span>
        </div>
      </section>

      <section className="booking-section" id="book">
        <div className="booking-intro">
          <p className="eyebrow light"><CalendarDays size={14} /> Save your seat</p>
          <h2>Ready for a<br /><em>fresh start?</em></h2>
          <p>Send us your preferred time. We’ll get back to you shortly to confirm your chair.</p>
          <div className="booking-details">
            <span><Clock3 size={18} /> Tue–Fri 9–6 · Sat 8–4</span>
            <span><MapPin size={18} /> 14 Market Lane, Greenfield</span>
          </div>
        </div>
        <div className="booking-form-wrap">
          {formStatus === 'success' ? (
            <div className="form-success" role="status">
              <span><Check size={34} /></span>
              <p className="eyebrow">Request received</p>
              <h3>Your chair is nearly yours.</h3>
              <p>Thanks! We’ll be in touch shortly to confirm the date and time.</p>
              <button className="text-link" type="button" onClick={() => setFormStatus('idle')}>Make another booking <ArrowRight size={17} /></button>
            </div>
          ) : (
            <form name="booking" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={handleBooking}>
              <input type="hidden" name="form-name" value="booking" />
              <p className="hidden-field"><label>Don’t fill this out: <input name="bot-field" /></label></p>
              <div className="field-grid">
                <label>YOUR NAME<input type="text" name="name" autoComplete="name" placeholder="e.g. Sam Green" required /></label>
                <label>EMAIL<input type="email" name="email" autoComplete="email" placeholder="sam@email.com" required /></label>
                <label>PHONE<input type="tel" name="phone" autoComplete="tel" placeholder="(555) 123-4567" required /></label>
                <label>SERVICE<select name="service" defaultValue="" required><option value="" disabled>Choose a service</option>{services.map((service) => <option key={service.name}>{service.name}</option>)}</select></label>
                <label>PREFERRED DATE<input type="date" name="date" required /></label>
                <label>PREFERRED TIME<select name="time" defaultValue="" required><option value="" disabled>Choose a time</option><option>Morning (9–12)</option><option>Afternoon (12–3)</option><option>Late afternoon (3–6)</option></select></label>
              </div>
              <label>ANYTHING WE SHOULD KNOW?<textarea name="notes" rows={3} placeholder="New style, big occasion, usual trim…" /></label>
              {formStatus === 'error' && <p className="form-error" role="alert">Something went wrong. Please try again, or call the shop.</p>}
              <button className="button button-yellow submit-button" type="submit" disabled={formStatus === 'submitting'}>
                {formStatus === 'submitting' ? 'Sending request…' : 'Request appointment'} <ArrowRight size={18} />
              </button>
              <p className="form-small">No payment needed. We’ll confirm before it’s official.</p>
            </form>
          )}
        </div>
      </section>

      <section className="visit-section section-pad" id="visit">
        <div className="visit-card">
          <p className="eyebrow"><MapPin size={14} /> Find the shop</p>
          <h2>Come for a trim,<br />leave with a plant baby under one arm and a hen under the other.</h2>
          <p>14 Market Lane<br />Greenfield, USA</p>
          <p><strong>Tue–Fri</strong> 9am–6pm<br /><strong>Saturday</strong> 8am–4pm<br /><strong>Sun–Mon</strong> Gone to the hens</p>
          <a className="text-link" href="mailto:hello@whatcamefirst.shop">hello@whatcamefirst.shop <ArrowRight size={17} /></a>
        </div>
        <div className="visit-image">
          <img src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1300&q=85" alt="Warm, welcoming barber shop interior" />
          <div className="open-sign">OPEN<br /><small>COME ON IN</small></div>
        </div>
      </section>

      <footer>
        <a href="#top" className="footer-logo"><span>?</span> What Came First</a>
        <p>Precision trims · Exotic plants · Rescued hens</p>
        <div className="footer-links">
          <a href="#barber">Trims</a><a href="#plants">Plants</a><Link to="/welfare">Welfare</Link><a href="#book">Book</a><a href="#" aria-label="Instagram"><Instagram size={18} /></a>
        </div>
        <small>© 2026 What Came First? Be good to your hair, plants & hens.</small>
      </footer>
    </main>
  )
}
