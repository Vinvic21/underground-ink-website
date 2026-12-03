import useReveal from './useReveal.js'
import { business } from '../data/businessInfo.js'

export default function About() {
  const ref = useReveal()
  return (
    <section className="section" id="about">
      <div className="container about reveal" ref={ref}>
        <div className="about-text">
          <p className="eyebrow">About the shop</p>
          <h2>Tattooing in Hot Springs, Arkansas</h2>
          <p>
            {business.name} is a tattoo shop at {business.street} in {business.city}, Arkansas.
            The work shown here ranges from bold traditional designs to large black and grey pieces.
          </p>
          <p>
            Have a look at the photos, then book on WhatsApp to talk through your idea. Please check the
            opening hours below, as the shop is closed on Sundays and Mondays.
          </p>
          <ul className="tags">
            <li className="clay-sm">Tattoos</li>
            <li className="clay-sm">LGBTQ+ friendly</li>
            <li className="clay-sm">Open Tuesday – Saturday</li>
          </ul>
        </div>
        <figure className="about-photo clay">
          <img src="/images/tattoo-chair.webp" width="508" height="760" loading="lazy"
               alt="Black tattoo chair beside a red wall painted with the shop name" />
        </figure>
      </div>
    </section>
  )
}