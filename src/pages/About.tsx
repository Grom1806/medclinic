import { Link } from 'react-router-dom'
import { ShieldCheck, HeartHandshake, Microscope, Users, CalendarPlus } from 'lucide-react'
import Page from '../components/Page'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import Avatar from '../components/Avatar'
import StatCounter from '../components/StatCounter'
import { useContent } from '../data/content'
import { useT } from '../i18n'
import styles from './About.module.css'

const valueIcons = [ShieldCheck, HeartHandshake, Microscope, Users]

export default function About() {
  const t = useT()
  const { stats } = useContent()

  return (
    <Page title={t.nav.about}>
      <PageHeader
        title={t.about.title}
        subtitle={t.about.subtitle}
        crumbs={[{ label: t.nav.about }]}
      />
      <section className="section-sm" style={{ paddingTop: 24 }}>
        <div className="container">
          <div className={styles.intro}>
            <Reveal dir="left">
              <div className={styles.photo}>
                <Avatar src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=900&q=70" name="AURA" className={styles.photoImg} />
              </div>
            </Reveal>
            <Reveal dir="right">
              <div className={styles.text}>
                <span className="eyebrow">{t.about.eyebrow}</span>
                <h2 className="section-title">{t.about.historyTitle}</h2>
                <p>{t.about.p1}</p>
                <p>{t.about.p2}</p>
                <Link to="/booking" className="btn btn-primary"><CalendarPlus size={18} /> {t.common.bookAppointment}</Link>
              </div>
            </Reveal>
          </div>

          <div className={`glass ${styles.statsBar}`}>
            {stats.map((s) => <StatCounter key={s.label} stat={s} />)}
          </div>

          <Reveal dir="up"><h2 className="section-title" style={{ marginTop: 64 }}>{t.about.valuesTitle}</h2></Reveal>
          <div className={styles.values}>
            {t.about.values.map((v, i) => {
              const Ico = valueIcons[i]
              return (
                <Reveal key={v.title} dir="up" delay={i * 0.06}>
                  <article className={styles.value}>
                    <span className={styles.valIcon}><Ico size={24} /></span>
                    <h3>{v.title}</h3>
                    <p>{v.desc}</p>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>
    </Page>
  )
}
