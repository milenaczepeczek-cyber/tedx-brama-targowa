import { useState, type MouseEvent } from 'react'
import { CONTENT } from '../content'
import { useLang } from '../lib/i18n'
import { scrollTo } from '../lib/lenis'
import { TicketIcon } from './TicketModal'

export default function Nav({ onBuyTicket }: { onBuyTicket: () => void }) {
  const [open, setOpen] = useState(false)
  const { lang, setLang } = useLang()
  const c = CONTENT[lang]

  const go = (e: MouseEvent, href: string) => {
    e.preventDefault()
    setOpen(false)
    scrollTo(href)
  }

  const handleTicket = () => {
    setOpen(false)
    onBuyTicket()
  }

  return (
    <header className={`nav ${open ? 'is-open' : ''}`}>
      <div className="nav__bar">
        <a href="#top" className="nav__logo" aria-label={c.nav.ariaHome} onClick={(e) => go(e, '#top')}>
          <LogoMark />
        </a>

        <nav className="nav__links" aria-label={c.nav.ariaMain}>
          {c.nav.items.map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav__right">
          <div className="lang-switch" role="group" aria-label={c.nav.langLabel}>
            <button
              type="button"
              className={`lang-switch__btn ${lang === 'pl' ? 'is-active' : ''}`}
              onClick={() => setLang('pl')}
              aria-pressed={lang === 'pl'}
            >
              PL
            </button>
            <button
              type="button"
              className={`lang-switch__btn ${lang === 'en' ? 'is-active' : ''}`}
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
          </div>

          <button type="button" className="nav__cta nav__cta--ticket" onClick={handleTicket}>
            <TicketIcon />
            <span>{c.brand.buyTicket}</span>
          </button>

          <button className="nav__burger" aria-label={c.nav.ariaMenu} onClick={() => setOpen(!open)}>
            <i />
            <i />
          </button>
        </div>
      </div>

      <div className="nav__sheet">
        {c.nav.items.map((l) => (
          <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)}>
            {l.label}
          </a>
        ))}
        <button type="button" className="nav__sheet-ticket" onClick={handleTicket}>
          <TicketIcon /> {c.brand.buyTicket}
        </button>
      </div>
    </header>
  )
}

export function LogoMark({ large = false, showLicense = false }: { large?: boolean; showLicense?: boolean }) {
  const { lang } = useLang()
  const brand = CONTENT[lang].brand

  return (
    <span className={`tedx-logo ${large ? 'tedx-logo--lg' : ''}`}>
      <span className="tedx-logo__top">
        TED<sup className="tedx-logo__x">x</sup>
      </span>
      <span className="tedx-logo__sub">{brand.sub}</span>
      {showLicense && (
        <span className="tedx-logo__lic">
          <b>x</b> = {brand.licenseShort}
        </span>
      )}
    </span>
  )
}
