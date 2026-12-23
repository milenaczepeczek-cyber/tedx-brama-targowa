import { CONTENT, TICKET_URL } from '../content'
import { useLang } from '../lib/i18n'
import TiltCard from './TiltCard'
import { TicketIcon } from './TicketModal'

export default function VenuesSection({
  onBuyTicket,
  onSelectSpace,
}: {
  onBuyTicket: () => void
  onSelectSpace: (spaceKey: 'biblioteka' | 'watch-party') => void
}) {
  const { lang } = useLang()
  const venues = CONTENT[lang].venues

  const handleVenueAction = (spaceKey: 'biblioteka' | 'watch-party') => {
    if (TICKET_URL.trim()) {
      onBuyTicket()
      return
    }
    onSelectSpace(spaceKey)
  }

  return (
    <section className="sec" id="miejsca">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="sec-eyebrow"><i aria-hidden /> {venues.eyebrow}</span>
            <h2 className="sec-title">{venues.title} <em>{venues.titleEm}</em></h2>
          </div>
          <p className="sec-sub">{venues.sub}</p>
        </div>

        <div className="venues-grid">
          {venues.list.map((v) => (
            <TiltCard key={v.id} className="venue-card" maxTilt={5}>
              <div className="venue-card__media">
                <img src={v.img} alt={v.alt} loading="lazy" decoding="async" />
                <span className="venue-card__badge">{v.badge}</span>
                <span className="venue-card__status">{v.status}</span>
              </div>
              <div className="venue-card__body">
                <span className="venue-card__place">{v.place}</span>
                <h3>{v.name}</h3>
                <p>{v.description}</p>
                <ul className="venue-card__list">
                  {v.highlights.map((h, i) => (
                    <li key={i}><span aria-hidden>✕</span> {h}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="venue-card__cta"
                  onClick={() => handleVenueAction(v.spaceKey)}
                >
                  <TicketIcon /> {v.ctaLabel} <span>→</span>
                </button>
              </div>
            </TiltCard>
          ))}
        </div>

        <div className="gallery-head">
          <h3>{venues.galleryTitle}</h3>
          <p>{venues.gallerySub}</p>
        </div>

        <div className="gallery-grid">
          {venues.gallery.map((g, i) => (
            <TiltCard key={i} className="gallery-card" maxTilt={6}>
              <div className="gallery-card__img">
                <img src={g.src} alt={g.title} loading="lazy" decoding="async" />
              </div>
              <div className="gallery-card__cap">
                <strong>{g.title}</strong>
                <span>{g.caption}</span>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}
