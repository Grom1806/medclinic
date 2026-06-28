import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronLeft, ChevronRight, CalendarCheck, Stethoscope, User, CalendarDays, Clock, ClipboardList } from 'lucide-react'
import Page from '../components/Page'
import PageHeader from '../components/PageHeader'
import Avatar from '../components/Avatar'
import { useDoctors } from '../data/doctors'
import { useContent } from '../data/content'
import { useT } from '../i18n'
import styles from './Booking.module.css'

const stepIcons = [Stethoscope, User, CalendarDays, Clock, ClipboardList]
const times = ['09:00', '10:30', '12:00', '13:30', '15:00', '16:30', '18:00', '19:30']

function nextDays(n: number, weekdays: string[], locale: string) {
  const arr: { iso: string; day: string; date: string; weekday: string }[] = []
  for (let i = 1; i <= n; i++) {
    const d = new Date()
    d.setDate(d.getDate() + i)
    arr.push({
      iso: d.toISOString().slice(0, 10),
      day: String(d.getDate()),
      date: d.toLocaleDateString(locale, { month: 'short' }),
      weekday: weekdays[d.getDay()],
    })
  }
  return arr
}

export default function Booking() {
  const t = useT()
  const doctors = useDoctors()
  const { services } = useContent()
  const [step, setStep] = useState(0)
  const [service, setService] = useState('')
  const [doctor, setDoctor] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [contact, setContact] = useState({ name: '', phone: '', comment: '' })
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({})
  const [done, setDone] = useState(false)

  const days = useMemo(() => nextDays(8, t.booking.weekdays, t.locale), [t])
  const selectedDoctor = doctors.find((d) => d.id === doctor)
  const selectedService = services.find((s) => s.id === service)

  const canNext = [!!service, !!doctor, !!date, !!time, true][step]

  const validateContacts = () => {
    const e: { name?: string; phone?: string } = {}
    if (contact.name.trim().length < 2) e.name = t.booking.errName
    if (!/^[\d+\-()\s]{6,}$/.test(contact.phone.trim())) e.phone = t.booking.errPhone
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const next = () => {
    if (step === 4) {
      if (validateContacts()) setDone(true)
      return
    }
    if (canNext) setStep((s) => s + 1)
  }
  const back = () => setStep((s) => Math.max(0, s - 1))

  if (done) {
    return (
      <Page title={t.booking.doneTitle}>
        <section style={{ minHeight: '70vh', display: 'grid', placeItems: 'center', padding: '60px 0' }}>
          <div className="container" style={{ maxWidth: 560, textAlign: 'center' }}>
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 14 }} className={styles.successIcon}>
              <Check size={44} />
            </motion.div>
            <h1 className="section-title" style={{ marginTop: 20 }}>{t.booking.doneTitle}</h1>
            <p className="section-sub" style={{ margin: '0 auto 22px' }}>
              {t.booking.doneText(
                contact.name,
                selectedService?.title ?? t.booking.fallbackVisit,
                selectedDoctor?.name ?? '',
                `${date}, ${time}`,
              )}
            </p>
            <Link to="/" className="btn btn-primary"><CalendarCheck size={18} /> {t.booking.returnHome}</Link>
          </div>
        </section>
      </Page>
    )
  }

  return (
    <Page title={t.booking.title}>
      <PageHeader title={t.booking.title} subtitle={t.booking.subtitle} crumbs={[{ label: t.booking.title }]} />
      <section className="section-sm" style={{ paddingTop: 20 }}>
        <div className="container" style={{ maxWidth: 880 }}>
          {/* Progress */}
          <div className={styles.progress}>
            <div className={styles.track}><div className={styles.fill} style={{ width: `${(step / (stepIcons.length - 1)) * 100}%` }} /></div>
            {stepIcons.map((Ico, i) => (
              <div key={i} className={`${styles.node} ${i <= step ? styles.nodeActive : ''}`}>
                <span className={styles.dot}>{i < step ? <Check size={16} /> : <Ico size={16} />}</span>
                <span className={styles.nodeLabel}>{t.booking.steps[i]}</span>
              </div>
            ))}
          </div>

          <div className={`glass ${styles.panel}`}>
            <AnimatePresence mode="wait">
              <motion.div key={step}
                initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
                {step === 0 && (
                  <div className={styles.options}>
                    {services.map((s) => (
                      <button key={s.id} className={`${styles.option} ${service === s.id ? styles.selected : ''}`} onClick={() => setService(s.id)}>
                        <strong>{s.title}</strong><span>{t.from} {s.from.toLocaleString(t.locale)} {t.currency}</span>
                      </button>
                    ))}
                  </div>
                )}

                {step === 1 && (
                  <div className={styles.docs}>
                    {doctors.map((d) => (
                      <button key={d.id} className={`${styles.docOpt} ${doctor === d.id ? styles.selected : ''}`} onClick={() => setDoctor(d.id)}>
                        <Avatar src={d.photo} name={d.name} className={styles.docAvatar} />
                        <span className={styles.docInfo}>
                          <strong>{d.name}</strong>
                          <span>{d.specialty} · {t.common.experience(d.experience)}</span>
                        </span>
                        <span className={styles.docPrice}>{t.from} {d.price.toLocaleString(t.locale)} {t.currency}</span>
                      </button>
                    ))}
                  </div>
                )}

                {step === 2 && (
                  <div className={styles.days}>
                    {days.map((d) => (
                      <button key={d.iso} className={`${styles.day} ${date === `${d.day} ${d.date}` ? styles.selected : ''}`} onClick={() => setDate(`${d.day} ${d.date}`)}>
                        <span className={styles.weekday}>{d.weekday}</span>
                        <strong>{d.day}</strong>
                        <span>{d.date}</span>
                      </button>
                    ))}
                  </div>
                )}

                {step === 3 && (
                  <div className={styles.times}>
                    {times.map((tm) => (
                      <button key={tm} className={`${styles.time} ${time === tm ? styles.selected : ''}`} onClick={() => setTime(tm)}>{tm}</button>
                    ))}
                  </div>
                )}

                {step === 4 && (
                  <div className={styles.contacts}>
                    <div className={styles.summary}>
                      <h4>{t.booking.summaryTitle}</h4>
                      <div><span>{t.booking.sumService}</span><strong>{selectedService?.title ?? '—'}</strong></div>
                      <div><span>{t.booking.sumDoctor}</span><strong>{selectedDoctor?.name ?? '—'}</strong></div>
                      <div><span>{t.booking.sumWhen}</span><strong>{date}, {time}</strong></div>
                    </div>
                    <div className={styles.fields}>
                      <label>
                        <span>{t.booking.name}</span>
                        <input value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} placeholder={t.booking.namePh} aria-invalid={!!errors.name} />
                        {errors.name && <em>{errors.name}</em>}
                      </label>
                      <label>
                        <span>{t.booking.phone}</span>
                        <input value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} placeholder={t.booking.phonePh} aria-invalid={!!errors.phone} />
                        {errors.phone && <em>{errors.phone}</em>}
                      </label>
                      <label>
                        <span>{t.booking.comment}</span>
                        <textarea rows={3} value={contact.comment} onChange={(e) => setContact({ ...contact, comment: e.target.value })} placeholder={t.booking.commentPh} />
                      </label>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <div className={styles.nav}>
              <button className="btn btn-ghost" onClick={back} disabled={step === 0} style={{ opacity: step === 0 ? 0.4 : 1 }}>
                <ChevronLeft size={18} /> {t.booking.back}
              </button>
              <button className="btn btn-primary" onClick={next} disabled={!canNext} style={{ opacity: canNext ? 1 : 0.5 }}>
                {step === 4 ? <>{t.booking.confirm} <Check size={18} /></> : <>{t.booking.nextStep} <ChevronRight size={18} /></>}
              </button>
            </div>
          </div>
        </div>
      </section>
    </Page>
  )
}
