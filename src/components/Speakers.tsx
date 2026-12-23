import { CONTENT } from '../content'
import { useLang } from '../lib/i18n'
import { scrollTo } from '../lib/lenis'
import Ph from './Ph'
import TiltCard from './TiltCard'

export default function Speakers() {
  const { lang } = useLang()
  const speakers = CONTENT[lang].speakers

  return (
    <section className="sec sec--alt" id="speakers">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="sec-eyebrow"><i aria-hidden /> {speakers.eyebrow}</span>
            <h2 className="sec-title">{speakers.title} <em>{speakers.titleEm}</em></h2>
          </div>
          <p className="sec-sub">{speakers.sub}</p>
        </div>

        <div className="spk-grid">
          {speakers.slots.map((s) => (
            <TiltCard key={s.n} className="spk-card" maxTilt={6}>
              <Ph tone={s.tone} label={s.phLabel} className="spk-card__photo">
                <span className="spk-card__badge">{s.badge}</span>
              </Ph>
              <div className="spk-card__meta">
                <span className="spk-card__num">{speakers.slotLabel} {s.n}</span>
                <h3>{s.name}</h3>
                <p>{s.topic}</p>
              </div>
            </TiltCard>
          ))}
        </div>

        <div className="spk-note">
          <span>{speakers.noteQuestion}</span>
          <a href="#zapisy" onClick={(e) => { e.preventDefault(); scrollTo('#zapisy') }}>
            {speakers.noteCta}
          </a>
        </div>
      </div>
    </section>
  )
}
