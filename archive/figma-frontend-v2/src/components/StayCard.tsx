import Image from 'next/image'
import Link from 'next/link'
import type { Stay } from '@/lib/data'

export function StayCard({ stay, tone = '' }: { stay: Stay; tone?: string }) {
  return (
    <Link href={`/property/${stay.id}`} className="stay-card group">
      <div className={`stay-image ${tone}`}>
        <Image src={stay.images[0]} alt={`${stay.name} in ${stay.location}`} fill sizes="(max-width: 760px) 100vw, (max-width: 1080px) 50vw, 25vw" />
        <span className="image-badge">{stay.kind}</span>
        <span className="heart" aria-hidden="true">♡</span>
      </div>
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
