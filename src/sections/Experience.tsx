import { useState } from 'react'
import { experienceData } from '../data'
import { useInView } from '../hooks/useInView'

export default function Experience() {
  const { ref, inView } = useInView()
  const [expanded, setExpanded] = useState<number | null>(0)

  return (
    <section id="experience" style={{ padding: '120px 0', borderBottom: '1px solid var(--border)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <div ref={ref} className={`reveal ${inView ? 'visible' : ''}`}>
          <div className="font-mono" style={{ fontSize: '11px', fontWeight: 500, color: 'var(--accent)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '16px' }}>
            Experience
          </div>
          <h2 className="font-display" style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 800, letterSpacing: '-0.04em', color: 'var(--fg)', lineHeight: 1.1, marginBottom: '56px' }}>
            Career History
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {experienceData.map((exp, i) => (
              <div
                key={`${exp.company}-${exp.period}`}
                style={{
                  borderTop: '1px solid var(--border)',
                  ...(i === experienceData.length - 1 ? { borderBottom: '1px solid var(--border)' } : {}),
                }}
              >
                {/* Header row */}
                <button
                  onClick={() => setExpanded(expanded === i ? null : i)}
                  style={{
                    width: '100%',
                    display: 'grid',
                    gridTemplateColumns: '1fr auto',
                    gap: '24px',
                    padding: '28px 0',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    textAlign: 'left',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap', marginBottom: '6px' }}>
                      <h3 className="font-display" style={{ fontSize: '22px', fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--fg)', lineHeight: 1 }}>
                        {exp.company}
                      </h3>
                      <span
                        className="font-mono"
                        style={{ fontSize: '11px', fontWeight: 500, color: 'var(--fg-subtle)', letterSpacing: '0.02em' }}
                      >
                        {exp.period}
                      </span>
                    </div>
                    <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--fg-muted)' }}>{exp.role}</div>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '10px' }}>
                      {exp.stack.map((s) => (
                        <span key={s} className="font-mono" style={{ fontSize: '10px', padding: '3px 8px', borderRadius: '4px', border: '1px solid var(--border)', color: 'var(--fg-subtle)' }}>
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '8px',
                      border: '1px solid var(--border)',
                      backgroundColor: 'var(--card)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--fg-muted)',
                      fontSize: '14px',
                      transform: expanded === i ? 'rotate(45deg)' : 'none',
                      transition: 'transform 0.2s',
                      flexShrink: 0,
                    }}
                  >
                    +
                  </div>
                </button>

                {/* Expanded responsibilities */}
                <div
                  style={{
                    overflow: 'hidden',
                    maxHeight: expanded === i ? '400px' : '0',
                    transition: 'max-height 0.4s ease',
                  }}
                >
                  <div style={{ paddingBottom: '28px', paddingLeft: '0' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '640px' }}>
                      {exp.responsibilities.map((r) => (
                        <div key={r} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                          <span style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: 'var(--accent)', marginTop: '9px', flexShrink: 0 }} />
                          <span style={{ fontSize: '15px', lineHeight: 1.7, color: 'var(--fg-muted)' }}>{r}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
