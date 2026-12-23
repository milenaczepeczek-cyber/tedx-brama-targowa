import { useEffect, useState, type FormEvent } from 'react'
import { CONTENT } from '../content'
import { useLang } from '../lib/i18n'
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

export default function BackendForms({ pickedSpace }: { pickedSpace?: { space: string; seq: number } | null }) {
  const { lang } = useLang()
  const { brand, forms } = CONTENT[lang]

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
    if (pickedSpace?.space) {
      setRSpace(pickedSpace.space)
    }
  }, [pickedSpace])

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
      setRStatus({ kind: 'err', text: forms.errName })
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(rEmail.trim())) {
      setRStatus({ kind: 'err', text: forms.errEmail })
      return
    }
    if (!rConsent) {
      setRStatus({ kind: 'err', text: forms.errConsent })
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
          setRStatus({ kind: 'err', text: data.error || forms.errRegGeneric })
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

    const chosenLabel = forms.spaceLabels[rSpace] || rSpace
    const subject = encodeURIComponent(`${forms.mailRegSubjectPrefix}: ${chosenLabel}`)
    const body = encodeURIComponent(
      `${forms.nameLabel.replace(' *', '')}: ${rName}\nE-mail: ${rEmail}\n${forms.interestLegend} ${chosenLabel}\n${forms.noteLabel}: ${rNote || '-'}`
    )
    window.location.href = `mailto:${brand.email}?subject=${subject}&body=${body}`
    setRStatus({
      kind: 'ok',
      text: forms.regStaticMailSuccess,
    })
  }

  const submitContact = async (e: FormEvent) => {
    e.preventDefault()
    if (cName.trim().length < 2) {
      setCStatus({ kind: 'err', text: forms.errContactName })
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cEmail.trim())) {
      setCStatus({ kind: 'err', text: forms.errEmail })
      return
    }
    if (cMsg.trim().length < 5) {
      setCStatus({ kind: 'err', text: forms.errContactMsg })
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
          setCStatus({ kind: 'err', text: data.error || forms.errContactGeneric })
          return
        }
        setCStatus({ kind: 'ok', text: `${data.message} (ID: ${data.id})` })
        setCName(''); setCEmail(''); setCMsg('')
        return
      } catch {
        // fallback below
      }
    }

    const subject = encodeURIComponent(`${forms.mailContactSubjectPrefix} — ${cName}`)
    const body = encodeURIComponent(`${cName} (${cEmail})\n\n${cMsg}`)
    window.location.href = `mailto:${brand.email}?subject=${subject}&body=${body}`
    setCStatus({ kind: 'ok', text: forms.contactStaticSuccess })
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
            <span className="sec-eyebrow"><i aria-hidden /> {forms.eyebrow}</span>
            <h2 className="sec-title">{forms.title} <em>{forms.titleEm}</em></h2>
          </div>
          <div className="api-bar">
            {apiBase !== null ? (
              <>
                <span className="api-pill api-pill--live">
                  <i aria-hidden /> {forms.apiLive} <b>{regCount}</b>
                </span>
                <button type="button" className="api-admin-btn" onClick={loadAdmin}>
                  {forms.apiAdminBtn}
                </button>
              </>
            ) : (
              <span className="api-pill">
                {forms.apiStatic} {brand.email}
              </span>
            )}
          </div>
        </div>

        <div className="forms-grid">
          {/* FORMULARZ 1: BILETY / ZAPISY / POWIADOMIENIA */}
          <TiltCard className="form-card" maxTilt={3}>
            <span className="info-card__tag">{forms.regTag}</span>
            <h3>{forms.regTitle}</h3>
            <p className="form-card__desc">{forms.regDesc}</p>

            <form className="clean-form" onSubmit={submitRegistration} noValidate>
              <div className="fgroup">
                <label htmlFor="reg-name">{forms.nameLabel}</label>
                <input
                  id="reg-name"
                  type="text"
                  placeholder={forms.namePlaceholder}
                  value={rName}
                  onChange={(e) => setRName(e.target.value)}
                  required
                />
              </div>

              <div className="fgroup">
                <label htmlFor="reg-email">{forms.emailLabel}</label>
                <input
                  id="reg-email"
                  type="email"
                  placeholder={forms.emailPlaceholder}
                  value={rEmail}
                  onChange={(e) => setREmail(e.target.value)}
                  required
                />
              </div>

              <fieldset className="fchips">
                <legend>{forms.interestLegend}</legend>
                {Object.entries(forms.spaceLabels).map(([val, label]) => (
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
                <label htmlFor="reg-note">{forms.noteLabel}</label>
                <textarea
                  id="reg-note"
                  rows={2}
                  placeholder={forms.notePlaceholder}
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
                <span>{forms.consentText}</span>
              </label>

              {rStatus.kind === 'err' && <p className="fmsg fmsg--err" role="alert">{rStatus.text}</p>}
              {rStatus.kind === 'ok' && (
                <div className="fmsg fmsg--ok" role="status">
                  <strong>{forms.regSuccessTitle} {rStatus.id ? `(${rStatus.id})` : ''}</strong>
                  <span>{rStatus.text}</span>
                </div>
              )}

              <button type="submit" className="btn btn--full" disabled={rStatus.kind === 'busy'}>
                {rStatus.kind === 'busy' ? forms.regSubmitBusy : forms.regSubmitIdle} <span>→</span>
              </button>
            </form>
          </TiltCard>

          {/* FORMULARZ 2: KONTAKT */}
          <div className="contact-col" id="kontakt">
            <TiltCard className="direct-box" maxTilt={4}>
              <span className="info-card__tag">{forms.directTag}</span>
              <a href={`mailto:${brand.email}`} className="direct-box__mail">{brand.email}</a>
              <div className="direct-box__row">
                <button type="button" className="btn btn--ghost btn--sm" onClick={copyEmail}>
                  {copied ? forms.copyDone : forms.copyIdle}
                </button>
                <span className="direct-box__loc">{forms.directLoc}</span>
              </div>
            </TiltCard>

            <TiltCard className="form-card" maxTilt={3}>
              <h3>{forms.contactTitle}</h3>
              <form className="clean-form" onSubmit={submitContact} noValidate>
                <div className="fgroup">
                  <label htmlFor="c-name">{forms.contactNameLabel}</label>
                  <input
                    id="c-name"
                    type="text"
                    placeholder={forms.contactNamePlaceholder}
                    value={cName}
                    onChange={(e) => setCName(e.target.value)}
                    required
                  />
                </div>
                <div className="fgroup">
                  <label htmlFor="c-email">{forms.emailLabel}</label>
                  <input
                    id="c-email"
                    type="email"
                    placeholder={forms.contactEmailPlaceholder}
                    value={cEmail}
                    onChange={(e) => setCEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="fgroup">
                  <label htmlFor="c-msg">{forms.contactMsgLabel}</label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    placeholder={forms.contactMsgPlaceholder}
                    value={cMsg}
                    onChange={(e) => setCMsg(e.target.value)}
                    required
                  />
                </div>

                {cStatus.kind === 'err' && <p className="fmsg fmsg--err" role="alert">{cStatus.text}</p>}
                {cStatus.kind === 'ok' && <p className="fmsg fmsg--ok" role="status">{cStatus.text}</p>}

                <button type="submit" className="btn btn--ghost btn--full" disabled={cStatus.kind === 'busy'}>
                  {cStatus.kind === 'busy' ? forms.contactSubmitBusy : forms.contactSubmitIdle}
                </button>
              </form>
            </TiltCard>
          </div>
        </div>
      </div>

      {/* PANEL ORGANIZATORA (PODGLĄD BAZY BACKENDU + EKSPORT CSV) */}
      {adminOpen && apiBase !== null && (
        <div className="adm-modal" role="dialog" aria-modal="true" aria-label={forms.adminAria}>
          <div className="adm-modal__backdrop" onClick={() => setAdminOpen(false)} />
          <div className="adm-modal__box">
            <div className="adm-modal__head">
              <div>
                <span className="info-card__tag">{forms.adminTag}</span>
                <h3>{forms.adminTitle}</h3>
              </div>
              <div className="adm-modal__actions">
                <a className="btn btn--sm" href={`${apiBase}/api/export.csv`} download>
                  {forms.adminCsv}
                </a>
                <button type="button" className="btn btn--ghost btn--sm" onClick={() => setAdminOpen(false)}>
                  {forms.adminClose}
                </button>
              </div>
            </div>

            {!adminData ? (
              <p className="sec-p">{forms.adminLoading}</p>
            ) : (
              <div className="adm-modal__content">
                <h4>{forms.adminRegsHeading} ({adminData.registrations.length})</h4>
                {adminData.registrations.length === 0 ? (
                  <p className="adm-empty">{forms.adminRegsEmpty}</p>
                ) : (
                  <div className="adm-table-wrap">
                    <table className="adm-table">
                      <thead>
                        <tr>
                          {forms.adminColsReg.map((col) => <th key={col}>{col}</th>)}
                        </tr>
                      </thead>
                      <tbody>
                        {adminData.registrations.map((r) => (
                          <tr key={r.id}>
                            <td><code>{r.id}</code></td>
                            <td>{r.name}</td>
                            <td>{r.email}</td>
                            <td>{forms.spaceLabels[r.space] || r.space}</td>
                            <td>{r.note || '—'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                <h4 style={{ marginTop: 24 }}>{forms.adminMsgsHeading} ({adminData.messages.length})</h4>
                {adminData.messages.length === 0 ? (
                  <p className="adm-empty">{forms.adminMsgsEmpty}</p>
                ) : (
                  <div className="adm-table-wrap">
                    <table className="adm-table">
                      <thead>
                        <tr>
                          {forms.adminColsMsg.map((col) => <th key={col}>{col}</th>)}
                        </tr>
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
