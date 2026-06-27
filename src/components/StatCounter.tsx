import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { useCountUp } from '../hooks/useCountUp'
import type { Stat } from '../data/content'

export default function StatCounter({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const value = useCountUp(stat.value, 1800, inView)
  return (
    <div ref={ref} style={{ textAlign: 'center' }}>
      <div className="gradient-text" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(2.2rem, 5vw, 3.4rem)', lineHeight: 1 }}>
        {value.toLocaleString('ru-RU')}{stat.suffix}
      </div>
      <div style={{ color: 'var(--text-soft)', marginTop: 8, fontWeight: 600 }}>{stat.label}</div>
    </div>
  )
}
