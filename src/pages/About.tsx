import { Link } from 'react-router-dom'
import { ShieldCheck, HeartHandshake, Microscope, Users, CalendarPlus } from 'lucide-react'
import Page from '../components/Page'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import Avatar from '../components/Avatar'
import StatCounter from '../components/StatCounter'
import { stats } from '../data/content'
import styles from './About.module.css'

const values = [
  { icon: ShieldCheck, title: 'Доказательная медицина', desc: 'Лечим по международным протоколам и клиническим рекомендациям.' },
  { icon: HeartHandshake, title: 'Забота о пациенте', desc: 'Внимательное отношение и сопровождение на каждом этапе.' },
  { icon: Microscope, title: 'Точная диагностика', desc: 'Собственная лаборатория и оборудование экспертного класса.' },
  { icon: Users, title: 'Сильная команда', desc: '120 врачей высшей и первой категории под одной крышей.' },
]

export default function About() {
  return (
    <Page title="О клинике">
      <PageHeader
        title="О клинике AURA"
        subtitle="Современный медицинский центр, объединивший опытных врачей, технологии и человечный подход."
        crumbs={[{ label: 'О клинике' }]}
      />
      <section className="section-sm" style={{ paddingTop: 24 }}>
        <div className="container">
          <div className={styles.intro}>
            <Reveal dir="left">
              <div className={styles.photo}>
                <Avatar src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=900&q=70" name="Клиника AURA" className={styles.photoImg} />
              </div>
            </Reveal>
            <Reveal dir="right">
              <div className={styles.text}>
                <span className="eyebrow">Наша история</span>
                <h2 className="section-title">15 лет заботы о здоровье</h2>
                <p>Клиника AURA открылась с простой идеей — сделать качественную медицину доступной, понятной и комфортной. Сегодня это многопрофильный центр, где ежегодно получают помощь более 25 000 пациентов.</p>
                <p>Мы инвестируем в технологии и людей: современные диагностические комплексы, цифровой личный кабинет и команда врачей, которым доверяют. Наша цель — чтобы каждый визит приближал вас к здоровью.</p>
                <Link to="/booking" className="btn btn-primary"><CalendarPlus size={18} /> Записаться на приём</Link>
              </div>
            </Reveal>
          </div>

          <div className={`glass ${styles.statsBar}`}>
            {stats.map((s) => <StatCounter key={s.label} stat={s} />)}
          </div>

          <Reveal dir="up"><h2 className="section-title" style={{ marginTop: 64 }}>Наши ценности</h2></Reveal>
          <div className={styles.values}>
            {values.map((v, i) => (
              <Reveal key={v.title} dir="up" delay={i * 0.06}>
                <article className={styles.value}>
                  <span className={styles.valIcon}><v.icon size={24} /></span>
                  <h3>{v.title}</h3>
                  <p>{v.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </Page>
  )
}
