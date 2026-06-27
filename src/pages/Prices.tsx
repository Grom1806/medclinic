import { useMemo, useState } from 'react'
import { Search, Printer, Download } from 'lucide-react'
import Page from '../components/Page'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import { prices } from '../data/content'
import styles from './Prices.module.css'

export default function Prices() {
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState('Все')

  const categories = useMemo(() => ['Все', ...Array.from(new Set(prices.map((p) => p.category)))], [])
  const filtered = useMemo(
    () =>
      prices.filter((p) => {
        const q = query.trim().toLowerCase()
        return (!q || p.service.toLowerCase().includes(q)) && (cat === 'Все' || p.category === cat)
      }),
    [query, cat],
  )

  return (
    <Page title="Цены">
      <PageHeader
        title="Цены на услуги"
        subtitle="Прозрачные цены без скрытых платежей. Актуальный прайс-лист клиники AURA."
        crumbs={[{ label: 'Цены' }]}
      />
      <section className="section-sm" style={{ paddingTop: 24 }}>
        <div className="container">
          <div className={`glass ${styles.toolbar}`}>
            <div className={styles.search}>
              <Search size={18} />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Поиск услуги" aria-label="Поиск услуги" />
            </div>
            <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Категория">
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <div className={styles.actions}>
              <button className="btn btn-ghost btn-sm" onClick={() => window.print()}><Printer size={16} /> Печать</button>
              <button className="btn btn-ghost btn-sm" onClick={() => window.print()}><Download size={16} /> Скачать PDF</button>
            </div>
          </div>

          <Reveal dir="up">
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr><th>Услуга</th><th>Направление</th><th>Цена</th></tr>
                </thead>
                <tbody>
                  {filtered.map((p) => (
                    <tr key={p.service}>
                      <td data-label="Услуга">{p.service}</td>
                      <td data-label="Направление"><span className={styles.tag}>{p.category}</span></td>
                      <td data-label="Цена" className={styles.priceCell}>{p.price.toLocaleString('ru-RU')} ₽</td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr><td colSpan={3} style={{ textAlign: 'center', padding: 40, color: 'var(--text-soft)' }}>Ничего не найдено</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </Reveal>
          <p className={styles.note}>* Цены носят справочный характер. Точная стоимость определяется на приёме.</p>
        </div>
      </section>
    </Page>
  )
}
