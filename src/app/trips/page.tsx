import Link from 'next/link'

export default function TripsPage() {
  return <main className="shell section"><div className="section-head"><div><div className="eyebrow">YOUR YAVASA</div><h2>My trips</h2><p>Upcoming and past stays will appear here after auth + booking are connected.</p></div><Link href="/search" className="btn btn-primary">Explore stays</Link></div><div className="notice">No bookings yet. The database schema already reserves a dedicated bookings table for this flow.</div></main>
}
