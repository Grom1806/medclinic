import { Link } from 'react-router-dom'
import { Star, Globe, Video } from 'lucide-react'
import Avatar from './Avatar'
import type { Doctor } from '../data/doctors'
import styles from './DoctorCard.module.css'

export default function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <article className={styles.card}>
      <div className={styles.photoWrap}>
        <Avatar src={doctor.photo} name={doctor.name} className={styles.photo} />
        {doctor.online && (
          <span className={styles.online}><Video size={13} /> Онлайн-приём</span>
        )}
        <span className={styles.rating}><Star size={13} fill="#f59e0b" color="#f59e0b" /> {doctor.rating}</span>
      </div>
      <div className={styles.body}>
        <span className={styles.spec}>{doctor.specialty}</span>
        <h3 className={styles.name}>{doctor.name}</h3>
        <div className={styles.meta}>
          <span>Стаж {doctor.experience} лет</span>
          <span>·</span>
          <span>{doctor.reviews} отзывов</span>
        </div>
        <div className={styles.langs}>
          <Globe size={14} /> {doctor.languages.join(' · ')}
        </div>
        <div className={styles.footer}>
          <span className={styles.price}>от {doctor.price.toLocaleString('ru-RU')} ₽</span>
          <div className={styles.btns}>
            <Link to={`/doctors/${doctor.id}`} className="btn btn-ghost btn-sm">Профиль</Link>
            <Link to="/booking" className="btn btn-primary btn-sm">Записаться</Link>
          </div>
        </div>
      </div>
    </article>
  )
}
