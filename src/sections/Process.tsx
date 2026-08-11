import { useState, useEffect, useRef } from 'react'
import { processSteps } from '../data'
import { useInView } from '../hooks/useInView'

export default function Process() {
  const { ref, inView } = useInView()
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (!inView) return
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % processSteps.length)
    }, 2400)
    return () => clearInterval(interval)
  }, [inView])

  return (
    <section style={{ padding: '120px 0', borderBottom: '1px solid var(--border)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <div ref={ref} className={`reveal ${inView ? 'visible' : ''}`}>
          <div className="font-mono" style={{ fontSize: '11px', fontWeight: 500, color: 'var(--accent)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '16px' }}>
            Process
          </div>
          <h2 className="font-display" style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 800, letterSpacing: '-0.04em', color: 'var(--fg)', lineHeight: 1.1, marginBottom: '56px' }}>
            How I Approach a Project
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0' }} className="grid-4col-process">
            {processSteps.map((step, i) => (
              <div
                key={step.num}
                onClick={() => setActive(i)}
                style={{
                  padding: '32px 24px',
                  borderTop: `2px solid ${active === i ? 'var(--accent)' : 'var(--border)'}`,
                  borderRight: i < processSteps.length - 1 ? '1px solid var(--border)' : 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  backgroundColor: active === i ? 'var(--accent-subtle)' : 'transparent',
                }}
              >
                <div
                  className="font-mono"
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    color: active === i ? 'var(--accent)' : 'var(--fg-subtle)',
                    letterSpacing: '0.08em',
                    marginBottom: '16px',
                    transition: 'color 0.2s',
                  }}
                >
                  {step.num}
                </div>
                <h3
                  className="font-display"
                  style={{
                    fontSize: '20px',
                    fontWeight: 800,
                    letterSpacing: '-0.03em',
                    color: active === i ? 'var(--fg)' : 'var(--fg-muted)',
                    marginBottom: '12px',
                    transition: 'color 0.2s',
                    lineHeight: 1.1,
                  }}
                >
                  {step.title}
                </h3>
                <p
                  style={{
                    fontSize: '14px',
                    lineHeight: 1.65,
                    color: active === i ? 'var(--fg-muted)' : 'var(--fg-subtle)',
                    transition: 'color 0.2s',
                  }}
                >
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
