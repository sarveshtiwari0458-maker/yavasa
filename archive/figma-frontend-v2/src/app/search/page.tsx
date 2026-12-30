import Link from 'next/link'
import { stays } from '@/lib/data'
import { StayCard } from '@/components/StayCard'

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> }

export default async function SearchPage({ searchParams }: Props) {
  const params = await searchParams
  const destination = typeof params.destination === 'string' ? params.destination : ''
  const q = typeof params.q === 'string' ? params.q.toLowerCase() : ''
  const filtered = stays.filter(s => (!destination || s.region === destination) && (!q || `${s.name} ${s.location} ${s.kind}`.toLowerCase().includes(q)))
  return (
    <main className="shell section">
      <div className="section-head"><div><div className="eyebrow">YAVASA EXPLORE</div><h2>Find a stay that fits the trip.</h2><p>{filtered.length} stays in the current discovery set.</p></div><Link href="/" className="btn">Back home</Link></div>
      {filtered.length ? <div className="cardgrid">{filtered.map((s, i) => <StayCard key={s.id} stay={s} tone={`alt${(i % 3) + 1}`} />)}</div> : <div className="notice">No stays match this filter yet. Try another destination.</div>}
    </main>
  )
}
