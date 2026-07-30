import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowLeft, Check, Egg, Feather, Heart, Home, Sprout, Sun } from 'lucide-react'

export const Route = createFileRoute('/welfare')({
  component: WelfarePage,
})

const standards = [
  { icon: Sun, title: 'Outside, every day', text: 'From sunrise to dusk, weather permitting, our hens roam open pasture with shade, shelter, and plenty to explore.' },
  { icon: Home, title: 'Safe at night', text: 'A clean, secure coop keeps the flock protected, dry, and comfortable when they settle in to roost.' },
  { icon: Sprout, title: 'A varied, natural diet', text: 'Balanced feed is supplemented by all the grasses, seeds, bugs, and greens they find while foraging.' },
  { icon: Feather, title: 'Room to be chickens', text: 'Dust bathing, scratching, perching, wing flapping, and nesting are not extras—they are the whole point.' },
]

function WelfarePage() {
  return (
    <main className="welfare-page">
      <header className="welfare-nav">
        <Link to="/" className="brand-mark"><span className="brand-question">?</span><span>What Came First</span></Link>
        <Link to="/" className="back-link"><ArrowLeft size={17} /> Back to the shop</Link>
      </header>

      <section className="welfare-hero">
        <div className="welfare-hero-copy">
          <p className="eyebrow"><Heart size={14} /> Our welfare promise</p>
          <h1>Happy hens.<br /><em>Surprise eggs.</em></h1>
          <p>We believe animal welfare should be simple to understand and easy to see. Our flock gets space, fresh air, attentive care, and the freedom to behave naturally.</p>
        </div>
        <div className="welfare-hero-image">
          <img src="https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=1400&q=90" alt="Healthy hens walking freely outdoors" />
          <div className="welfare-seal"><Egg size={27} /><strong>100%</strong><span>free range</span></div>
        </div>
      </section>

      <section className="promise-intro section-pad">
        <p className="large-number">04</p>
        <div><p className="eyebrow">The non-negotiables</p><h2>Four things every<br />chicken deserves.</h2></div>
        <p>Our approach starts with a simple question: does this let a chicken live a good chicken life? These four standards guide every choice we make.</p>
      </section>

      <section className="standards-grid section-pad">
        {standards.map((standard, index) => (
          <article key={standard.title}>
            <span className="standard-icon"><standard.icon size={28} /></span>
            <small>0{index + 1}</small>
            <h3>{standard.title}</h3>
            <p>{standard.text}</p>
          </article>
        ))}
      </section>

      <section className="day-section section-pad">
        <div className="day-image"><img src="https://images.unsplash.com/photo-1563409236340-c174b51cbb81?auto=format&fit=crop&w=1200&q=85" alt="Hen foraging in grass" /></div>
        <div className="day-copy">
          <p className="eyebrow light">A day in the flock</p>
          <h2>No cages.<br />No shortcuts.<br /><em>Lots of grass.</em></h2>
          <p>The coop doors open in the morning and the flock heads straight for the pasture. They spend their day roaming, scratching, resting under cover, and returning to private nest boxes to lay.</p>
          <div className="day-points">
            <span><Check size={16} /> Fresh water checked twice daily</span>
            <span><Check size={16} /> Clean bedding and nest boxes</span>
            <span><Check size={16} /> Daily health and behavior checks</span>
            <span><Check size={16} /> Secure, predator-proof nighttime coop</span>
          </div>
        </div>
      </section>

      <section className="egg-journey section-pad">
        <div className="section-heading split-heading">
          <div><p className="eyebrow"><Egg size={14} /> From nest to shop</p><h2>Laid here.<br />Found here.</h2></div>
          <p>There is no egg counter and no price list. If you happen to find one around the shop, it is yours to keep.</p>
        </div>
        <div className="journey-steps">
          <div><strong>01</strong><h3>Laid</h3><p>Each hen chooses the spot that feels right to her.</p></div>
          <div><strong>02</strong><h3>Spotted</h3><p>You might come across an egg while spending time in the shop.</p></div>
          <div><strong>03</strong><h3>Claimed</h3><p>If you find one before we do, simply let a member of the team know.</p></div>
          <div><strong>04</strong><h3>Yours</h3><p>Take it home with our compliments—no charge and no fuss.</p></div>
        </div>
      </section>

      <section className="welfare-cta">
        <p className="eyebrow light">Still curious?</p>
        <h2>Ask us anything.<br /><em>We mean it.</em></h2>
        <p>We are always happy to talk about how the flock lives, what they eat, and where your breakfast came from.</p>
        <Link className="button button-yellow" to="/">Visit the shop <ArrowLeft size={18} /></Link>
      </section>

      <footer>
        <Link to="/" className="footer-logo"><span>?</span> What Came First</Link>
        <p>Precision trims · Exotic plants · Rescued hens</p>
        <small>© 2026 What Came First? Good care comes first.</small>
      </footer>
    </main>
  )
}
