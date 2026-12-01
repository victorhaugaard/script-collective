'use client'

import { useEffect, useState } from 'react'
import styles from './Header.module.css'

const links = [
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Work' },
  { href: '#studio', label: 'Studio' },
  { href: '#storyset', label: 'storyset.io' },
]

export default function Header() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.75)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setOpen(false)
  const isLight = solid && !open

  return (
    <header className={`${styles.header} ${isLight ? styles.solid : ''} ${open ? styles.open : ''}`}>
      <div className={styles.inner}>
        <a href="#top" className={styles.logo} aria-label="Script Collective, back to top" onClick={close}>
          {/* Two stacked logos so the swap is a cross-fade, not a reload */}
          <img src="/brand/logo-2026-white.png" alt="" className={styles.logoWhite} />
          <img src="/brand/logo-2026-blue.png" alt="" className={styles.logoBlue} />
        </a>

        <nav className={styles.nav} aria-label="Main">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={close}>
              {l.label}
            </a>
          ))}
          <a href="#contact" className={styles.cta} onClick={close}>
            Request a quote
          </a>
        </nav>

        <button
          className={styles.menuButton}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
