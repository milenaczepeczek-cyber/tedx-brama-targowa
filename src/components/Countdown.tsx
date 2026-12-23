import { useEffect, useMemo, useState } from 'react'
import { CONTENT, EVENT_DATE_ISO } from '../content'
import { useLang } from '../lib/i18n'

interface TimeLeft {
  totalMs: number
  days: number
  hours: number
  minutes: number
  seconds: number
  isEventDay: boolean
}

const TARGET_MS = new Date(EVENT_DATE_ISO).getTime()
const DAY_MS = 24 * 60 * 60 * 1000

function getPreviewOffsetMs(): number {
  if (typeof window === 'undefined') return 0
  try {
    const raw = new URLSearchParams(window.location.search).get('now')
    if (!raw) return 0
    const parsed = new Date(raw).getTime()
    if (!Number.isNaN(parsed)) {
      return parsed - Date.now()
    }
  } catch {
    // ignore malformed query parameter
  }
  return 0
}

function calcTimeLeft(offsetMs: number): TimeLeft {
  const now = Date.now() + offsetMs
  const diff = TARGET_MS - now
  if (diff <= 0) {
    const elapsed = now - TARGET_MS
    return {
      totalMs: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isEventDay: elapsed >= 0 && elapsed < DAY_MS,
    }
  }
  const totalSec = Math.floor(diff / 1000)
  const days = Math.floor(totalSec / 86400)
  const hours = Math.floor((totalSec % 86400) / 3600)
  const minutes = Math.floor((totalSec % 3600) / 60)
  const seconds = totalSec % 60
  return { totalMs: diff, days, hours, minutes, seconds, isEventDay: false }
}

function pad2(n: number): string {
  return n < 10 ? `0${n}` : String(n)
}

export default function Countdown() {
  const { lang } = useLang()
  const t = CONTENT[lang].countdown
  const offsetMs = useMemo(() => getPreviewOffsetMs(), [])
  const [time, setTime] = useState<TimeLeft>(() => calcTimeLeft(offsetMs))

  useEffect(() => {
    setTime(calcTimeLeft(offsetMs))
    const id = window.setInterval(() => {
      setTime(calcTimeLeft(offsetMs))
    }, 1000)
    return () => window.clearInterval(id)
  }, [offsetMs])

  const cells = [
    { val: String(time.days).padStart(2, '0'), label: t.units.days },
    { val: pad2(time.hours), label: t.units.hours },
    { val: pad2(time.minutes), label: t.units.minutes },
    { val: pad2(time.seconds), label: t.units.seconds },
  ]

  return (
    <div className="cdown" role="timer" aria-live="off" aria-label={`${t.label}: ${t.dateText}`}>
      <div className="cdown__head">
        <span className="cdown__eyebrow">
          <i aria-hidden /> {t.label}
        </span>
        <span className="cdown__date">{t.dateText}</span>
      </div>

      <div className="cdown__grid">
        {cells.map((c, idx) => (
          <div className="cdown__unit" key={c.label}>
            <div className="cdown__box">
              <span className="cdown__num">{c.val}</span>
              {idx < cells.length - 1 && (
                <span className="cdown__sep" aria-hidden>:</span>
              )}
            </div>
            <span className="cdown__lbl">{c.label}</span>
          </div>
        ))}
      </div>

      {time.totalMs <= 0 && (
        <p className="cdown__status">
          {time.isEventDay ? t.liveToday : t.eventPassed}
        </p>
      )}
    </div>
  )
}
