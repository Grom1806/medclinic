import Breadcrumbs from './Breadcrumbs'
import Reveal from './Reveal'

export default function PageHeader({
  title,
  subtitle,
  crumbs,
}: {
  title: string
  subtitle?: string
  crumbs: { label: string; to?: string }[]
}) {
  return (
    <section style={{ paddingTop: 48, paddingBottom: 8 }}>
      <div className="container">
        <Breadcrumbs items={crumbs} />
        <Reveal dir="up">
          <h1 className="section-title" style={{ marginTop: 16 }}>{title}</h1>
          {subtitle && <p className="section-sub">{subtitle}</p>}
        </Reveal>
      </div>
    </section>
  )
}
