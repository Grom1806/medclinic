import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { useT } from '../i18n'

export default function Breadcrumbs({ items }: { items: { label: string; to?: string }[] }) {
  const t = useT()
  return (
    <nav aria-label="breadcrumbs" style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
      <Link to="/" style={{ color: 'var(--text-soft)' }}>{t.breadcrumbHome}</Link>
      {items.map((it, i) => (
        <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <ChevronRight size={14} />
          {it.to ? <Link to={it.to} style={{ color: 'var(--text-soft)' }}>{it.label}</Link> : <span style={{ color: 'var(--text)' }}>{it.label}</span>}
        </span>
      ))}
    </nav>
  )
}
