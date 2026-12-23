import { useRef } from 'react'
import { CONTENT } from '../content'
import { useScrollProgress } from '../lib/hooks'
import { useLang } from '../lib/i18n'
import { scrollTo } from '../lib/lenis'
import BlackHole from './BlackHole'
import Countdown from './Countdown'
import { TicketIcon } from './TicketModal'

// Cosmic opening Hero: keeps the 3D LED "TEDx / Brama Targowa" in space,
// paired with live countdown to June 12, 2026, "Buy Ticket" CTA, and bilingual content.
export default function Hero({ ready, onBuyTicket }: { ready: boolean; onBuyTicket: () => void }) {
  const wrap = useRef<HTMLElement>(null)
  const dive = useRef(0)
  const { lang } = useLang()
  const hero = CONTENT[lang].hero

  useScrollProgress(wrap, (_, r) => {
    const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height)))
    dive.current = p * 0.42
  })

  return (
    <section className={`hero hero--normal ${ready ? 'is-ready' : ''}`} id="top" ref={wrap}>
      <div className="hero__bg">
        <BlackHole diveRef={dive} />
        <div className="hero__vignette" aria-hidden />
        <div className="hero__fade-bottom" aria-hidden />
      </div>

      <div className="wrap hero__content">
        <div className="hero__grid">
          <div className="hero__main">
            <div className="hero__badges">
              <span className="hbadge hbadge--date">
                <i>●</i> {hero.dateBadge}
              </span>
              {hero.venueBadges.map((b) => (
                <span className="hbadge" key={b}>
                  <i>●</i> {b}
                </span>
              ))}
            </div>

            <h1 className="hero__title">
              <span className="mask"><span>{hero.titleTop}</span></span>
              <span className="mask"><span>{hero.titleBottom}</span></span>
            </h1>

            <p className="hero__body">{hero.body}</p>

            <div className="hero__actions">
              <button type="button" className="btn btn--ticket" onClick={onBuyTicket}>
                <TicketIcon />
                {hero.buyTicketCta} <span>→</span>
              </button>
              <a
                href="#zapisy"
                className="btn btn--ghost"
                onClick={(e) => { e.preventDefault(); scrollTo('#zapisy') }}
              >
                {hero.primaryCta}
              </a>
              <a
                href="#idea"
                className="btn btn--subtle"
                onClick={(e) => { e.preventDefault(); scrollTo('#idea') }}
              >
                {hero.secondaryCta}
              </a>
            </div>
          </div>

          <div className="hero__aside">
            <Countdown />
          </div>
        </div>
      </div>

      <a
        href="#idea"
        className="hero__scroll"
        onClick={(e) => { e.preventDefault(); scrollTo('#idea') }}
      >
        {hero.scrollHint}
        <svg viewBox="0 -960 960 960" aria-hidden>
          <path d="M480-160 240-400l56-56 144 144v-488h80v488l144-144 56 56-240 240Z" />
        </svg>
      </a>
    </section>
  )
}
