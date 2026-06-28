import { Link } from 'react-router-dom'
import { Star, Globe, Video } from 'lucide-react'
import Avatar from './Avatar'
import type { Doctor } from '../data/doctors'
import { useT } from '../i18n'
import styles from './DoctorCard.module.css'

export default function DoctorCard({ doctor }: { doctor: Doctor }) {
  const t = useT()
  return (
    <article className={styles.card}>
      <div className={styles.photoWrap}>
        <Avatar src={doctor.photo} name={doctor.name} className={styles.photo} />
        {doctor.online && (
          <span className={styles.online}><Video size={13} /> {t.common.onlineVisit}</span>
        )}
        <span className={styles.rating}><Star size={13} fill="#f59e0b" color="#f59e0b" /> {doctor.rating}</span>
      </div>
      <div className={styles.body}>
        <span className={styles.spec}>{doctor.specialty}</span>
        <h3 className={styles.name}>{doctor.name}</h3>
        <div className={styles.meta}>
          <span>{t.common.experience(doctor.experience)}</span>
          <span>·</span>
          <span>{t.common.reviewsCount(doctor.reviews)}</span>
        </div>
        <div className={styles.langs}>
          <Globe size={14} /> {doctor.languages.join(' · ')}
        </div>
        <div className={styles.footer}>
          <span className={styles.price}>{t.from} {doctor.price.toLocaleString(t.locale)} {t.currency}</span>
          <div className={styles.btns}>
            <Link to={`/doctors/${doctor.id}`} className="btn btn-ghost btn-sm">{t.common.profile}</Link>
            <Link to="/booking" className="btn btn-primary btn-sm">{t.common.book}</Link>
          </div>
        </div>
      </div>
    </article>
  )
}
