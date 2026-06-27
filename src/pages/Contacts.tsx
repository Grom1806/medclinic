import { useState, type FormEvent } from 'react'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react'
import Page from '../components/Page'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import styles from './Contacts.module.css'

type Errors = { name?: string; phone?: string; message?: string }

export default function Contacts() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = () => {
    const e: Errors = {}
    if (form.name.trim().length < 2) e.name = 'Введите имя'
    if (!/^[\d+\-()\s]{6,}$/.test(form.phone.trim())) e.phone = 'Введите корректный телефон'
    if (form.message.trim().length < 5) e.message = 'Слишком короткое сообщение'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = (ev: FormEvent) => {
    ev.preventDefault()
    if (validate()) {
      setSent(true)
      setForm({ name: '', phone: '', message: '' })
      setTimeout(() => setSent(false), 4000)
    }
  }

  const info = [
    { icon: Phone, label: 'Телефон', value: '+7 495 123-45-67', href: 'tel:+74951234567' },
    { icon: Mail, label: 'Email', value: 'info@aura-clinic.ru', href: 'mailto:info@aura-clinic.ru' },
    { icon: MapPin, label: 'Адрес', value: 'Москва, ул. Здоровья, 15' },
    { icon: Clock, label: 'Часы работы', value: 'Ежедневно 8:00 – 21:00' },
  ]

  return (
    <Page title="Контакты">
      <PageHeader
        title="Контакты"
        subtitle="Свяжитесь с нами удобным способом или оставьте заявку — мы перезвоним в течение 15 минут."
        crumbs={[{ label: 'Контакты' }]}
      />
      <section className="section-sm" style={{ paddingTop: 24 }}>
        <div className="container">
          <div className={styles.layout}>
            <Reveal dir="left">
              <div className={styles.infoCol}>
                <div className={styles.infoGrid}>
                  {info.map((it) => (
                    <div key={it.label} className={`card ${styles.infoCard}`}>
                      <span className={styles.infoIcon}><it.icon size={20} /></span>
                      <div>
                        <span className={styles.infoLabel}>{it.label}</span>
                        {it.href ? <a href={it.href}>{it.value}</a> : <strong>{it.value}</strong>}
                      </div>
                    </div>
                  ))}
                </div>
                <div className={styles.map} aria-label="Карта расположения клиники">
                  <iframe
                    title="Карта клиники AURA"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=37.60%2C55.74%2C37.64%2C55.76&layer=mapnik"
                    loading="lazy"
                  />
                  <span className={styles.mapPin}><MapPin size={18} /> AURA clinic</span>
                </div>
              </div>
            </Reveal>

            <Reveal dir="right">
              <form className={`glass ${styles.form}`} onSubmit={submit} noValidate>
                <h3>Оставить заявку</h3>
                <label>
                  <span>Имя</span>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Ваше имя" aria-invalid={!!errors.name} />
                  {errors.name && <em>{errors.name}</em>}
                </label>
                <label>
                  <span>Телефон</span>
                  <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+7 ___ ___-__-__" aria-invalid={!!errors.phone} />
                  {errors.phone && <em>{errors.phone}</em>}
                </label>
                <label>
                  <span>Сообщение</span>
                  <textarea rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Опишите ваш вопрос" aria-invalid={!!errors.message} />
                  {errors.message && <em>{errors.message}</em>}
                </label>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  <Send size={16} /> Отправить заявку
                </button>
                {sent && (
                  <div className={styles.success}><CheckCircle2 size={18} /> Заявка отправлена! Мы скоро свяжемся с вами.</div>
                )}
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </Page>
  )
}
