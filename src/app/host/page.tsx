import Link from 'next/link'

export default function HostPage() {
  return <main className="shell section"><div className="section-head"><div><div className="eyebrow">YAVASA HOST</div><h2>Make room for a good stay.</h2><p>The host workspace will manage listings, photos, pricing, calendar, bookings and earnings from one account.</p></div><Link href="/login" className="btn btn-primary">Sign in</Link></div><div className="cardgrid"><div className="amenity"><strong>Listings</strong><p className="meta">Create, edit, publish and pause properties.</p></div><div className="amenity"><strong>Calendar</strong><p className="meta">Block dates and prevent double bookings.</p></div><div className="amenity"><strong>Bookings</strong><p className="meta">Review incoming reservations and status.</p></div><div className="amenity"><strong>Earnings</strong><p className="meta">Track booking totals and payouts.</p></div></div></main>
}
