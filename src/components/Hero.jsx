import { directionsHref, whatsappHref } from '../data/businessInfo.js'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true" />
      <span className="blob b1" aria-hidden="true" />
      <span className="blob b2" aria-hidden="true" />
      <div className="container hero-inner">
        <p className="pill clay-sm">Tattoo parlor · Hot Springs, Arkansas</p>
        <h1>
          UnderGround
          <span>Ink</span>
        </h1>
        <p className="lede">
          A tattoo shop on Albert Pike Road in Hot Springs. Tap the button to book your tattoo on
          WhatsApp. A message is ready to send, just fill in your details.
        </p>
        <div className="actions">
          <a className="btn btn-wa" href={whatsappHref} target="_blank" rel="noopener noreferrer">Book with WhatsApp</a>
          <a className="btn btn-ghost" href={directionsHref} target="_blank" rel="noopener noreferrer">Get directions</a>
        </div>
      </div>
      <a className="scroll-cue clay-sm" href="#about" aria-label="Scroll to about section">↓</a>
    </section>
  )
}