import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Star, Globe, Video, GraduationCap, Award, Clock, CalendarPlus, ArrowLeft } from 'lucide-react'
import Page from '../components/Page'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import Avatar from '../components/Avatar'
import DoctorCard from '../components/DoctorCard'
import { useDoctors } from '../data/doctors'
import { useT } from '../i18n'
import styles from './DoctorDetail.module.css'

export default function DoctorDetail() {
  const t = useT()
  const doctors = useDoctors()
  const { id } = useParams()
  const doctor = doctors.find((d) => d.id === id)

  if (!doctor) {
    return (
      <Page title={t.doctor.notFound}>
        <div className="container" style={{ padding: '120px 0', textAlign: 'center' }}>
          <h2 className="section-title">{t.doctor.notFound}</h2>
          <Link to="/doctors" className="btn btn-primary" style={{ marginTop: 20 }}><ArrowLeft size={16} /> {t.doctor.toCatalog}</Link>
        </div>
      </Page>
    )
  }

  const similar = doctors.filter((d) => d.category === doctor.category && d.id !== doctor.id).slice(0, 3)
  const fallbackSimilar = similar.length ? similar : doctors.filter((d) => d.id !== doctor.id).slice(0, 3)

  return (
    <Page title={doctor.name}>
      <PageHeader title=" " crumbs={[{ label: t.nav.doctors, to: '/doctors' }, { label: doctor.specialty }]} />

      <section style={{ paddingBottom: 40, marginTop: -28 }}>
        <div className="container">
          <div className={styles.top}>
            <motion.div className={styles.photoCol}
              initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <div className={styles.photo}>
                <Avatar src={doctor.photo} name={doctor.name} className={styles.photoImg} />
                {doctor.online && <span className={styles.online}><Video size={14} /> {t.common.onlineVisit}</span>}
              </div>
              <div className={`glass ${styles.bookCard}`}>
                <div className={styles.price}>{t.from} {doctor.price.toLocaleString(t.locale)} {t.currency}</div>
                <span className={styles.priceNote}>{t.doctor.priceNote}</span>
                <Link to="/booking" className="btn btn-primary" style={{ width: '100%' }}><CalendarPlus size={18} /> {t.common.book}</Link>
              </div>
            </motion.div>

            <motion.div className={styles.info}
              initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
              <span className="eyebrow">{doctor.specialty}</span>
              <h1 className={styles.name}>{doctor.name}</h1>
              <div className={styles.badges}>
                <span><Star size={16} fill="#f59e0b" color="#f59e0b" /> {doctor.rating} · {t.common.reviewsCount(doctor.reviews)}</span>
                <span><Clock size={16} /> {t.common.experience(doctor.experience)}</span>
                <span><Globe size={16} /> {doctor.languages.join(' · ')}</span>
              </div>
              <p className={styles.bio}>{doctor.bio}</p>

              <div className={styles.block}>
                <h3><GraduationCap size={20} /> {t.doctor.education}</h3>
                <ul>{doctor.education.map((e) => <li key={e}>{e}</li>)}</ul>
              </div>
              <div className={styles.block}>
                <h3><Award size={20} /> {t.doctor.certificates}</h3>
                <div className={styles.chips}>
                  {doctor.certificates.map((c) => <span key={c} className={styles.chip}>{c}</span>)}
                </div>
              </div>

              <div className={styles.block}>
                <h3><Clock size={20} /> {t.doctor.schedule}</h3>
                <div className={styles.schedule}>
                  {doctor.schedule.map((s) => (
                    <div key={s.day} className={styles.schedRow}>
                      <strong>{s.day}</strong>
                      <div className={styles.slots}>
                        {s.slots.map((time) => <Link key={time} to="/booking" className={styles.slot}>{time}</Link>)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal dir="up"><h2 className="section-title">{t.doctor.similar}</h2></Reveal>
          <div className={styles.similar}>
            {fallbackSimilar.map((d, i) => (
              <Reveal key={d.id} dir="up" delay={i * 0.06}><DoctorCard doctor={d} /></Reveal>
            ))}
          </div>
        </div>
      </section>
    </Page>
  )
}
