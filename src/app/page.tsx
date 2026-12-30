import Link from 'next/link'
import { StayCard } from '@/components/StayCard'
import { stays } from '@/lib/data'

export default function HomePage() {
  const popular = stays.slice(0, 4)
  return (
    <main className="shell">
      <section className="hero">
        <div className="searchbar" role="search">
          <div className="searchfield"><small>Where</small><div>Search destinations</div></div>
          <div className="searchfield"><small>When</small><div>Add dates</div></div>
          <div className="searchfield"><small>Guests</small><div>Add guests</div></div>
          <Link className="searchbutton" href="/search" aria-label="Search">⌕</Link>
        </div>
        <div className="categories" aria-label="Stay categories">
          {['All stays','Villas','Cabins','Heritage','Beach','Forest','Mountain'].map((item, index) => <Link href="/search" className={`chip ${index === 0 ? 'active' : ''}`} key={item}>{item}</Link>)}
        </div>
        <div className="hero-card">
          <div className="hero-content">
            <div className="eyebrow">YAVASA JOURNEYS</div>
            <h1 className="serif">Stay somewhere worth remembering.</h1>
            <p>Handpicked homes, cabins and hideaways across India — made for the moments between going and coming home.</p>
            <Link href="/search" className="btn btn-primary">Explore stays</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-head"><div><div className="eyebrow">PLACES WITH CHARACTER</div><h2>Popular stays</h2></div><Link href="/search" className="btn">See all</Link></div>
        <div className="cardgrid">{popular.map((stay, i) => <StayCard key={stay.id} stay={stay} tone={i ? `alt${i}` : ''} />)}</div>
      </section>

      <section className="section">
        <div className="section-head"><div><div className="eyebrow">GO SOMEWHERE NEW</div><h2>Explore by destination</h2><p>From slow coastal mornings to mountain air.</p></div></div>
        <div className="dest-grid">
          <Link href="/search?destination=Goa" className="destination dest-goa"><h3>Goa</h3><p>Beach houses</p></Link>
          <Link href="/search?destination=Manali" className="destination dest-manali"><h3>Manali</h3><p>Mountain cabins</p></Link>
          <Link href="/search?destination=Jaipur" className="destination dest-jaipur"><h3>Jaipur</h3><p>Heritage stays</p></Link>
          <Link href="/search?destination=Alibaug" className="destination dest-alibaug"><h3>Alibaug</h3><p>Weekend escapes</p></Link>
          <Link href="/search?destination=Coorg" className="destination dest-coorg"><h3>Coorg</h3><p>Forest retreats</p></Link>
          <Link href="/search?destination=Udaipur" className="destination dest-udaipur"><h3>Udaipur</h3><p>Lakeside stays</p></Link>
        </div>
      </section>

      <section className="section">
        <div className="map-section">
          <div>
            <div className="eyebrow">FIND YOUR NEXT PLACE</div>
            <h2 className="serif" style={{fontSize:42, margin:'8px 0 14px'}}>Stay close to what calls you.</h2>
            <p style={{color:'var(--dark-muted)',maxWidth:560,lineHeight:1.7}}>Map-first discovery is coming into the core search experience. This foundation keeps the spatial layer separate so a real maps provider can be connected without changing booking logic.</p>
            <div className="map-visual"><span className="pin" style={{left:'23%',top:'36%'}}/><span className="pin" style={{left:'62%',top:'58%'}}/><span className="pin" style={{left:'76%',top:'24%'}}/></div>
          </div>
          <div className="panel">
            <div className="eyebrow">NEARBY STAYS</div>
            <h3>Places worth the detour.</h3>
            {stays.slice(0,3).map(stay => <Link className="nearby" href={`/property/${stay.id}`} key={stay.id}><div><strong>{stay.name}</strong><span>{stay.location}</span></div><span>₹{stay.price.toLocaleString('en-IN')}</span></Link>)}
          </div>
        </div>
      </section>

      <section className="host-cta">
        <div><div className="eyebrow">FOR THOSE WHO OPEN THEIR DOORS</div><h2 className="serif">Your place could become someone’s favourite stay.</h2><p style={{color:'var(--muted)',maxWidth:620}}>List a distinctive home, set your calendar and welcome guests looking for a place with character.</p></div>
        <Link href="/host" className="btn btn-primary">Become a host</Link>
      </section>
    </main>
  )
}
