import useReveal from './useReveal.js'
import { business, directionsHref, whatsappHref } from '../data/businessInfo.js'

export default function Visit() {
  const ref = useReveal()
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', timeZone: 'America/Chicago' })
  return (
    <section className="section" id="visit">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Visit &amp; contact</p>
          <h2>Come see us</h2>
        </div>
        <div className="clay book reveal" id="book">
          <h3>How to book your tattoo</h3>
          <ol className="steps">
            <li><strong>Tap “Book with WhatsApp”.</strong> WhatsApp opens with a message already written to {business.name}.</li>
            <li><strong>Fill in your details.</strong> Add your name, idea, placement, size and preferred day and time.</li>
            <li><strong>Send it.</strong> The shop will reply on WhatsApp to confirm your appointment.</li>
          </ol>
          <a className="btn btn-wa" href={whatsappHref} target="_blank" rel="noopener noreferrer">Book with WhatsApp</a>
          <p className="muted">WhatsApp number: {business.whatsappDisplay}</p>
        </div>
        <div className="visit-grid reveal" ref={ref}>
          <div className="clay info">
            <h3>Location</h3>
            <address>
              {business.name}<br />
              {business.street}<br />
              {business.city}, {business.region} {business.postalCode}
            </address>
            <p><a className="link" href={directionsHref} target="_blank" rel="noopener noreferrer">Get directions on Google Maps</a></p>
            <h3>Contact</h3>
            <p><a className="link" href={whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp {business.whatsappDisplay}</a></p>
            <p className="muted">WhatsApp is the best way to book and to ask about tattoos and availability.</p>
          </div>
          <div className="clay info">
            <h3>Opening hours</h3>
            <table className="hours">
              <caption className="sr-only">Opening hours</caption>
              <tbody>
                {business.hours.map(h => (
                  <tr key={h.day} className={h.day === today ? 'today' : ''}>
                    <th scope="row">{h.day}</th>
                    <td>{h.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="muted">Hours can differ on public holidays. Please message us on WhatsApp to confirm.</p>
          </div>
        </div>
      </div>
    </section>
  )
}