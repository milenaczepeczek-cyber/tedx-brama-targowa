import { CONTENT } from '../content'
import { useClock } from '../lib/hooks'
import { useLang } from '../lib/i18n'
import { LogoMark } from './Nav'

function Clock({ name, tz }: { name: string; tz: string }) {
  const t = useClock(tz)
  return <span className="clock"><small>{name}</small>{t}</span>
}

export default function FooterSection() {
  const { lang } = useLang()
  const { brand, footer } = CONTENT[lang]

  return (
    <footer className="foot">
      <div className="wrap foot__grid">
        <div className="foot__brand">
          <LogoMark large showLicense />
          <p className="foot__venues">{brand.venue}</p>
        </div>

        <div className="foot__clocks">
          {footer.clocks.map((c) => <Clock key={c.tz} {...c} />)}
        </div>

        <div className="foot__links">
          <a href={`mailto:${brand.email}`}>{brand.email}</a>
          {footer.links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
          ))}
        </div>

        <div className="foot__copy">
          <span>{footer.license} (<a href="https://www.ted.com" target="_blank" rel="noopener noreferrer">TED.com</a>)</span>
          <span>© 2026 {brand.name} · {footer.copyrightSuffix}</span>
        </div>
      </div>
    </footer>
  )
}
