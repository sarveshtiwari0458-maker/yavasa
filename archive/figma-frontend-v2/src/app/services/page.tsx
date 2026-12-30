import Image from 'next/image'
import Link from 'next/link'
import { services } from '@/lib/data'

export default function ServicesPage() {
  return (
    <main className="shell section">
      <div className="section-head">
        <div><div className="eyebrow dark-eyebrow">YAVASA SERVICES</div><h2>Make the stay feel considered.</h2><p>Optional services, coordinated around the stay you already chose.</p></div>
        <Link href="/" className="btn">Back home</Link>
      </div>
      <div className="cardgrid service-grid">
        {services.map((service) => (
          <Link href={`/services/${service.id}`} className="stay-card" key={service.id}>
            <div className="stay-image service-image"><Image src={service.image} alt={service.name} fill sizes="(max-width: 760px) 100vw, (max-width: 1080px) 50vw, 25vw"/><span className="image-badge">Optional</span></div>
            <div className="stay-meta"><div><h3>{service.name}</h3><div className="meta">{service.subtitle}</div></div><div className="price">{service.price}</div></div>
          </Link>
        ))}
      </div>
    </main>
  )
}
