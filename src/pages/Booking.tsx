import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronLeft, ChevronRight, CalendarCheck, Stethoscope, User, CalendarDays, Clock, ClipboardList } from 'lucide-react'
import Page from '../components/Page'
import PageHeader from '../components/PageHeader'
import Avatar from '../components/Avatar'
import { doctors } from '../data/doctors'
import { services } from '../data/content'
import styles from './Booking.module.css'

const steps = [
  { label: 'Услуга', icon: Stethoscope },
  { label: 'Врач', icon: User },
  { label: 'Дата', icon: CalendarDays },
  { label: 'Время', icon: Clock },
  { label: 'Контакты', icon: ClipboardList },
]

const times = ['09:00', '10:30', '12:00', '13:30', '15:00', '16:30', '18:00', '19:30']

function nextDays(n: number) {
  const arr: { iso: string; day: string; date: string; weekday: string }[] = []
  const wd = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб']
  for (let i = 1; i <= n; i++) {
    const d = new Date()
    d.setDate(d.getDate() + i)
    arr.push({
      iso: d.toISOString().slice(0, 10),
      day: String(d.getDate()),
      date: d.toLocaleDateString('ru-RU', { month: 'short' }),
      weekday: wd[d.getDay()],
    })
  }
  return arr
}

export default function Booking() {
  const [step, setStep] = useState(0)
  const [service, setService] = useState('')
  const [doctor, setDoctor] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [contact, setContact] = useState({ name: '', phone: '', comment: '' })
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({})
  const [done, setDone] = useState(false)

  const days = useMemo(() => nextDays(8), [])
  const selectedDoctor = doctors.find((d) => d.id === doctor)
  const selectedService = services.find((s) => s.id === service)

  const canNext = [!!service, !!doctor, !!date, !!time, true][step]

  const validateContacts = () => {
    const e: { name?: string; phone?: string } = {}
    if (contact.name.trim().length < 2) e.name = 'Введите имя'
    if (!/^[\d+\-()\s]{6,}$/.test(contact.phone.trim())) e.phone = 'Введите корректный телефон'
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
      <Page title="Запись подтверждена">
        <section style={{ minHeight: '70vh', display: 'grid', placeItems: 'center', padding: '60px 0' }}>
          <div className="container" style={{ maxWidth: 560, textAlign: 'center' }}>
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 14 }} className={styles.successIcon}>
              <Check size={44} />
            </motion.div>
            <h1 className="section-title" style={{ marginTop: 20 }}>Запись подтверждена!</h1>
            <p className="section-sub" style={{ margin: '0 auto 22px' }}>
              {contact.name}, мы записали вас на {selectedService?.title ?? 'приём'} к специалисту{' '}
              {selectedDoctor?.name ?? ''} на {date}, {time}. Подтверждение отправлено на ваш телефон.
            </p>
            <Link to="/" className="btn btn-primary"><CalendarCheck size={18} /> Вернуться на главную</Link>
          </div>
        </section>
      </Page>
    )
  }

  return (
    <Page title="Онлайн-запись">
      <PageHeader title="Онлайн-запись" subtitle="Запишитесь на приём за 5 простых шагов." crumbs={[{ label: 'Онлайн-запись' }]} />
      <section className="section-sm" style={{ paddingTop: 20 }}>
        <div className="container" style={{ maxWidth: 880 }}>
          {/* Progress */}
          <div className={styles.progress}>
            <div className={styles.track}><div className={styles.fill} style={{ width: `${(step / (steps.length - 1)) * 100}%` }} /></div>
            {steps.map((s, i) => (
              <div key={s.label} className={`${styles.node} ${i <= step ? styles.nodeActive : ''}`}>
                <span className={styles.dot}>{i < step ? <Check size={16} /> : <s.icon size={16} />}</span>
                <span className={styles.nodeLabel}>{s.label}</span>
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
                        <strong>{s.title}</strong><span>от {s.from.toLocaleString('ru-RU')} ₽</span>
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
                          <span>{d.specialty} · стаж {d.experience} лет</span>
                        </span>
                        <span className={styles.docPrice}>от {d.price.toLocaleString('ru-RU')} ₽</span>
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
                    {times.map((t) => (
                      <button key={t} className={`${styles.time} ${time === t ? styles.selected : ''}`} onClick={() => setTime(t)}>{t}</button>
                    ))}
                  </div>
                )}

                {step === 4 && (
                  <div className={styles.contacts}>
                    <div className={styles.summary}>
                      <h4>Ваша запись</h4>
                      <div><span>Услуга</span><strong>{selectedService?.title ?? '—'}</strong></div>
                      <div><span>Врач</span><strong>{selectedDoctor?.name ?? '—'}</strong></div>
                      <div><span>Дата и время</span><strong>{date}, {time}</strong></div>
                    </div>
                    <div className={styles.fields}>
                      <label>
                        <span>Имя</span>
                        <input value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} placeholder="Ваше имя" aria-invalid={!!errors.name} />
                        {errors.name && <em>{errors.name}</em>}
                      </label>
                      <label>
                        <span>Телефон</span>
                        <input value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} placeholder="+7 ___ ___-__-__" aria-invalid={!!errors.phone} />
                        {errors.phone && <em>{errors.phone}</em>}
                      </label>
                      <label>
                        <span>Комментарий (необязательно)</span>
                        <textarea rows={3} value={contact.comment} onChange={(e) => setContact({ ...contact, comment: e.target.value })} placeholder="Опишите жалобы или пожелания" />
                      </label>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <div className={styles.nav}>
              <button className="btn btn-ghost" onClick={back} disabled={step === 0} style={{ opacity: step === 0 ? 0.4 : 1 }}>
                <ChevronLeft size={18} /> Назад
              </button>
              <button className="btn btn-primary" onClick={next} disabled={!canNext} style={{ opacity: canNext ? 1 : 0.5 }}>
                {step === 4 ? <>Подтвердить <Check size={18} /></> : <>Далее <ChevronRight size={18} /></>}
              </button>
            </div>
          </div>
        </div>
      </section>
    </Page>
  )
}
