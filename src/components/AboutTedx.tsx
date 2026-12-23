import { CONTENT } from '../content'
import { useLang } from '../lib/i18n'
import TiltCard from './TiltCard'

export default function AboutTedx() {
  const { lang } = useLang()
  const aboutTedx = CONTENT[lang].aboutTedx

  return (
    <section className="sec sec--alt" id="tedx">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="sec-eyebrow"><i aria-hidden /> {aboutTedx.eyebrow}</span>
            <h2 className="sec-title">{aboutTedx.title} <em>{aboutTedx.titleEm}</em></h2>
          </div>
          <p className="sec-sub">{aboutTedx.lead}</p>
        </div>

        <div className="cards-3">
          {aboutTedx.cards.map((c, idx) => (
            <TiltCard key={idx} className="info-card" maxTilt={6}>
              <span className="info-card__tag">{c.tag}</span>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
              {c.link && (
                <a className="info-card__link" href={c.link.href} target="_blank" rel="noopener noreferrer">
                  {c.link.label} <span aria-hidden>↗</span>
                </a>
              )}
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}
