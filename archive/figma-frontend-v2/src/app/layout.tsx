import type { Metadata } from 'next'
import './globals.css'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'YAVASA — Where the journey stays awhile.',
  description: 'Handpicked stays across India, from coastal homes to mountain hideaways.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="header-inner">
            <Link href="/" className="brand">YAVASA</Link>
            <nav className="navlinks" aria-label="Primary">
              <Link href="/">Stays</Link>
              <Link href="/search">Explore</Link>
              <Link href="/services">Services</Link>
              <Link href="/trips">My trips</Link>
              <Link href="/host">Become a host</Link>
              <Link href="/login" className="nav-signin">Sign in</Link>
            </nav>
            <Link href="/search" className="menu-btn">Menu</Link>
          </div>
        </header>
        {children}
        <footer className="shell footer">
          <span>© {new Date().getFullYear()} YAVASA</span>
          <span>Where the journey stays awhile.</span>
        </footer>
      </body>
    </html>
  )
}
