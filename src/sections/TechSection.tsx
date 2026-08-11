import { useInView } from '../hooks/useInView'

const primary = [
  { name: 'React', level: 'primary' },
  { name: 'TypeScript', level: 'primary' },
]

const secondary = [
  { name: 'Angular', level: 'secondary' },
  { name: 'Vue', level: 'secondary' },
  { name: 'Nuxt', level: 'secondary' },
  { name: 'GraphQL', level: 'secondary' },
  { name: 'Node.js', level: 'secondary' },
]

const tertiary = [
  { name: 'Python', level: 'tertiary' },
  { name: 'Storybook', level: 'tertiary' },
  { name: 'AWS', level: 'tertiary' },
  { name: 'Strapi', level: 'tertiary' },
  { name: 'HubSpot', level: 'tertiary' },
  { name: 'Kentico', level: 'tertiary' },
  { name: 'Figma', level: 'tertiary' },
]

export default function TechSection() {
  const { ref, inView } = useInView()

  return (
    <section style={{ padding: '120px 0', borderBottom: '1px solid var(--border)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <div ref={ref} className={`reveal ${inView ? 'visible' : ''}`}>
          <div className="font-mono" style={{ fontSize: '11px', fontWeight: 500, color: 'var(--accent)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '16px' }}>
            Technology
          </div>
          <h2 className="font-display" style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 800, letterSpacing: '-0.04em', color: 'var(--fg)', lineHeight: 1.1, marginBottom: '16px' }}>
            Technical Toolkit
          </h2>
          <p style={{ fontSize: '16px', color: 'var(--fg-muted)', marginBottom: '56px', maxWidth: '480px' }}>
            Built over 9 years across three major frontend ecosystems and the broader product stack.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'start' }} className="grid-2col">
            {/* Left: Visual hierarchy */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Primary */}
              <div>
                <div className="font-mono" style={{ fontSize: '10px', fontWeight: 600, color: 'var(--fg-subtle)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '12px' }}>
                  Core
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                  {primary.map((tech) => (
                    <div
                      key={tech.name}
                      style={{
                        flex: 1,
                        padding: '24px',
                        borderRadius: '12px',
                        border: '1px solid var(--accent)',
                        backgroundColor: 'var(--accent-subtle)',
                        textAlign: 'center',
                      }}
                    >
                      <div className="font-display" style={{ fontSize: '22px', fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--accent)' }}>{tech.name}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Secondary */}
              <div>
                <div className="font-mono" style={{ fontSize: '10px', fontWeight: 600, color: 'var(--fg-subtle)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '12px' }}>
                  Frontend Ecosystems
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {secondary.map((tech) => (
                    <div
                      key={tech.name}
                      style={{
                        padding: '12px 18px',
                        borderRadius: '8px',
                        border: '1px solid var(--border)',
                        backgroundColor: 'var(--card)',
                      }}
                    >
                      <div className="font-display" style={{ fontSize: '14px', fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--fg)' }}>{tech.name}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tertiary */}
              <div>
                <div className="font-mono" style={{ fontSize: '10px', fontWeight: 600, color: 'var(--fg-subtle)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '12px' }}>
                  Tools & Platforms
                </div>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {tertiary.map((tech) => (
                    <div
                      key={tech.name}
                      style={{
                        padding: '6px 12px',
                        borderRadius: '6px',
                        border: '1px solid var(--border-subtle)',
                        backgroundColor: 'transparent',
                      }}
                    >
                      <div style={{ fontSize: '13px', fontWeight: 500, color: 'var(--fg-muted)' }}>{tech.name}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Ecosystem map */}
            <div style={{ position: 'relative', height: '360px' }}>
              {/* Central label */}
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  textAlign: 'center',
                }}
              >
                <div className="font-mono" style={{ fontSize: '10px', fontWeight: 600, color: 'var(--fg-subtle)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '8px' }}>
                  FRONTEND
                </div>
                <div
                  style={{
                    width: '120px',
                    height: '120px',
                    borderRadius: '50%',
                    border: '1.5px solid var(--accent)',
                    backgroundColor: 'var(--accent-subtle)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '4px',
                  }}
                >
                  <span className="font-display" style={{ fontSize: '15px', fontWeight: 800, color: 'var(--accent)', letterSpacing: '-0.02em' }}>React</span>
                  <span style={{ width: '20px', height: '1px', backgroundColor: 'var(--accent)', opacity: 0.4 }} />
                  <span className="font-display" style={{ fontSize: '13px', fontWeight: 700, color: 'var(--accent)', letterSpacing: '-0.02em', opacity: 0.85 }}>TS</span>
                </div>
              </div>

              {/* Orbiting nodes */}
              {[
                { name: 'Angular', angle: 0, orbit: 160 },
                { name: 'Vue', angle: 60, orbit: 155 },
                { name: 'GraphQL', angle: 120, orbit: 160 },
                { name: 'Node.js', angle: 180, orbit: 155 },
                { name: 'Nuxt', angle: 240, orbit: 160 },
                { name: 'Storybook', angle: 300, orbit: 155 },
              ].map((node) => {
                const rad = (node.angle * Math.PI) / 180
                const cx = 50 + (node.orbit / 3.6) * Math.cos(rad)
                const cy = 50 + (node.orbit / 3.6) * Math.sin(rad)
                return (
                  <div
                    key={node.name}
                    style={{
                      position: 'absolute',
                      left: `${cx}%`,
                      top: `${cy}%`,
                      transform: 'translate(-50%, -50%)',
                      padding: '8px 12px',
                      borderRadius: '6px',
                      border: '1px solid var(--border)',
                      backgroundColor: 'var(--card)',
                      fontSize: '12px',
                      fontWeight: 600,
                      color: 'var(--fg-muted)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {node.name}
                  </div>
                )
              })}

              {/* Outer ring */}
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: '320px',
                  height: '320px',
                  borderRadius: '50%',
                  border: '1px dashed var(--border)',
                  pointerEvents: 'none',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: '200px',
                  height: '200px',
                  borderRadius: '50%',
                  border: '1px solid var(--border-subtle)',
                  pointerEvents: 'none',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
