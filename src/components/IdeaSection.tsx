import { CONTENT } from '../content'
import { useLang } from '../lib/i18n'
import Sculpture3DX from './Sculpture3DX'
import TiltCard from './TiltCard'

export default function IdeaSection() {
  const { lang } = useLang()
  const idea = CONTENT[lang].idea

  return (
    <section className="sec sec--idea" id="idea">
      <div className="wrap">
        <div className="idea-grid">
          <div className="idea-copy">
            <span className="sec-eyebrow"><i aria-hidden /> {idea.eyebrow}</span>
            <h2 className="sec-title">{idea.title} <em>{idea.titleEm}</em></h2>
            <p className="sec-lead">{idea.lead}</p>
            {idea.paragraphs.map((p, idx) => (
              <p className="sec-p" key={idx}>{p}</p>
            ))}
          </div>

          <div className="idea-visual">
            <Sculpture3DX />
          </div>
        </div>

        <div className="metrics-grid">
          {idea.metrics.map((m, idx) => (
            <TiltCard key={idx} className="metric-card" maxTilt={6}>
              <strong className="metric-card__val">{m.value}</strong>
              <span className="metric-card__lbl">{m.label}</span>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}
