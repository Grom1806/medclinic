import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import Page from '../components/Page'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import Avatar from '../components/Avatar'
import { useContent } from '../data/content'
import { useT } from '../i18n'
import styles from './Services.module.css'

export default function Services() {
  const t = useT()
  const { services } = useContent()

  return (
    <Page title={t.nav.services}>
      <PageHeader
        title={t.services.title}
        subtitle={t.services.subtitle}
        crumbs={[{ label: t.nav.services }]}
      />
      <section className="section-sm" style={{ paddingTop: 24 }}>
        <div className="container">
          <div className={styles.grid}>
            {services.map((s, i) => (
              <Reveal key={s.id} dir="up" delay={i * 0.05}>
                <article className={styles.card}>
                  <div className={styles.img}>
                    <Avatar src={s.image} name={s.title} className={styles.photo} />
                    <span className={styles.icon}><Icon name={s.icon} size={22} /></span>
                  </div>
                  <div className={styles.body}>
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                    <div className={styles.foot}>
                      <span>{t.from} {s.from.toLocaleString(t.locale)} {t.currency}</span>
                      <Link to="/booking" className="btn btn-primary btn-sm">{t.common.book} <ArrowRight size={15} /></Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal dir="scale">
            <div className={`glass ${styles.banner}`}>
              <div>
                <h2>{t.services.bannerTitle}</h2>
                <p>{t.services.bannerText}</p>
                <ul className={styles.features}>
                  {t.services.features.map((f) => <li key={f}><Check size={16} /> {f}</li>)}
                </ul>
              </div>
              <Link to="/contacts" className="btn btn-primary">{t.common.contactUs}</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </Page>
  )
}
