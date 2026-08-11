import { useEffect, useState } from 'react'

interface NavProps {
  dark: boolean
  onToggleDark: () => void
}

export default function Nav({ dark, onToggleDark }: NavProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const navLinks = [
    { label: 'Work', href: '#work' },
    { label: 'Experience', href: '#experience' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ]

  const linkStyle: React.CSSProperties = {
    color: 'var(--fg-muted)',
    fontSize: '14px',
    fontWeight: 500,
    letterSpacing: '-0.01em',
    textDecoration: 'none',
    transition: 'color 0.2s',
  }

  return (
    <>
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          backgroundColor: scrolled ? 'var(--bg)' : 'transparent',
          borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
          transition: 'all 0.3s ease',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>
            {/* Name */}
            <a
              href="#"
              className="font-display"
              style={{ color: 'var(--fg)', fontWeight: 800, fontSize: '18px', letterSpacing: '-0.03em', textDecoration: 'none', whiteSpace: 'nowrap' }}
            >
              EULOGIO B. DAYANGCO JR
            </a>

            {/* Desktop links */}
            <div className="nav-desktop-links" style={{ alignItems: 'center', gap: '32px' }}>
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  style={linkStyle}
                  onMouseEnter={(e) => ((e.target as HTMLAnchorElement).style.color = 'var(--fg)')}
                  onMouseLeave={(e) => ((e.target as HTMLAnchorElement).style.color = 'var(--fg-muted)')}
                >
                  {l.label}
                </a>
              ))}
            </div>

            {/* Right */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              {/* Availability */}
              <div
                className="nav-availability"
                style={{
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '13px',
                  fontWeight: 500,
                  color: 'var(--fg-muted)',
                }}
              >
                <span
                  style={{
                    width: '7px',
                    height: '7px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--green)',
                    animation: 'pulse-dot 2s ease-in-out infinite',
                    flexShrink: 0,
                  }}
                />
                Available for opportunities
              </div>

              {/* Dark toggle */}
              <button
                onClick={onToggleDark}
                aria-label="Toggle dark mode"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  border: '1px solid var(--border)',
                  background: 'var(--card)',
                  color: 'var(--fg-muted)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '16px',
                  flexShrink: 0,
                  transition: 'background 0.2s, border-color 0.2s',
                }}
              >
                {dark ? '☀' : '◐'}
              </button>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Menu"
                className="nav-hamburger"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  border: '1px solid var(--border)',
                  background: 'var(--card)',
                  color: 'var(--fg)',
                  cursor: 'pointer',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '4px',
                }}
              >
                <span style={{ width: '16px', height: '1.5px', background: 'var(--fg)', display: 'block', transition: 'all 0.2s', transform: menuOpen ? 'rotate(45deg) translateY(5.5px)' : 'none' }} />
                <span style={{ width: '16px', height: '1.5px', background: 'var(--fg)', display: 'block', opacity: menuOpen ? 0 : 1, transition: 'all 0.2s' }} />
                <span style={{ width: '16px', height: '1.5px', background: 'var(--fg)', display: 'block', transition: 'all 0.2s', transform: menuOpen ? 'rotate(-45deg) translateY(-5.5px)' : 'none' }} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 90,
          backgroundColor: 'var(--bg)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '40px',
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'all' : 'none',
          transition: 'opacity 0.3s ease',
        }}
        className="nav-mobile-menu"
      >
        {navLinks.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setMenuOpen(false)}
            className="font-display"
            style={{
              color: 'var(--fg)',
              fontSize: '32px',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              textDecoration: 'none',
            }}
          >
            {l.label}
          </a>
        ))}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--fg-muted)', fontSize: '14px', fontWeight: 500, marginTop: '8px' }}>
          <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: 'var(--green)', animation: 'pulse-dot 2s ease-in-out infinite' }} />
          Available for opportunities
        </div>
      </div>
    </>
  )
}
