import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { stays } from '@/lib/data'

export default async function PropertyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const stay = stays.find(s => s.id === id)
  if (!stay) notFound()

  return (
    <main className="shell property">
      <Link href="/search" className="back">← Back to stays</Link>
      <div className="gallery" aria-label={`${stay.name} gallery`}>
        {stay.images.map((image, index) => (
          <div key={image} className={['main','g2','g3','g4'][index] ?? 'g5'}>
            <Image src={image} alt={`${stay.name} view ${index + 1}`} fill sizes="(max-width: 760px) 100vw, (max-width: 1080px) 50vw, 50vw" priority={index === 0} />
          </div>
        ))}
      </div>
      <div className="property-grid">
        <div>
          <div className="eyebrow">{stay.kind.toUpperCase()} · {stay.location.toUpperCase()}</div>
          <h1>{stay.name}</h1>
          <div className="submeta">{stay.location} · ★ {stay.rating} · {stay.reviews} reviews</div>
          <div className="info-row"><span>{stay.guests} guests</span><span>{stay.bedrooms} bedrooms</span><span>{stay.beds} beds</span><span>{stay.baths} baths</span></div>
          <p className="description"><strong>About this stay</strong><br />{stay.description}</p>
          <div className="notice">Hosted by {stay.host}. Your booking, host details and verification can be connected to Supabase without changing this page structure.</div>
          <section className="section" style={{paddingBottom:0}}><div className="eyebrow">ESSENTIALS</div><h2>Amenities</h2><div className="amenitygrid">{['Private pool','Wi-Fi','Kitchen','Air conditioning','Garden','Parking','Workspace','Essentials'].map(a => <div className="amenity" key={a}>{a}</div>)}</div></section>
          <section className="reviews"><div className="eyebrow">WHAT GUESTS SAY</div><h2>Guest reviews</h2><div className="reviewgrid">{['Beautifully calm and thoughtfully designed.','The kind of place that makes a weekend feel longer.','Warm host, quiet neighbourhood, easy stay.'].map((r,i) => <article className="review" key={r}><strong>★ 5.0</strong><p>{r}</p><small>Guest {i+1}</small></article>)}</div></section>
        </div>
        <aside className="booking">
          <div><span className="booking-price">₹{stay.price.toLocaleString('en-IN')}</span> <small>per night</small></div>
          <label>Check-in</label><input className="input" type="date" />
          <label>Check-out</label><input className="input" type="date" />
          <label>Guests</label><select className="input" defaultValue={String(Math.min(2, stay.guests))}>{Array.from({length:stay.guests}, (_,i)=>i+1).map(n=><option key={n} value={n}>{n} guest{n>1?'s':''}</option>)}</select>
          <div className="total"><span>Total</span><strong>₹{stay.price.toLocaleString('en-IN')}</strong></div>
          <Link className="btn btn-primary full" href={`/checkout?stay=${stay.id}`}>Reserve</Link>
          <div className="meta" style={{marginTop:12}}>No charge until booking is confirmed.</div>
        </aside>
      </div>
    </main>
  )
}
