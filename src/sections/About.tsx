import { useInView } from '../hooks/useInView'

export default function About() {
  const { ref, inView } = useInView()

  return (
    <section id="about" style={{ padding: '120px 0', borderBottom: '1px solid var(--border)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <div ref={ref} className={`reveal ${inView ? 'visible' : ''}`}>
          {/* Section label */}
          <div className="font-mono" style={{ fontSize: '11px', fontWeight: 500, color: 'var(--accent)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '24px' }}>
            About
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'start' }} className="grid-2col">
            {/* Left heading */}
            <div>
              <h2
                className="font-display"
                style={{
                  fontSize: 'clamp(32px, 4vw, 52px)',
                  fontWeight: 800,
                  lineHeight: 1.1,
                  letterSpacing: '-0.04em',
                  color: 'var(--fg)',
                  marginBottom: '32px',
                }}
              >
                Engineer by craft.{' '}
                <span style={{ color: 'var(--fg-muted)' }}>Designer by mindset.</span>
              </h2>

              {/* What I build / How I work cards */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div style={{ padding: '20px', borderRadius: '10px', border: '1px solid var(--border)', backgroundColor: 'var(--card)' }}>
                  <div className="font-mono" style={{ fontSize: '10px', fontWeight: 600, color: 'var(--fg-subtle)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '12px' }}>
                    What I Build
                  </div>
                  {['Web Applications', 'Design Systems', 'Responsive Interfaces', 'Digital Experiences'].map((item) => (
                    <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                      <span style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: 'var(--accent)', flexShrink: 0 }} />
                      <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--fg-muted)' }}>{item}</span>
                    </div>
                  ))}
                </div>
                <div style={{ padding: '20px', borderRadius: '10px', border: '1px solid var(--border)', backgroundColor: 'var(--card)' }}>
                  <div className="font-mono" style={{ fontSize: '10px', fontWeight: 600, color: 'var(--fg-subtle)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '12px' }}>
                    How I Work
                  </div>
                  {['Understand', 'Design', 'Build', 'Refine'].map((item, i) => (
                    <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                      <span className="font-mono" style={{ fontSize: '10px', color: 'var(--fg-subtle)', width: '20px', flexShrink: 0 }}>0{i + 1}</span>
                      <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--fg-muted)' }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right body copy */}
            <div>
              <p style={{ fontSize: '17px', lineHeight: 1.75, color: 'var(--fg-muted)', marginBottom: '24px' }}>
                I'm a Senior Frontend Developer with 9+ years of experience building web applications and digital experiences.
              </p>
              <p style={{ fontSize: '17px', lineHeight: 1.75, color: 'var(--fg-muted)', marginBottom: '24px' }}>
                My strongest area is frontend engineering, particularly React and TypeScript, while my experience with Angular, Vue/Nuxt, GraphQL, CMS platforms, and UI/UX allows me to work comfortably across the product development process.
              </p>
              <p style={{ fontSize: '17px', lineHeight: 1.75, color: 'var(--fg-muted)' }}>
                I care about more than making interfaces work. I care about making them understandable, maintainable, responsive, and enjoyable to use.
              </p>

              <div
                style={{
                  marginTop: '40px',
                  padding: '20px 24px',
                  borderRadius: '10px',
                  borderTop: '1px solid var(--border)',
                  borderRight: '1px solid var(--border)',
                  borderBottom: '1px solid var(--border)',
                  borderLeft: '3px solid var(--accent)',
                  backgroundColor: 'var(--card)',
                }}
              >
                <p style={{ fontSize: '14px', lineHeight: 1.7, color: 'var(--fg-muted)', fontStyle: 'italic' }}>
                  "The best interfaces are the ones users don't have to think about."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
