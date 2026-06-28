import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'
import Page from '../components/Page'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import Avatar from '../components/Avatar'
import { useContent } from '../data/content'
import { useT } from '../i18n'
import styles from './Reviews.module.css'

export default function Reviews() {
  const t = useT()
  const { reviews } = useContent()
  const [i, setI] = useState(0)
  const prev = () => setI((v) => (v - 1 + reviews.length) % reviews.length)
  const next = () => setI((v) => (v + 1) % reviews.length)
  const r = reviews[i]

  return (
    <Page title={t.reviews.title}>
      <PageHeader
        title={t.reviews.title}
        subtitle={t.reviews.subtitle}
        crumbs={[{ label: t.reviews.title }]}
      />
      <section className="section-sm" style={{ paddingTop: 24 }}>
        <div className="container">
          <div className={`glass ${styles.carousel}`}>
            <button className={styles.nav} onClick={prev} aria-label={t.reviews.prev}><ChevronLeft size={22} /></button>
            <AnimatePresence mode="wait">
              <motion.div key={i} className={styles.slide}
                initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.35 }}>
                <Quote className={styles.quote} size={44} />
                <div className={styles.stars}>
                  {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={20} fill={s <= r.rating ? '#f59e0b' : 'transparent'} color="#f59e0b" />)}
                </div>
                <p className={styles.text}>«{r.text}»</p>
                <div className={styles.author}>
                  <Avatar src={r.photo} name={r.name} className={styles.avatar} />
                  <div><strong>{r.name}</strong><span>{r.date}</span></div>
                </div>
              </motion.div>
            </AnimatePresence>
            <button className={styles.nav} onClick={next} aria-label={t.reviews.next}><ChevronRight size={22} /></button>
          </div>
          <div className={styles.dots}>
            {reviews.map((_, idx) => (
              <button key={idx} className={idx === i ? styles.dotActive : styles.dot} onClick={() => setI(idx)} aria-label={`${t.reviews.title} ${idx + 1}`} />
            ))}
          </div>

          <div className={styles.grid}>
            {reviews.map((rev, idx) => (
              <Reveal key={rev.name} dir="up" delay={idx * 0.05}>
                <article className={`card ${styles.card}`}>
                  <div className={styles.stars}>
                    {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={15} fill={s <= rev.rating ? '#f59e0b' : 'transparent'} color="#f59e0b" />)}
                  </div>
                  <p className={styles.cardText}>«{rev.text}»</p>
                  <div className={styles.author}>
                    <Avatar src={rev.photo} name={rev.name} className={styles.avatarSm} />
                    <div><strong>{rev.name}</strong><span>{rev.date}</span></div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </Page>
  )
}
