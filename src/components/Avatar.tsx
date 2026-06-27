import { useState } from 'react'

export default function Avatar({
  src,
  name,
  className,
}: {
  src: string
  name: string
  className?: string
}) {
  const [failed, setFailed] = useState(false)
  const initials = name
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0])
    .join('')

  if (failed) {
    return (
      <div className={className} aria-hidden style={{ display: 'grid', placeItems: 'center', background: 'var(--gradient-brand)', color: '#fff', fontWeight: 700, fontSize: '1.6rem' }}>
        {initials}
      </div>
    )
  }
  return (
    <img
      className={className}
      src={src}
      alt={name}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}
