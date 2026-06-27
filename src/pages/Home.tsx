import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CalendarPlus, Users, ArrowRight, ShieldCheck, Star } from 'lucide-react'
import Page from '../components/Page'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import Avatar from '../components/Avatar'
import StatCounter from '../components/StatCounter'
import DoctorCard from '../components/DoctorCard'
import { advantages, services, stats, reviews } from '../data/content'
import { doctors } from '../data/doctors'
import styles from './Home.module.css'

const cascade = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function Home() {
  return (
    <Page title="Главная">
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroBg} aria-hidden>
          <span className={styles.blob1} />
          <span className={styles.blob2} />
        </div>
        <div className={`container ${styles.heroInner}`}>
          <motion.div className={styles.heroText} variants={cascade} initial="hidden" animate="show">
            <motion.span className="eyebrow" variants={item}><ShieldCheck size={14} /> Лицензированная клиника №1</motion.span>
            <motion.h1 className={styles.title} variants={item}>
              Современная медицина, которой <span className="gradient-text">доверяют тысячи</span> пациентов
            </motion.h1>
            <motion.p className={styles.lead} variants={item}>
              Опытные врачи, оборудование экспертного класса и онлайн-запись за одну минуту.
              Заботимся о вашем здоровье каждый день.
            </motion.p>
            <motion.div className={styles.heroBtns} variants={item}>
              <Link to="/booking" className="btn btn-primary"><CalendarPlus size={18} /> Записаться на приём</Link>
              <Link to="/doctors" className="btn btn-ghost"><Users size={18} /> Наши врачи</Link>
            </motion.div>
            <motion.div className={styles.heroTrust} variants={item}>
              <div className={styles.avatars}>
                {reviews.slice(0, 4).map((r) => (
                  <Avatar key={r.name} src={r.photo} name={r.name} className={styles.trustAvatar} />
                ))}
              </div>
              <div>
                <div className={styles.stars}>
                  {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={15} fill="#f59e0b" color="#f59e0b" />)}
                  <strong>4.9</strong>
                </div>
                <span>более 5 000 отзывов пациентов</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className={styles.heroVisual}
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.doctorCard}>
              <Avatar src="https://i.pravatar.cc/600?img=45" name="Доктор" className={styles.doctorImg} />
            </div>
            <motion.div className={`glass ${styles.floatCard} ${styles.float1}`}
              animate={{ y: [0, -12, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
              <strong>25 000+</strong><span>пациентов в год</span>
            </motion.div>
            <motion.div className={`glass ${styles.floatCard} ${styles.float2}`}
              animate={{ y: [0, 12, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
              <ShieldCheck size={20} color="var(--brand-600)" />
              <div><strong>98%</strong><span>довольных клиентов</span></div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ADVANTAGES */}
      <section className="section">
        <div className="container">
          <Reveal dir="up"><span className="eyebrow">Почему мы</span></Reveal>
          <Reveal dir="up" delay={0.05}><h2 className="section-title">Преимущества клиники AURA</h2></Reveal>
          <div className={styles.advGrid}>
            {advantages.map((a, i) => (
              <Reveal key={a.title} dir="up" delay={i * 0.06}>
                <article className={styles.advCard}>
                  <span className={styles.advIcon}><Icon name={a.icon} size={26} /></span>
                  <h3>{a.title}</h3>
                  <p>{a.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="section-sm">
        <div className="container">
          <div className={`glass ${styles.statsBar}`}>
            {stats.map((s) => <StatCounter key={s.label} stat={s} />)}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section">
        <div className="container">
          <div className={styles.headRow}>
            <div>
              <Reveal dir="up"><span className="eyebrow">Направления</span></Reveal>
              <Reveal dir="up" delay={0.05}><h2 className="section-title">Популярные услуги</h2></Reveal>
            </div>
            <Reveal dir="right"><Link to="/services" className="btn btn-ghost">Все услуги <ArrowRight size={16} /></Link></Reveal>
          </div>
          <div className={styles.servGrid}>
            {services.map((s, i) => (
              <Reveal key={s.id} dir="up" delay={i * 0.05}>
                <article className={styles.servCard}>
                  <div className={styles.servImg}>
                    <Avatar src={s.image} name={s.title} className={styles.servPhoto} />
                    <span className={styles.servIcon}><Icon name={s.icon} size={22} /></span>
                  </div>
                  <div className={styles.servBody}>
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                    <div className={styles.servFoot}>
                      <span>от {s.from.toLocaleString('ru-RU')} ₽</span>
                      <Link to="/services" className={styles.servMore}>Подробнее <ArrowRight size={15} /></Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* DOCTORS PREVIEW */}
      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="container">
          <div className={styles.headRow}>
            <div>
              <Reveal dir="up"><span className="eyebrow">Команда</span></Reveal>
              <Reveal dir="up" delay={0.05}><h2 className="section-title">Наши специалисты</h2></Reveal>
            </div>
            <Reveal dir="right"><Link to="/doctors" className="btn btn-ghost">Все врачи <ArrowRight size={16} /></Link></Reveal>
          </div>
          <div className={styles.docGrid}>
            {doctors.slice(0, 4).map((d, i) => (
              <Reveal key={d.id} dir="up" delay={i * 0.06}><DoctorCard doctor={d} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="section">
        <div className="container">
          <Reveal dir="up"><span className="eyebrow">Отзывы</span></Reveal>
          <Reveal dir="up" delay={0.05}><h2 className="section-title">Что говорят пациенты</h2></Reveal>
          <div className={styles.revGrid}>
            {reviews.slice(0, 3).map((r, i) => (
              <Reveal key={r.name} dir="up" delay={i * 0.07}>
                <article className={`card ${styles.revCard}`}>
                  <div className={styles.revStars}>
                    {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={16} fill={s <= r.rating ? '#f59e0b' : 'transparent'} color="#f59e0b" />)}
                  </div>
                  <p className={styles.revText}>«{r.text}»</p>
                  <div className={styles.revAuthor}>
                    <Avatar src={r.photo} name={r.name} className={styles.revAvatar} />
                    <div><strong>{r.name}</strong><span>{r.date}</span></div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-sm">
        <div className="container">
          <Reveal dir="scale">
            <div className={styles.cta}>
              <div>
                <h2>Запишитесь на приём прямо сейчас</h2>
                <p>Выберите специалиста и удобное время — подтверждение придёт мгновенно.</p>
              </div>
              <Link to="/booking" className="btn btn-primary"><CalendarPlus size={18} /> Онлайн-запись</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </Page>
  )
}
