import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import Page from '../components/Page'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import DoctorCard from '../components/DoctorCard'
import { useDoctors } from '../data/doctors'
import { useT } from '../i18n'
import styles from './Doctors.module.css'

type Sort = 'rating' | 'priceAsc' | 'priceDesc' | 'experience'

export default function Doctors() {
  const t = useT()
  const doctors = useDoctors()
  const [query, setQuery] = useState('')
  const [spec, setSpec] = useState('') // '' === all
  const [gender, setGender] = useState<'all' | 'male' | 'female'>('all')
  const [onlineOnly, setOnlineOnly] = useState(false)
  const [sort, setSort] = useState<Sort>('rating')

  const cats = useMemo(() => Array.from(new Set(doctors.map((d) => d.category))), [doctors])

  const filtered = useMemo(() => {
    let list = doctors.filter((d) => {
      const q = query.trim().toLowerCase()
      const matchQ = !q || d.name.toLowerCase().includes(q) || d.specialty.toLowerCase().includes(q)
      const matchSpec = spec === '' || d.category === spec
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
  }, [doctors, query, spec, gender, onlineOnly, sort])

  return (
    <Page title={t.nav.doctors}>
      <PageHeader
        title={t.doctors.title}
        subtitle={t.doctors.subtitle}
        crumbs={[{ label: t.nav.doctors }]}
      />

      <section className="section-sm" style={{ paddingTop: 24 }}>
        <div className="container">
          <div className={`glass ${styles.filters}`}>
            <div className={styles.searchBox}>
              <Search size={18} />
              <input
                type="text"
                placeholder={t.doctors.search}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label={t.doctors.search}
              />
            </div>
            <select value={spec} onChange={(e) => setSpec(e.target.value)} aria-label={t.doctors.allSpec}>
              <option value="">{t.doctors.allSpec}</option>
              {cats.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <select value={gender} onChange={(e) => setGender(e.target.value as typeof gender)} aria-label={t.doctors.anyGender}>
              <option value="all">{t.doctors.anyGender}</option>
              <option value="male">{t.doctors.male}</option>
              <option value="female">{t.doctors.female}</option>
            </select>
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label={t.doctors.sortRating}>
              <option value="rating">{t.doctors.sortRating}</option>
              <option value="experience">{t.doctors.sortExperience}</option>
              <option value="priceAsc">{t.doctors.sortPriceAsc}</option>
              <option value="priceDesc">{t.doctors.sortPriceDesc}</option>
            </select>
            <label className={styles.toggle}>
              <input type="checkbox" checked={onlineOnly} onChange={(e) => setOnlineOnly(e.target.checked)} />
              <span>{t.doctors.onlineOnly}</span>
            </label>
          </div>

          <div className={styles.resultRow}>
            <SlidersHorizontal size={16} />
            <span>{t.doctors.found} <strong>{filtered.length}</strong></span>
          </div>

          {filtered.length > 0 ? (
            <div className={styles.grid}>
              {filtered.map((d, i) => (
                <Reveal key={d.id} dir="up" delay={Math.min(i * 0.05, 0.3)}><DoctorCard doctor={d} /></Reveal>
              ))}
            </div>
          ) : (
            <div className={styles.empty}>{t.doctors.empty}</div>
          )}
        </div>
      </section>
    </Page>
  )
}
