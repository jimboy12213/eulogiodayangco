import { stats } from '../data'
import { useInView } from '../hooks/useInView'

export default function Stats() {
  const { ref, inView } = useInView()

  return (
    <section style={{ padding: '100px 0', borderBottom: '1px solid var(--border)', backgroundColor: 'var(--card)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <div ref={ref} className={`reveal ${inView ? 'visible' : ''}`}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '0',
            }}
            className="grid-4col"
          >
            {stats.map((stat, i) => (
              <div
                key={stat.value}
                style={{
                  padding: '40px 32px',
                  borderRight: i < 3 ? '1px solid var(--border)' : 'none',
                  position: 'relative',
                }}
              >
                <div
                  className="font-display"
                  style={{
                    fontSize: stat.value.length > 4 ? '32px' : '56px',
                    fontWeight: 900,
                    letterSpacing: '-0.05em',
                    color: 'var(--fg)',
                    lineHeight: 1,
                    marginBottom: '8px',
                  }}
                >
                  {stat.value}
                </div>
                <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--fg-muted)', lineHeight: 1.4 }}>
                  {stat.label}
                </div>
                {stat.sub && (
                  <div className="font-mono" style={{ fontSize: '11px', color: 'var(--accent)', marginTop: '6px', letterSpacing: '0.02em' }}>
                    {stat.sub}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
