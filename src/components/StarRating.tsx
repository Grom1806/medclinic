import { Star } from 'lucide-react'

export default function StarRating({ value, size = 16 }: { value: number; size?: number }) {
  return (
    <span style={{ display: 'inline-flex', gap: 2 }} aria-label={`Рейтинг ${value} из 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          fill={i <= Math.round(value) ? '#f59e0b' : 'transparent'}
          color={i <= Math.round(value) ? '#f59e0b' : 'var(--text-muted)'}
        />
      ))}
    </span>
  )
}
