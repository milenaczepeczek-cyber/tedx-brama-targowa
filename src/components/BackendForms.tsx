import { useEffect, useState, type FormEvent } from 'react'
import { brand } from '../content'
import TiltCard from './TiltCard'

interface SubmissionReg {
  id: string
  name: string
  email: string
  space: string
  note: string
  createdAt: string
}

interface SubmissionMsg {
  id: string
  name: string
  email: string
  message: string
  createdAt: string
}

const SPACE_LABELS: Record<string, string> = {
  biblioteka: 'Biblioteka w Elblągu (scena główna)',
  'watch-party': 'Watch Party w Ratuszu',
  oba: 'Obie przestrzenie',
  wolontariat: 'Wolontariat / Zespół',
  partner: 'Partnerstwo',
  prelegent: 'Propozycja prelegenta',
}

export default function BackendForms() {
  const [apiBase, setApiBase] = useState<string | null>(null)
  const [regCount, setRegCount] = useState<number>(0)

  // Registration form state
  const [rName, setRName] = useState('')
  const [rEmail, setREmail] = useState('')
  const [rSpace, setRSpace] = useState('biblioteka')
  const [rNote, setRNote] = useState('')
  const [rConsent, setRConsent] = useState(false)
  const [rStatus, setRStatus] = useState<{ kind: 'idle' | 'busy' | 'ok' | 'err'; text?: string; id?: string }>({ kind: 'idle' })

  // Contact form state
  const [cName, setCName] = useState('')
  const [cEmail, setCEmail] = useState('')
  const [cMsg, setCMsg] = useState('')
  const [cStatus, setCStatus] = useState<{ kind: 'idle' | 'busy' | 'ok' | 'err'; text?: string }>({ kind: 'idle' })
  const [copied, setCopied] = useState(false)

  // Organizer admin modal state (available when connected to local Node backend)
  const [adminOpen, setAdminOpen] = useState(false)
  const [adminData, setAdminData] = useState<{ registrations: SubmissionReg[]; messages: SubmissionMsg[] } | null>(null)

  useEffect(() => {
    let cancelled = false
    async function detectBackend() {
      const candidates = location.protocol === 'file:' ? ['http://localhost:5630'] : ['', 'http://localhost:5630']
      for (const base of candidates) {
        try {
          const res = await fetch(`${base}/api/health`, { method: 'GET' })
          if (!res.ok) continue
          const data = await res.json()
          if (data && data.ok && !cancelled) {
            setApiBase(base)
            setRegCount(Number(data.registrationsCount || 0))
            return
          }
        } catch {
          // try next candidate
        }
      }
    }
    detectBackend()
    return () => { cancelled = true }
  }, [])

  const loadAdmin = async () => {
    if (apiBase === null) return
    setAdminOpen(true)
    try {
      const res = await fetch(`${apiBase}/api/submissions`)
      if (res.ok) {
        const data = await res.json()
        setAdminData({ registrations: data.registrations || [], messages: data.messages || [] })
      }
    } catch {
      setAdminData(null)
    }
  }

  const submitRegistration = async (e: FormEvent) => {
    e.preventDefault()
    if (rName.trim().length < 2) {
      setRStatus({ kind: 'err', text: 'Podaj imię i nazwisko (min. 2 znaki).' })
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(rEmail.trim())) {
      setRStatus({ kind: 'err', text: 'Podaj poprawny adres e-mail.' })
      return
    }
    if (!rConsent) {
      setRStatus({ kind: 'err', text: 'Zaznacz zgodę na kontakt w sprawie wydarzenia.' })
      return
    }

    setRStatus({ kind: 'busy' })

    if (apiBase !== null) {
      try {
        const res = await fetch(`${apiBase}/api/registrations`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: rName.trim(),
            email: rEmail.trim(),
            space: rSpace,
            note: rNote.trim(),
            consent: rConsent,
          }),
        })
        const data = await res.json()
        if (!res.ok || !data.ok) {
          setRStatus({ kind: 'err', text: data.error || 'Nie udało się zapisać zgłoszenia.' })
          return
        }
        setRegCount(Number(data.totalRegistrations ?? regCount + 1))
        setRStatus({ kind: 'ok', text: data.message, id: data.id })
        setRName(''); setREmail(''); setRNote(''); setRConsent(false)
        return
      } catch {
        // Fallback below if server disconnected
      }
    }

    // Static fallback (e.g. GitHub Pages without Node runtime)
    const subject = encodeURIComponent(`TEDxBramaTargowa — Zapis: ${SPACE_LABELS[rSpace] || rSpace}`)
    const body = encodeURIComponent(`Imię i nazwisko: ${rName}\nE-mail: ${rEmail}\nWybór: ${SPACE_LABELS[rSpace] || rSpace}\nNotatka: ${rNote || '-'}`)
    window.location.href = `mailto:${brand.email}?subject=${subject}&body=${body}`
    setRStatus({
      kind: 'ok',
      text: 'Otworzyliśmy program pocztowy z gotowym zgłoszeniem (tryb statyczny GitHub Pages). Po uruchomieniu serwera Node zgłoszenia zapisują się bezpośrednio w bazie.',
    })
  }

  const submitContact = async (e: FormEvent) => {
    e.preventDefault()
    if (cName.trim().length < 2) {
      setCStatus({ kind: 'err', text: 'Podaj swoje imię.' })
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cEmail.trim())) {
      setCStatus({ kind: 'err', text: 'Podaj poprawny adres e-mail.' })
      return
    }
    if (cMsg.trim().length < 5) {
      setCStatus({ kind: 'err', text: 'Wpisz wiadomość (min. 5 znaków).' })
      return
    }

    setCStatus({ kind: 'busy' })

    if (apiBase !== null) {
      try {
        const res = await fetch(`${apiBase}/api/contact`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: cName.trim(), email: cEmail.trim(), message: cMsg.trim() }),
        })
        const data = await res.json()
        if (!res.ok || !data.ok) {
          setCStatus({ kind: 'err', text: data.error || 'Błąd wysyłki wiadomości.' })
          return
        }
        setCStatus({ kind: 'ok', text: `${data.message} (ID: ${data.id})` })
        setCName(''); setCEmail(''); setCMsg('')
        return
      } catch {
        // fallback below
      }
    }

    const subject = encodeURIComponent(`Kontakt ze strony TEDxBramaTargowa — ${cName}`)
    const body = encodeURIComponent(`Od: ${cName} (${cEmail})\n\n${cMsg}`)
    window.location.href = `mailto:${brand.email}?subject=${subject}&body=${body}`
    setCStatus({ kind: 'ok', text: 'Otworzyliśmy program pocztowy z Twoją wiadomością.' })
  }

  const copyEmail = () => {
    navigator.clipboard?.writeText(brand.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  return (
    <section className="sec sec--alt" id="zapisy">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="sec-eyebrow"><i aria-hidden /> Rejestracja zainteresowanych i kontakt</span>
            <h2 className="sec-title">Zostaw kontakt <em>przed startem</em></h2>
          </div>
          <div className="api-bar">
            {apiBase !== null ? (
              <>
                <span className="api-pill api-pill--live">
                  <i aria-hidden /> Backend API połączony · Zapisanych: <b>{regCount}</b>
                </span>
                <button type="button" className="api-admin-btn" onClick={loadAdmin}>
                  Panel zgłoszeń / CSV
                </button>
              </>
            ) : (
              <span className="api-pill">
                Tryb statyczny · Zgłoszenia kierowane na {brand.email}
              </span>
            )}
          </div>
        </div>

        <div className="forms-grid">
          {/* FORMULARZ 1: ZAPISY / POWIADOMIENIA */}
          <TiltCard className="form-card" maxTilt={3}>
            <span className="info-card__tag">Lista powiadomień · Przekraczając próg</span>
            <h3>Powiadom mnie o biletach i szczegółach</h3>
            <p className="form-card__desc">
              Wybierz, która przestrzeń lub forma współpracy Cię interesuje. Damy Ci znać, gdy tylko ogłosimy prelegentów i otworzymy rejestrację.
            </p>

            <form className="clean-form" onSubmit={submitRegistration} noValidate>
              <div className="fgroup">
                <label htmlFor="reg-name">Imię i nazwisko *</label>
                <input
                  id="reg-name"
                  type="text"
                  placeholder="np. Anna Nowak"
                  value={rName}
                  onChange={(e) => setRName(e.target.value)}
                  required
                />
              </div>

              <div className="fgroup">
                <label htmlFor="reg-email">Adres e-mail *</label>
                <input
                  id="reg-email"
                  type="email"
                  placeholder="anna@przyklad.pl"
                  value={rEmail}
                  onChange={(e) => setREmail(e.target.value)}
                  required
                />
              </div>

              <fieldset className="fchips">
                <legend>Interesuje mnie:</legend>
                {Object.entries(SPACE_LABELS).map(([val, label]) => (
                  <label key={val} className={`fchip ${rSpace === val ? 'is-on' : ''}`}>
                    <input
                      type="radio"
                      name="space"
                      value={val}
                      checked={rSpace === val}
                      onChange={() => setRSpace(val)}
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </fieldset>

              <div className="fgroup">
                <label htmlFor="reg-note">Dodatkowa informacja (opcjonalnie)</label>
                <textarea
                  id="reg-note"
                  rows={2}
                  placeholder="np. propozycja tematu / prelegenta lub pytanie..."
                  value={rNote}
                  onChange={(e) => setRNote(e.target.value)}
                />
              </div>

              <label className="fconsent">
                <input
                  type="checkbox"
                  checked={rConsent}
                  onChange={(e) => setRConsent(e.target.checked)}
                />
                <span>Wyrażam zgodę na kontakt mailowy w sprawie wydarzenia TEDxBramaTargowa w Elblągu.</span>
              </label>

              {rStatus.kind === 'err' && <p className="fmsg fmsg--err" role="alert">{rStatus.text}</p>}
              {rStatus.kind === 'ok' && (
                <div className="fmsg fmsg--ok" role="status">
                  <strong>✓ Zgłoszenie przyjęte {rStatus.id ? `(${rStatus.id})` : ''}</strong>
                  <span>{rStatus.text}</span>
                </div>
              )}

              <button type="submit" className="btn btn--full" disabled={rStatus.kind === 'busy'}>
                {rStatus.kind === 'busy' ? 'Zapisywanie...' : 'Zapisz mnie na listę'} <span>→</span>
              </button>
            </form>
          </TiltCard>

          {/* FORMULARZ 2: KONTAKT */}
          <div className="contact-col" id="kontakt">
            <TiltCard className="direct-box" maxTilt={4}>
              <span className="info-card__tag">Bezpośredni kontakt</span>
              <a href={`mailto:${brand.email}`} className="direct-box__mail">{brand.email}</a>
              <div className="direct-box__row">
                <button type="button" className="btn btn--ghost btn--sm" onClick={copyEmail}>
                  {copied ? '✓ Skopiowano adres' : 'Kopiuj adres e-mail'}
                </button>
                <span className="direct-box__loc">Elbląg · Stare Miasto</span>
              </div>
            </TiltCard>

            <TiltCard className="form-card" maxTilt={3}>
              <h3>Napisz wiadomość do zespołu</h3>
              <form className="clean-form" onSubmit={submitContact} noValidate>
                <div className="fgroup">
                  <label htmlFor="c-name">Twoje imię *</label>
                  <input
                    id="c-name"
                    type="text"
                    placeholder="Jan Kowalski"
                    value={cName}
                    onChange={(e) => setCName(e.target.value)}
                    required
                  />
                </div>
                <div className="fgroup">
                  <label htmlFor="c-email">Adres e-mail *</label>
                  <input
                    id="c-email"
                    type="email"
                    placeholder="jan@przyklad.pl"
                    value={cEmail}
                    onChange={(e) => setCEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="fgroup">
                  <label htmlFor="c-msg">Wiadomość *</label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    placeholder="W czym możemy pomóc?"
                    value={cMsg}
                    onChange={(e) => setCMsg(e.target.value)}
                    required
                  />
                </div>

                {cStatus.kind === 'err' && <p className="fmsg fmsg--err" role="alert">{cStatus.text}</p>}
                {cStatus.kind === 'ok' && <p className="fmsg fmsg--ok" role="status">{cStatus.text}</p>}

                <button type="submit" className="btn btn--ghost btn--full" disabled={cStatus.kind === 'busy'}>
                  {cStatus.kind === 'busy' ? 'Wysyłanie...' : 'Wyślij wiadomość'}
                </button>
              </form>
            </TiltCard>
          </div>
        </div>
      </div>

      {/* PANEL ORGANIZATORA (PODGLĄD BAZY BACKENDU + EKSPORT CSV) */}
      {adminOpen && apiBase !== null && (
        <div className="adm-modal" role="dialog" aria-modal="true" aria-label="Panel zgłoszeń backendu">
          <div className="adm-modal__backdrop" onClick={() => setAdminOpen(false)} />
          <div className="adm-modal__box">
            <div className="adm-modal__head">
              <div>
                <span className="info-card__tag">Baza backendu Node.js</span>
                <h3>Zapisane zgłoszenia i wiadomości</h3>
              </div>
              <div className="adm-modal__actions">
                <a className="btn btn--sm" href={`${apiBase}/api/export.csv`} download>
                  Pobierz CSV (Excel)
                </a>
                <button type="button" className="btn btn--ghost btn--sm" onClick={() => setAdminOpen(false)}>
                  Zamknij ✕
                </button>
              </div>
            </div>

            {!adminData ? (
              <p className="sec-p">Ładowanie danych z serwera...</p>
            ) : (
              <div className="adm-modal__content">
                <h4>Zapisy na listę ({adminData.registrations.length})</h4>
                {adminData.registrations.length === 0 ? (
                  <p className="adm-empty">Brak zapisów — wyślij pierwsze zgłoszenie testowe w formularzu.</p>
                ) : (
                  <div className="adm-table-wrap">
                    <table className="adm-table">
                      <thead>
                        <tr><th>ID</th><th>Imię i nazwisko</th><th>E-mail</th><th>Wybór</th><th>Notatka</th></tr>
                      </thead>
                      <tbody>
                        {adminData.registrations.map((r) => (
                          <tr key={r.id}>
                            <td><code>{r.id}</code></td>
                            <td>{r.name}</td>
                            <td>{r.email}</td>
                            <td>{SPACE_LABELS[r.space] || r.space}</td>
                            <td>{r.note || '—'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                <h4 style={{ marginTop: 24 }}>Wiadomości kontaktowe ({adminData.messages.length})</h4>
                {adminData.messages.length === 0 ? (
                  <p className="adm-empty">Brak wiadomości kontaktowych.</p>
                ) : (
                  <div className="adm-table-wrap">
                    <table className="adm-table">
                      <thead>
                        <tr><th>ID</th><th>Od</th><th>E-mail</th><th>Treść</th></tr>
                      </thead>
                      <tbody>
                        {adminData.messages.map((m) => (
                          <tr key={m.id}>
                            <td><code>{m.id}</code></td>
                            <td>{m.name}</td>
                            <td>{m.email}</td>
                            <td>{m.message}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
