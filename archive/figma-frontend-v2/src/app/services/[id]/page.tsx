import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { services } from '@/lib/data'

export default async function ServiceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const service = services.find(s => s.id === id)
  if (!service) notFound()
  return (
    <main className="shell property">
      <Link href="/services" className="back">← Back to services</Link>
      <section className="service-detail-hero">
        <div className="service-detail-image"><Image src={service.image} alt={service.name} fill sizes="(max-width: 760px) 100vw, 55vw" priority/></div>
        <div className="service-detail-copy"><div className="eyebrow">YAVASA PARTNER SERVICE</div><h1>{service.subtitle}</h1><p className="description">{service.name} is an optional add-on coordinated around your stay. Choose a date, confirm the details and add it to your trip.</p><div className="service-price">{service.price}</div><Link href="/checkout" className="btn btn-primary">Add to stay</Link></div>
      </section>
    </main>
  )
}
