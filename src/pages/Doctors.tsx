import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import Page from '../components/Page'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import DoctorCard from '../components/DoctorCard'
import { doctors, specialties } from '../data/doctors'
import styles from './Doctors.module.css'

type Sort = 'rating' | 'priceAsc' | 'priceDesc' | 'experience'

export default function Doctors() {
  const [query, setQuery] = useState('')
  const [spec, setSpec] = useState('Все')
  const [gender, setGender] = useState<'all' | 'male' | 'female'>('all')
  const [onlineOnly, setOnlineOnly] = useState(false)
  const [sort, setSort] = useState<Sort>('rating')

  const filtered = useMemo(() => {
    let list = doctors.filter((d) => {
      const q = query.trim().toLowerCase()
      const matchQ = !q || d.name.toLowerCase().includes(q) || d.specialty.toLowerCase().includes(q)
      const matchSpec = spec === 'Все' || d.category === spec
      const matchGender = gender === 'all' || d.gender === gender
      const matchOnline = !onlineOnly || d.online
      return matchQ && matchSpec && matchGender && matchOnline
    })
    list = [...list].sort((a, b) => {
      if (sort === 'rating') return b.rating - a.rating
      if (sort === 'priceAsc') return a.price - b.price
      if (sort === 'priceDesc') return b.price - a.price
      return b.experience - a.experience
    })
    return list
  }, [query, spec, gender, onlineOnly, sort])

  return (
    <Page title="Врачи">
      <PageHeader
        title="Каталог врачей"
        subtitle="Найдите специалиста по направлению, опыту и стоимости приёма. Все врачи — с подтверждённой квалификацией."
        crumbs={[{ label: 'Врачи' }]}
      />

      <section className="section-sm" style={{ paddingTop: 24 }}>
        <div className="container">
          <div className={`glass ${styles.filters}`}>
            <div className={styles.searchBox}>
              <Search size={18} />
              <input
                type="text"
                placeholder="Поиск по имени или специальности"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Поиск врача"
              />
            </div>
            <select value={spec} onChange={(e) => setSpec(e.target.value)} aria-label="Специализация">
              {specialties.map((s) => <option key={s} value={s}>{s === 'Все' ? 'Все специализации' : s}</option>)}
            </select>
            <select value={gender} onChange={(e) => setGender(e.target.value as typeof gender)} aria-label="Пол">
              <option value="all">Любой пол</option>
              <option value="male">Мужской</option>
              <option value="female">Женский</option>
            </select>
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label="Сортировка">
              <option value="rating">По рейтингу</option>
              <option value="experience">По опыту</option>
              <option value="priceAsc">Сначала дешевле</option>
              <option value="priceDesc">Сначала дороже</option>
            </select>
            <label className={styles.toggle}>
              <input type="checkbox" checked={onlineOnly} onChange={(e) => setOnlineOnly(e.target.checked)} />
              <span>Онлайн-приём</span>
            </label>
          </div>

          <div className={styles.resultRow}>
            <SlidersHorizontal size={16} />
            <span>Найдено специалистов: <strong>{filtered.length}</strong></span>
          </div>

          {filtered.length > 0 ? (
            <div className={styles.grid}>
              {filtered.map((d, i) => (
                <Reveal key={d.id} dir="up" delay={Math.min(i * 0.05, 0.3)}><DoctorCard doctor={d} /></Reveal>
              ))}
            </div>
          ) : (
            <div className={styles.empty}>По заданным фильтрам врачи не найдены. Попробуйте смягчить условия.</div>
          )}
        </div>
      </section>
    </Page>
  )
}
