'use client'

import { FormEvent, useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setMessage('')
    const supabase = createClient()
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setBusy(false)
    setMessage(error ? error.message : 'Signed in. The authenticated dashboard will be wired next.')
  }

  return <main className="shell center"><div className="auth"><div className="eyebrow">YAVASA ACCOUNT</div><h1>Welcome back.</h1><p className="meta">Sign in to manage your trips and listings.</p><form className="formgrid" onSubmit={submit}><label>Email<input className="input" value={email} onChange={e=>setEmail(e.target.value)} type="email" required /></label><label>Password<input className="input" value={password} onChange={e=>setPassword(e.target.value)} type="password" required /></label><button className="btn btn-primary" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button></form>{message && <p className="notice" style={{marginTop:16}}>{message}</p>}<p className="meta" style={{marginTop:20}}>Demo authentication is ready for Supabase credentials once the project is connected.</p><Link href="/" className="back">← Back to YAVASA</Link></div></main>
}
