import { speakers } from '../content'
import Ph from './Ph'

export default function Speakers() {
  return (
    <section className="spk" id="speakers">
      <div className="wrap">
        <div className="spk__head">
          <div>
            <span className="spk__eyebrow"><i aria-hidden /> {speakers.eyebrow}</span>
            <h2 className="display display--sm">{speakers.title} <em>{speakers.titleEm}</em></h2>
          </div>
          <p className="spk__sub">{speakers.sub}</p>
        </div>

        <div className="spk__grid">
          {speakers.slots.map((s) => (
            <article className="spk__card" key={s.n}>
              <Ph tone={s.tone} label={s.phLabel} className="spk__photo">
                <span className="spk__badge">{s.badge}</span>
              </Ph>
              <div className="spk__meta">
                <span className="spk__num">Slot {s.n}</span>
                <h3>{s.name}</h3>
                <p>{s.topic}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
