import { useMemo, useState } from 'react'
import { Search, Printer, Download } from 'lucide-react'
import Page from '../components/Page'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import { useContent } from '../data/content'
import { useT } from '../i18n'
import styles from './Prices.module.css'

export default function Prices() {
  const t = useT()
  const { prices } = useContent()
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState('') // '' === all

  const categories = useMemo(() => Array.from(new Set(prices.map((p) => p.category))), [prices])
  const filtered = useMemo(
    () =>
      prices.filter((p) => {
        const q = query.trim().toLowerCase()
        return (!q || p.service.toLowerCase().includes(q)) && (cat === '' || p.category === cat)
      }),
    [prices, query, cat],
  )

  return (
    <Page title={t.nav.prices}>
      <PageHeader
        title={t.prices.title}
        subtitle={t.prices.subtitle}
        crumbs={[{ label: t.nav.prices }]}
      />
      <section className="section-sm" style={{ paddingTop: 24 }}>
        <div className="container">
          <div className={`glass ${styles.toolbar}`}>
            <div className={styles.search}>
              <Search size={18} />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.prices.search} aria-label={t.prices.search} />
            </div>
            <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label={t.prices.all}>
              <option value="">{t.prices.all}</option>
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <div className={styles.actions}>
              <button className="btn btn-ghost btn-sm" onClick={() => window.print()}><Printer size={16} /> {t.prices.print}</button>
              <button className="btn btn-ghost btn-sm" onClick={() => window.print()}><Download size={16} /> {t.prices.download}</button>
            </div>
          </div>

          <Reveal dir="up">
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr><th>{t.prices.colService}</th><th>{t.prices.colCategory}</th><th>{t.prices.colPrice}</th></tr>
                </thead>
                <tbody>
                  {filtered.map((p) => (
                    <tr key={p.service}>
                      <td data-label={t.prices.colService}>{p.service}</td>
                      <td data-label={t.prices.colCategory}><span className={styles.tag}>{p.category}</span></td>
                      <td data-label={t.prices.colPrice} className={styles.priceCell}>{p.price.toLocaleString(t.locale)} {t.currency}</td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr><td colSpan={3} style={{ textAlign: 'center', padding: 40, color: 'var(--text-soft)' }}>{t.prices.empty}</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </Reveal>
          <p className={styles.note}>{t.prices.note}</p>
        </div>
      </section>
    </Page>
  )
}
