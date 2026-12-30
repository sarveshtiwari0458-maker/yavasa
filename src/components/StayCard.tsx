import Link from 'next/link'
import type { Stay } from '@/lib/data'

export function StayCard({ stay, tone = '' }: { stay: Stay; tone?: string }) {
  return (
    <Link href={`/property/${stay.id}`} className="stay-card">
      <div className={`image ${tone}`} aria-hidden="true" />
      <div className="stay-meta">
        <div>
          <h3>{stay.name}</h3>
          <div className="meta">{stay.location} · ★ {stay.rating} · {stay.reviews} reviews</div>
        </div>
        <div className="price">₹{stay.price.toLocaleString('en-IN')} / night</div>
      </div>
    </Link>
  )
}
