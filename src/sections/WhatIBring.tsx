import { useState } from 'react'
import { useInView } from '../hooks/useInView'

const cards = [
  {
    title: 'Product Thinking',
    short: 'I think about how users move through an interface, not just how the interface is coded.',
    detail: 'I approach frontend work with a product mindset — asking why before how, mapping user flows before writing components, and advocating for decisions that serve both the user and the codebase.',
    icon: '◈',
    color: '#5B5BD6',
  },
  {
    title: 'Frontend Engineering',
    short: 'I build maintainable, reusable, responsive interfaces using modern frontend technologies.',
    detail: 'React, TypeScript, Angular, Vue — across these ecosystems, I write code that scales. Clean component APIs, thoughtful state management, and interfaces that hold up across devices and edge cases.',
    icon: '⬡',
    color: '#0D9488',
  },
  {
    title: 'Design Sensibility',
    short: 'My UI/UX experience helps me translate designs into polished production experiences.',
    detail: 'Having worked across design and engineering, I bridge the gap between what a designer intended and what actually ships. The difference between a good implementation and a great one lives in the details.',
    icon: '◎',
    color: '#D97706',
  },
]

export default function WhatIBring() {
  const { ref, inView } = useInView()
  const [expanded, setExpanded] = useState<number | null>(null)
  const [hovered, setHovered] = useState<number | null>(null)

  return (
    <section id="skills" style={{ padding: '120px 0', borderBottom: '1px solid var(--border)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <div ref={ref} className={`reveal ${inView ? 'visible' : ''}`}>
          <div className="font-mono" style={{ fontSize: '11px', fontWeight: 500, color: 'var(--accent)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '16px' }}>
            What I Bring
          </div>
          <h2 className="font-display" style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 800, letterSpacing: '-0.04em', color: 'var(--fg)', lineHeight: 1.1, marginBottom: '56px' }}>
            More than just frontend.
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }} className="grid-3col">
            {cards.map((card, i) => {
              const isExpanded = expanded === i
              const isHovered = hovered === i && !isExpanded
              const borderColor = isExpanded
                ? card.color + '60'
                : isHovered
                ? card.color + '40'
                : 'var(--border)'
              const backgroundColor = isExpanded
                ? `${card.color}08`
                : isHovered
                ? `${card.color}05`
                : 'var(--card)'

              return (
                <div
                  key={card.title}
                  onClick={() => setExpanded(isExpanded ? null : i)}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  style={{
                    padding: '36px',
                    borderRadius: '14px',
                    borderWidth: '1px',
                    borderStyle: 'solid',
                    borderColor,
                    backgroundColor,
                    cursor: 'pointer',
                    transition: 'border-color 0.3s ease, background-color 0.3s ease',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {/* Accent line */}
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', backgroundColor: card.color, transform: isExpanded ? 'scaleX(1)' : 'scaleX(0)', transition: 'transform 0.3s ease', transformOrigin: 'left' }} />

                  <div style={{ fontSize: '28px', marginBottom: '20px', color: card.color }}>{card.icon}</div>

                  <h3 className="font-display" style={{ fontSize: '22px', fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--fg)', marginBottom: '12px', lineHeight: 1.1 }}>
                    {card.title}
                  </h3>
                  <p style={{ fontSize: '15px', lineHeight: 1.7, color: 'var(--fg-muted)' }}>
                    {isExpanded ? card.detail : card.short}
                  </p>

                  <div style={{ marginTop: '24px', display: 'flex', alignItems: 'center', gap: '6px', color: card.color, fontSize: '12px', fontWeight: 600 }}>
                    <span>{isExpanded ? 'Close' : 'Read more'}</span>
                    <span style={{ transform: isExpanded ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s', display: 'inline-block', fontSize: '10px' }}>↓</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
