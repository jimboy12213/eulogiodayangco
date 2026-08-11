import { useInView } from '../hooks/useInView'

export default function Contact() {
  const { ref, inView } = useInView()

  return (
    <section id="contact" style={{ padding: '140px 0 0' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <div ref={ref} className={`reveal ${inView ? 'visible' : ''}`}>
          {/* Outside the Code */}
          <div
            style={{
              padding: '48px',
              borderRadius: '16px',
              border: '1px solid var(--border)',
              backgroundColor: 'var(--card)',
              marginBottom: '80px',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '48px',
              alignItems: 'center',
            }}
            className="grid-2col"
          >
            <div>
              <div className="font-mono" style={{ fontSize: '11px', fontWeight: 500, color: 'var(--accent)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '16px' }}>
                Outside the Code
              </div>
              <h2 className="font-display" style={{ fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: 800, letterSpacing: '-0.04em', color: 'var(--fg)', lineHeight: 1.1 }}>
                Building things is a habit, not just a job.
              </h2>
            </div>
            <div>
              <p style={{ fontSize: '16px', lineHeight: 1.75, color: 'var(--fg-muted)' }}>
                Outside of professional work, I enjoy building practical digital products — tools and small applications that solve real problems. I'm interested in the intersection of good software and thoughtful design, and I bring that same curiosity to side projects and learning.
              </p>
            </div>
          </div>

          {/* Contact CTA */}
          <div style={{ textAlign: 'center', padding: '40px 0 120px' }}>
            <div className="font-mono" style={{ fontSize: '11px', fontWeight: 500, color: 'var(--accent)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '24px' }}>
              Let's Talk
            </div>
            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(36px, 6vw, 80px)',
                fontWeight: 900,
                letterSpacing: '-0.05em',
                color: 'var(--fg)',
                lineHeight: 1.0,
                marginBottom: '24px',
              }}
            >
              Let's build something useful.
            </h2>
            <p style={{ fontSize: '18px', color: 'var(--fg-muted)', marginBottom: '12px', maxWidth: '480px', margin: '0 auto 12px' }}>
              Looking for a senior frontend developer who can think beyond the code?
            </p>
            <p style={{ fontSize: '15px', color: 'var(--fg-subtle)', marginBottom: '40px' }}>
              I'm open to remote frontend engineering, UI/UX, and product-focused opportunities.
            </p>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '32px' }}>
              <a
                href="mailto:dayangcojimboy123@gmail.com"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '14px 28px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--fg)',
                  color: 'var(--bg)',
                  fontSize: '15px',
                  fontWeight: 700,
                  letterSpacing: '-0.01em',
                  textDecoration: 'none',
                  transition: 'opacity 0.2s',
                }}
                onMouseEnter={(e) => ((e.target as HTMLAnchorElement).style.opacity = '0.85')}
                onMouseLeave={(e) => ((e.target as HTMLAnchorElement).style.opacity = '1')}
              >
                Start a Conversation
              </a>
              <a
                href="https://www.linkedin.com/in/eulogio-dayangco-jr-a93207112/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '14px 28px',
                  borderRadius: '8px',
                  border: '1px solid var(--border)',
                  backgroundColor: 'transparent',
                  color: 'var(--fg)',
                  fontSize: '15px',
                  fontWeight: 600,
                  letterSpacing: '-0.01em',
                  textDecoration: 'none',
                  transition: 'background-color 0.2s',
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'var(--card)')}
                onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'transparent')}
              >
                View LinkedIn
              </a>
            </div>

            <a
              href="mailto:dayangcojimboy123@gmail.com"
              style={{ fontSize: '14px', color: 'var(--fg-muted)', textDecoration: 'none', borderBottom: '1px solid var(--border)', paddingBottom: '2px' }}
            >
              dayangcojimboy123@gmail.com
            </a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{ borderTop: '1px solid var(--border)', padding: '32px 24px', backgroundColor: 'var(--card)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div className="font-display" style={{ fontSize: '15px', fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--fg)', marginBottom: '2px' }}>
              Eulogio B. Dayangco, Jr.
            </div>
            <div style={{ fontSize: '13px', color: 'var(--fg-muted)', fontWeight: 500 }}>
              Senior Frontend Developer · UI/UX
            </div>
          </div>
          <div className="font-mono" style={{ fontSize: '12px', color: 'var(--fg-subtle)', letterSpacing: '0.04em' }}>
            React · TypeScript · Angular · Vue
          </div>
          <div style={{ fontSize: '12px', color: 'var(--fg-subtle)' }}>
            © 2026 Eulogio B. Dayangco, Jr.
          </div>
        </div>
      </div>
    </section>
  )
}
