import { CONTENT } from '../content'
import { useLang } from '../lib/i18n'
import TiltCard from './TiltCard'

export default function ProgramSection() {
  const { lang } = useLang()
  const program = CONTENT[lang].program

  return (
    <section className="sec" id="program">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="sec-eyebrow"><i aria-hidden /> {program.eyebrow}</span>
            <h2 className="sec-title">{program.title} <em>{program.titleEm}</em></h2>
          </div>
          <p className="sec-sub">{program.sub}</p>
        </div>

        <div className="timeline">
          {program.slots.map((s) => (
            <TiltCard key={s.n} className="timeline-item" maxTilt={3}>
              <div className="timeline-item__left">
                <span className="timeline-item__num">{s.n}</span>
                <span className="timeline-item__time">{s.time}</span>
              </div>
              <div className="timeline-item__body">
                <span className="timeline-item__place">{s.place}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}
