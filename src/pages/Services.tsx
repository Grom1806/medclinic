import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import Page from '../components/Page'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import Avatar from '../components/Avatar'
import { services } from '../data/content'
import styles from './Services.module.css'

const features = [
  'Приём в день обращения',
  'Расшифровка результатов врачом',
  'Современное оборудование',
  'Результаты в личном кабинете',
]

export default function Services() {
  return (
    <Page title="Услуги">
      <PageHeader
        title="Услуги и направления"
        subtitle="Более 50 медицинских направлений под одной крышей. Выберите услугу и запишитесь онлайн."
        crumbs={[{ label: 'Услуги' }]}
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
                      <span>от {s.from.toLocaleString('ru-RU')} ₽</span>
                      <Link to="/booking" className="btn btn-primary btn-sm">Записаться <ArrowRight size={15} /></Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal dir="scale">
            <div className={`glass ${styles.banner}`}>
              <div>
                <h2>Не нашли нужную услугу?</h2>
                <p>Мы работаем по более чем 50 направлениям. Свяжитесь с нами — подберём специалиста.</p>
                <ul className={styles.features}>
                  {features.map((f) => <li key={f}><Check size={16} /> {f}</li>)}
                </ul>
              </div>
              <Link to="/contacts" className="btn btn-primary">Связаться с нами</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </Page>
  )
}
