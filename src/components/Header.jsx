import { useState } from 'react'
import { business, whatsappHref } from '../data/businessInfo.js'

const links = [
  { href: '#about', label: 'About' },
  { href: '#studio', label: 'Studio' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#visit', label: 'Visit' }
]

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <div className="container bar clay">
        <a className="brand" href="#top" aria-label={`${business.name}, home`}>
          <span className="brand-mark" aria-hidden="true">UI</span>
          <span className="brand-name">UnderGround <em>Ink</em></span>
        </a>
        <nav aria-label="Main" className={open ? 'nav open' : 'nav'}>
          <ul>
            {links.map(l => (
              <li key={l.href}><a href={l.href} onClick={() => setOpen(false)}>{l.label}</a></li>
            ))}
          </ul>
        </nav>
        <a className="btn btn-sm btn-wa hide-sm" href={whatsappHref} target="_blank" rel="noopener noreferrer">Book with WhatsApp</a>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(o => !o)}
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  )
}