import { aboutTedx } from '../content'

export default function AboutTedx() {
  return (
    <section className="tedx" id="tedx">
      <div className="wrap">
        <div className="tedx__head">
          <div>
            <span className="tedx__eyebrow"><i aria-hidden /> {aboutTedx.eyebrow}</span>
            <h2 className="display display--sm">{aboutTedx.title} <em>{aboutTedx.titleEm}</em></h2>
          </div>
          <p className="tedx__lead">{aboutTedx.lead}</p>
        </div>

        <div className="tedx__grid">
          {aboutTedx.cards.map((c, idx) => (
            <article className="tedx__card" key={idx}>
              <span className="tedx__tag">{c.tag}</span>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
              {c.link && (
                <a className="tedx__link" href={c.link.href} target="_blank" rel="noopener noreferrer">
                  {c.link.label} <span aria-hidden>↗</span>
                </a>
              )}
              <i className="br br--tl" /><i className="br br--tr" /><i className="br br--bl" /><i className="br br--br" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
