import { useState, type MouseEvent } from 'react'
import { brand, nav } from '../content'
import { scrollTo } from '../lib/lenis'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const go = (e: MouseEvent, href: string) => { e.preventDefault(); setOpen(false); scrollTo(href) }
  return (
    <header className={`nav ${open ? 'is-open' : ''}`}>
      <div className="nav__bar">
        <a href="#top" className="nav__logo" aria-label="TEDxBramaTargowa — Start" onClick={(e) => go(e, '#top')}>
          <LogoMark />
        </a>
        <nav className="nav__links" aria-label="Nawigacja główna">
          {nav.map((l) => <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)}>{l.label}</a>)}
        </nav>
        <a href="#departures" className="nav__cta" onClick={(e) => go(e, '#departures')}>{brand.cta}</a>
        <button className="nav__burger" aria-label="Menu" onClick={() => setOpen(!open)}><i /><i /></button>
      </div>
      <div className="nav__sheet">
        {nav.map((l) => <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)}>{l.label}</a>)}
        <a href="#departures" onClick={(e) => go(e, '#departures')}>{brand.cta}</a>
      </div>
    </header>
  )
}

export function LogoMark({ large = false, showLicense = false }: { large?: boolean; showLicense?: boolean }) {
  return (
    <span className={`tedx-logo ${large ? 'tedx-logo--lg' : ''}`}>
      <span className="tedx-logo__top">TED<sup className="tedx-logo__x">x</sup></span>
      <span className="tedx-logo__sub">{brand.sub}</span>
      {showLicense && <span className="tedx-logo__lic"><b>x</b> = independently organized TED event</span>}
    </span>
  )
}
