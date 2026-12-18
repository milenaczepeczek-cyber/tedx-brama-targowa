import { useRef } from 'react'
import { hero } from '../content'
import { useScrollProgress } from '../lib/hooks'
import { scrollTo } from '../lib/lenis'
import BlackHole from './BlackHole'

// Cosmic opening Hero: keeps the 3D WebGL2 LED "TEDx / Brama Targowa" in space,
// paired with readable CTAs and a natural transition into the normal page below.
export default function Hero({ ready }: { ready: boolean }) {
  const wrap = useRef<HTMLElement>(null)
  const dive = useRef(0)

  useScrollProgress(wrap, (_, r) => {
    // Gentle subtle zoom as you scroll past the hero (no 340vh scroll trap or red flood)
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
        <div className="hero__badges">
          <span className="hbadge"><i>●</i> Biblioteka w Elblągu</span>
          <span className="hbadge"><i>●</i> Watch Party w Ratuszu</span>
        </div>

        <h1 className="hero__title">
          <span className="mask"><span>{hero.titleTop}</span></span>
          <span className="mask"><span>{hero.titleBottom}</span></span>
        </h1>

        <p className="hero__body">{hero.body}</p>

        <div className="hero__actions">
          <a
            href="#zapisy"
            className="btn"
            onClick={(e) => { e.preventDefault(); scrollTo('#zapisy') }}
          >
            {hero.primaryCta} <span>→</span>
          </a>
          <a
            href="#idea"
            className="btn btn--ghost"
            onClick={(e) => { e.preventDefault(); scrollTo('#idea') }}
          >
            {hero.secondaryCta}
          </a>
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
