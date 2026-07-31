import { Link, createFileRoute } from '@tanstack/react-router'
import {
  ArrowDownRight,
  ArrowRight,
  Check,
  Instagram,
  Leaf,
  Scissors,
  ShoppingBag,
} from 'lucide-react'
import { useState, type FormEvent } from 'react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const services = [
  { name: 'Classic Haircut', detail: 'Consultation, cut and finish', price: '$42', time: '45 min' },
  { name: 'Haircut & Beard Trim', detail: 'Full cut, beard shape and line-up', price: '$58', time: '60 min' },
  { name: 'Skin Fade', detail: 'Skin fade with a clean finish', price: '$48', time: '50 min' },
  { name: 'Beard Trim', detail: 'Shape, line-up and conditioning', price: '$26', time: '30 min' },
  { name: 'Kids Haircut', detail: 'For ages 12 and under', price: '$28', time: '30 min' },
  { name: 'Hot Towel Shave', detail: 'Traditional shave and hot towel', price: '$38', time: '40 min' },
]

const plants = [
  {
    name: 'Swiss Cheese Plant',
    note: 'Big leaves, easy company',
    price: '$28',
    image: '/images/plants/swiss-cheese.jpg',
  },
  {
    name: 'Satin Pothos',
    note: 'Trailing leaves, silver freckles',
    price: '$18',
    image: '/images/plants/satin-pothos.jpg',
  },
  {
    name: 'Boxwood Topiary',
    note: 'Neat, evergreen & quietly grand',
    price: '$24',
    image: '/images/plants/boxwood-topiary.jpg',
  },
]

const henCrew = [
  {
    name: 'Corey',
    role: 'Barber & pasture checker',
    bio: 'Corey grew up on a chicken farm, swapped feed buckets for clippers, then realised he missed the morning rounds. He now opens the shop and the pasture gate.',
  },
  {
    name: 'Chris',
    role: 'Plant keeper & rescue softie',
    bio: 'Chris adopted one scruffy rescue hen and was immediately outnumbered. He keeps the greenhouse thriving and knows every bird by her walk.',
  },
  {
    name: 'Ned',
    role: 'Front desk & flock favourite',
    bio: 'Ned wandered in for a haircut, helped catch an adventurous hen, and never really left. He handles bookings, treats, and the occasional escape artist.',
  },
]

const mobileCrew = [
  {
    name: 'Corey',
    role: 'Cuts & Hen Care',
    bio: 'Precise with a trim, patient with the flock.',
    image: '/images/crew-corey.jpg',
    alt: 'Corey cutting a client’s hair in the barber shop',
  },
  {
    name: 'Chris',
    role: 'Plants & Good Company',
    bio: 'Keeps the greenery thriving and the shop feeling alive.',
    image: '/images/crew-chris.jpg',
    alt: 'Chris watering plants outside the barber shop with a hen on his shoulder',
  },
  {
    name: 'Ned',
    role: 'Barber, Plants & Hen Care',
    bio: 'Looks after whatever needs care, from fades to feathers.',
    image: '/images/crew-ned.jpg',
    alt: 'Ned caring for hens inside their wooden coop',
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
            src="https://images.unsplash.com/photo-1742459797518-5c8cec12e373?auto=format&fit=crop&w=1200&q=90"
            alt="Leafy houseplants arranged on a wooden table"
          />
          <div className="hero-panel-copy">
            <h2>PLANTS</h2>
            <p>Good-looking greenery, picked by hand.</p>
          </div>
        </a>
        <Link className="hero-panel hero-panel-rescued" to="/welfare">
          <img
            src="/images/rescued-hen.jpg"
            alt="A rescued hen standing outside the barber shop"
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
        <div className="section-heading split-heading barber-heading">
          <div>
            <p className="eyebrow"><Scissors size={14} /> In the chair</p>
            <h2>A proper cut.<br />No nonsense.</h2>
          </div>
          <p>We cut hair with precision and care, always making sure every customer leaves with exactly what he needs. Inside you’ll also find some of the most exotic plants and a flock of loving hens, all looked after by our in-house botanists and hen carers, Corey and Ned.</p>
        </div>
        <div className="service-layout">
          <div className="service-image-wrap">
            <img src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1300&q=85" alt="Warm, traditional barber shop interior" />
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

        <div className="booking-panel" id="book">
          <div className="booking-panel-heading">
            <p className="eyebrow"><Scissors size={14} /> Book your appointment</p>
            <h3>Choose your cut.<br />We’ll save the chair.</h3>
            <p>Send your preferred date and time. We’ll get back to you shortly to confirm.</p>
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

      <section className="hen-crew-section">
        <div className="hen-crew-heading section-pad">
          <p className="eyebrow">The people behind the pasture</p>
          <h2>Meet the hen crew.</h2>
          <p>Corey, Chris, and Ned are our expert hen handlers, part-time peacekeepers, and familiar faces around the barbershop.</p>
        </div>
        <div className="crew-image">
          <img src="/images/meet-the-hen-crew.png" alt="Corey, Chris, and Ned caring for hens beside the shop greenhouse" />
        </div>
        <div className="hen-crew-content section-pad">
          <div className="crew-bios">
            {henCrew.map((member, index) => (
              <article className="crew-bio" key={member.name}>
                <span>0{index + 1}</span>
                <h3>{member.name}</h3>
                <p className="crew-role">{member.role}</p>
                <p>{member.bio}</p>
              </article>
            ))}
          </div>
          <div className="mobile-crew-grid">
            {mobileCrew.map((member) => (
              <article className="mobile-crew-card" key={member.name}>
                <figure className="mobile-crew-portrait">
                  <img src={member.image} alt={member.alt} loading="lazy" />
                </figure>
                <div className="mobile-crew-copy">
                  <h3>{member.name}</h3>
                  <p className="crew-role">{member.role}</p>
                  <p>{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
          <aside className="crew-welfare-note">
            <div>
              <p className="eyebrow">Loved in, never tucked away</p>
              <h3>Shop hens with room to be hens.</h3>
              <p>The flock is part of the daily rhythm here: greeting regulars, inspecting the plants, and making sure no quiet corner stays quiet for long.</p>
            </div>
            <ul className="egg-facts">
              <li><Check size={17} /> Open pasture every day</li>
              <li><Check size={17} /> No cages, ever</li>
              <li><Check size={17} /> Collected and dated by hand</li>
            </ul>
            <Link className="button button-outline" to="/welfare">Read our welfare promise <ArrowRight size={18} /></Link>
          </aside>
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
