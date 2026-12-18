import { brand, footerData } from '../content'
import { useClock } from '../lib/hooks'
import { LogoMark } from './Nav'

function Clock({ name, tz }: { name: string; tz: string }) {
  const t = useClock(tz)
  return <span className="clock"><small>{name}</small>{t}</span>
}

export default function FooterSection() {
  return (
    <footer className="foot">
      <div className="wrap foot__grid">
        <div className="foot__brand">
          <LogoMark large showLicense />
          <p className="foot__venues">{brand.venue}</p>
        </div>

        <div className="foot__clocks">
          {footerData.clocks.map((c) => <Clock key={c.name} {...c} />)}
        </div>

        <div className="foot__links">
          <a href={`mailto:${brand.email}`}>{brand.email}</a>
          {footerData.links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
          ))}
        </div>

        <div className="foot__copy">
          <span>{footerData.license} (<a href="https://www.ted.com" target="_blank" rel="noopener noreferrer">TED.com</a>)</span>
          <span>© 2026 {brand.name} · Elbląg · Przekraczając próg</span>
        </div>
      </div>
    </footer>
  )
}
