import { Link } from 'react-router-dom'
import { Tag, ArrowRight } from 'lucide-react'
import Page from '../components/Page'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import { promos } from '../data/content'
import styles from './Promos.module.css'

export default function Promos() {
  return (
    <Page title="Акции">
      <PageHeader
        title="Акции и спецпредложения"
        subtitle="Выгодные программы обследования и скидки на популярные услуги клиники."
        crumbs={[{ label: 'Акции' }]}
      />
      <section className="section-sm" style={{ paddingTop: 24 }}>
        <div className="container">
          <div className={styles.grid}>
            {promos.map((p, i) => (
              <Reveal key={p.title} dir="up" delay={i * 0.06}>
                <article className={styles.card}>
                  <span className={styles.badge}>{p.badge}</span>
                  <Tag className={styles.tagIcon} size={28} />
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <div className={styles.foot}>
                    <span className={styles.until}>{p.until}</span>
                    <Link to="/booking" className="btn btn-primary btn-sm">Записаться <ArrowRight size={15} /></Link>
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
