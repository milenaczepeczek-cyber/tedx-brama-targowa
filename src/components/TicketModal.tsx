import { useEffect } from 'react'
import { CONTENT } from '../content'
import { useLang } from '../lib/i18n'
import { getLenis } from '../lib/lenis'

interface TicketModalProps {
  open: boolean
  onClose: () => void
  onSelectTier: (spaceKey: 'biblioteka' | 'watch-party') => void
}

export default function TicketModal({ open, onClose, onSelectTier }: TicketModalProps) {
  const { lang } = useLang()
  const t = CONTENT[lang].tickets

  useEffect(() => {
    if (!open) return
    const lenis = getLenis()
    lenis?.stop()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      lenis?.start()
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="tkt-modal" role="dialog" aria-modal="true" aria-labelledby="tkt-modal-title">
      <div className="tkt-modal__backdrop" onClick={onClose} />
      <div className="tkt-modal__box">
        <div className="tkt-modal__top">
          <div>
            <span className="sec-eyebrow"><i aria-hidden /> {t.eyebrow}</span>
            <h2 className="tkt-modal__title" id="tkt-modal-title">
              {t.title} <em>{t.titleEm}</em>
            </h2>
          </div>
          <button type="button" className="tkt-modal__close" onClick={onClose} aria-label={t.closeLabel}>
            {t.closeLabel} <span>✕</span>
          </button>
        </div>

        <p className="tkt-modal__sub">{t.subtitle}</p>

        <div className="tkt-modal__datebar">
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M7 2v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2H7Zm12 8H5v10h14V10Zm0-4H5v2h14V6Z" />
          </svg>
          <span>{t.dateInfo}</span>
        </div>

        <div className="tkt-tiers">
          {t.tiers.map((tier) => (
            <div key={tier.id} className={`tkt-card ${tier.id === 'biblioteka' ? 'tkt-card--primary' : ''}`}>
              <div className="tkt-card__head">
                <span className="tkt-card__badge">{tier.badge}</span>
                <span className="tkt-card__avail">{tier.availability}</span>
              </div>
              <h3>{tier.name}</h3>
              <span className="tkt-card__place">{tier.place}</span>
              <p className="tkt-card__desc">{tier.desc}</p>
              <ul className="tkt-card__list">
                {tier.perks.map((p, idx) => (
                  <li key={idx}><span aria-hidden>✓</span> {p}</li>
                ))}
              </ul>
              <button
                type="button"
                className={`btn btn--full ${tier.id === 'biblioteka' ? '' : 'btn--ghost'}`}
                onClick={() => onSelectTier(tier.id)}
              >
                {tier.cta} <span>→</span>
              </button>
            </div>
          ))}
        </div>

        <p className="tkt-modal__note">{t.note}</p>
      </div>
    </div>
  )
}

export function TicketIcon() {
  return (
    <svg className="ico-ticket" viewBox="0 0 24 24" aria-hidden>
      <path d="M22 10V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v4a2 2 0 1 1 0 4v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 1 1 0-4Zm-9 7.5h-2v-2h2v2Zm0-4.5h-2v-2h2v2Zm0-4.5h-2v-2h2v2Z" />
    </svg>
  )
}
