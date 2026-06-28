import { useState, type FormEvent } from 'react'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react'
import Page from '../components/Page'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import { useT } from '../i18n'
import styles from './Contacts.module.css'

type Errors = { name?: string; phone?: string; message?: string }

export default function Contacts() {
  const t = useT()
  const [form, setForm] = useState({ name: '', phone: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = () => {
    const e: Errors = {}
    if (form.name.trim().length < 2) e.name = t.contacts.errName
    if (!/^[\d+\-()\s]{6,}$/.test(form.phone.trim())) e.phone = t.contacts.errPhone
    if (form.message.trim().length < 5) e.message = t.contacts.errMessage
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
    { icon: Phone, label: t.contacts.phone, value: '+7 495 123-45-67', href: 'tel:+74951234567' },
    { icon: Mail, label: t.contacts.email, value: 'info@aura-clinic.ru', href: 'mailto:info@aura-clinic.ru' },
    { icon: MapPin, label: t.contacts.address, value: t.contacts.addressValue },
    { icon: Clock, label: t.contacts.hours, value: t.contacts.hoursValue },
  ]

  return (
    <Page title={t.contacts.title}>
      <PageHeader
        title={t.contacts.title}
        subtitle={t.contacts.subtitle}
        crumbs={[{ label: t.nav.contacts }]}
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
                <div className={styles.map} aria-label="AURA clinic map">
                  <iframe
                    title="AURA clinic map"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=37.60%2C55.74%2C37.64%2C55.76&layer=mapnik"
                    loading="lazy"
                  />
                  <span className={styles.mapPin}><MapPin size={18} /> AURA clinic</span>
                </div>
              </div>
            </Reveal>

            <Reveal dir="right">
              <form className={`glass ${styles.form}`} onSubmit={submit} noValidate>
                <h3>{t.contacts.formTitle}</h3>
                <label>
                  <span>{t.contacts.name}</span>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder={t.contacts.namePh} aria-invalid={!!errors.name} />
                  {errors.name && <em>{errors.name}</em>}
                </label>
                <label>
                  <span>{t.contacts.phone}</span>
                  <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder={t.contacts.phonePh} aria-invalid={!!errors.phone} />
                  {errors.phone && <em>{errors.phone}</em>}
                </label>
                <label>
                  <span>{t.contacts.message}</span>
                  <textarea rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder={t.contacts.messagePh} aria-invalid={!!errors.message} />
                  {errors.message && <em>{errors.message}</em>}
                </label>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  <Send size={16} /> {t.contacts.submit}
                </button>
                {sent && (
                  <div className={styles.success}><CheckCircle2 size={18} /> {t.contacts.success}</div>
                )}
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </Page>
  )
}
