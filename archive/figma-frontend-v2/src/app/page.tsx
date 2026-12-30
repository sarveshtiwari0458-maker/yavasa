import Image from 'next/image'
import Link from 'next/link'
import { StayCard } from '@/components/StayCard'
import { destinations, stays } from '@/lib/data'

export default function HomePage() {
  const popular = stays.slice(0, 4)
  return (
    <main className="home-shell">
      <section className="hero-wrap">
        <div className="hero-search" role="search">
          <div className="searchfield"><small>Where</small><div>Search destinations</div></div>
          <div className="searchfield"><small>When</small><div>Add dates</div></div>
          <div className="searchfield"><small>Guests</small><div>Add guests</div></div>
          <Link href="/search" className="searchbutton" aria-label="Search">⌕</Link>
        </div>

        <div className="categories" aria-label="Stay categories">
          {['All stays','Villas','Cabins','Heritage','Beach','Forest','Mountain'].map((item, index) => (
            <Link href="/search" className={`chip ${index === 0 ? 'active' : ''}`} key={item}>{item}</Link>
          ))}
        </div>

        <div className="hero-card">
          <Image src={stays[0].images[0]} alt="Villa with pool in Goa" className="hero-photo" fill priority sizes="100vw" />
          <div className="hero-overlay" />
          <div className="hero-content">
            <div className="eyebrow">YAVASA JOURNEYS</div>
            <h1 className="serif">Stay somewhere worth remembering.</h1>
            <p>Handpicked homes, cabins and hideaways across India — made for the moments between going and coming home.</p>
            <Link href="/search" className="btn btn-primary">Explore stays</Link>
          </div>
          <div className="hero-detail">
            <span>THIS WEEKEND</span>
            <strong>GOA</strong>
            <small>Assagao · 4.92 guest rating</small>
          </div>
        </div>
      </section>

      <section className="section surface-section">
        <div className="section-head"><div><div className="eyebrow dark-eyebrow">PLACES WITH CHARACTER</div><h2>Popular stays</h2><p>Places with a little more character.</p></div><Link href="/search" className="btn">See all</Link></div>
        <div className="cardgrid">{popular.map((stay) => <StayCard key={stay.id} stay={stay} />)}</div>
      </section>

      <section className="section destination-section">
        <div className="section-head"><div><div className="eyebrow dark-eyebrow">GO SOMEWHERE NEW</div><h2>Explore by destination</h2><p>From slow coastal mornings to mountain air.</p></div></div>
        <div className="dest-grid">
          {destinations.map((destination) => (
            <Link href={`/search?destination=${encodeURIComponent(destination.name)}`} className="destination-card" key={destination.name}>
              <Image src={destination.image} alt={destination.name} fill sizes="(max-width: 760px) 100vw, (max-width: 1080px) 50vw, 33vw" />
              <div className="destination-overlay" />
              <div className="destination-copy"><h3>{destination.name}</h3><p>{destination.subtitle}</p></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section map-wrap">
        <div className="map-section">
          <div>
            <div className="eyebrow">FIND YOUR NEXT PLACE</div>
            <h2 className="serif map-title">Stay close to what calls you.</h2>
            <p className="map-copy">Map-first discovery is part of the YAVASA search experience — so you can explore a region spatially before you commit to a stay.</p>
            <div className="map-visual">
              <span className="map-road road-a"/><span className="map-road road-b"/><span className="map-road road-c"/>
              <span className="pin" style={{left:'23%',top:'36%'}}/><span className="pin" style={{left:'62%',top:'58%'}}/><span className="pin" style={{left:'76%',top:'24%'}}/>
            </div>
          </div>
          <div className="panel">
            <div className="eyebrow">NEARBY STAYS</div>
            <h3>Places worth the detour.</h3>
            {stays.slice(0,3).map(stay => <Link className="nearby" href={`/property/${stay.id}`} key={stay.id}><div><strong>{stay.name}</strong><span>{stay.location}</span></div><span>₹{stay.price.toLocaleString('en-IN')}</span></Link>)}
            <Link href="/search" className="map-link">Explore the map →</Link>
          </div>
        </div>
      </section>

      <section className="host-cta">
        <div><div className="eyebrow dark-eyebrow">FOR THOSE WHO OPEN THEIR DOORS</div><h2 className="serif">Your place could become someone’s favourite stay.</h2><p className="cta-copy">List a distinctive home, set your calendar and welcome guests looking for a place with character.</p></div>
        <Link href="/host" className="btn btn-primary">Become a host</Link>
      </section>
    </main>
  )
}
