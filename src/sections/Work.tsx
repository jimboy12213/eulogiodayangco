import { useState } from 'react'
import { projects } from '../data'
import { useInView } from '../hooks/useInView'
import caracalImg from '../imports/caracal.png'
import ventureImg from '../imports/venture_solutions.png'
import famousDavesImg from '../imports/famous_daves.png'

const imageMap: Record<string, string> = {
  caracal: caracalImg,
  venture: ventureImg,
  famousdaves: famousDavesImg,
}

function BrowserFrame({ imageKey, accent, alt }: { imageKey: string; accent: string; alt: string }) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        borderRadius: '10px',
        overflow: 'hidden',
        border: '1px solid var(--border)',
        boxShadow: '0 20px 60px rgba(0,0,0,0.12)',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'var(--card)',
      }}
    >
      {/* Browser chrome */}
      <div
        style={{
          height: '32px',
          backgroundColor: 'var(--bg)',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          paddingLeft: '12px',
          gap: '6px',
          flexShrink: 0,
        }}
      >
        <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#FF5F57', display: 'block' }} />
        <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#FEBC2E', display: 'block' }} />
        <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#28C840', display: 'block' }} />
        <div
          style={{
            marginLeft: '10px',
            flex: 1,
            height: '18px',
            borderRadius: '4px',
            backgroundColor: 'var(--border-subtle)',
            maxWidth: '200px',
            display: 'flex',
            alignItems: 'center',
            paddingLeft: '8px',
          }}
        >
          <span
            className="font-mono"
            style={{ fontSize: '9px', color: 'var(--fg-subtle)', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}
          >
            {imageKey === 'caracal' && 'caracalcorp.com'}
            {imageKey === 'venture' && 'venturesolutions.com'}
            {imageKey === 'famousdaves' && 'famousdaves.com'}
          </span>
        </div>
      </div>
      {/* Screenshot */}
      <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
        <img
          src={imageMap[imageKey]}
          alt={alt}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'top',
            display: 'block',
          }}
        />
      </div>
    </div>
  )
}

interface ProjectCardProps {
  project: (typeof projects)[0]
  index: number
  reversed: boolean
  fullWidth: boolean
}

function ProjectCard({ project, index, reversed, fullWidth }: ProjectCardProps) {
  const { ref, inView } = useInView(0.1)
  const [hovered, setHovered] = useState(false)

  const metaBlock = (
    <div>
      <div
        className="font-mono"
        style={{ fontSize: '11px', color: project.accent, letterSpacing: '0.08em', marginBottom: '20px', fontWeight: 500 }}
      >
        {project.id} — {project.year}
      </div>
      <h3
        className="font-display"
        style={{
          fontSize: 'clamp(24px, 3vw, 36px)',
          fontWeight: 800,
          letterSpacing: '-0.03em',
          color: 'var(--fg)',
          marginBottom: '10px',
          lineHeight: 1.1,
        }}
      >
        {project.name}
      </h3>
      <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--fg-muted)', marginBottom: '18px' }}>{project.role}</div>
      <p style={{ fontSize: '15px', lineHeight: 1.7, color: 'var(--fg-muted)', marginBottom: '24px' }}>{project.description}</p>
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '28px' }}>
        {project.stack.map((s) => (
          <span
            key={s}
            className="font-mono"
            style={{
              fontSize: '10px',
              padding: '4px 10px',
              borderRadius: '4px',
              border: '1px solid var(--border)',
              color: 'var(--fg-muted)',
            }}
          >
            {s}
          </span>
        ))}
      </div>
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          fontSize: '13px',
          fontWeight: 600,
          color: project.accent,
          textDecoration: 'none',
          borderBottomWidth: '1px',
          borderBottomStyle: 'solid',
          borderBottomColor: `${project.accent}40`,
          paddingBottom: '2px',
          transition: 'border-bottom-color 0.2s',
        }}
        onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.borderBottomColor = project.accent)}
        onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.borderBottomColor = `${project.accent}40`)}
      >
        Visit site
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4.5M9.5 2.5V7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </a>
    </div>
  )

  if (fullWidth) {
    return (
      <div
        ref={ref}
        className={`reveal ${inView ? 'visible' : ''}`}
        style={{
          position: 'relative',
          borderRadius: '16px',
          overflow: 'hidden',
          border: '1px solid var(--border)',
          cursor: 'default',
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Full-width screenshot */}
        <div style={{ height: '400px', position: 'relative', overflow: 'hidden' }}>
          {/* Browser chrome bar */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '32px',
              zIndex: 2,
              backgroundColor: 'rgba(15,15,14,0.92)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              paddingLeft: '14px',
              gap: '6px',
              borderBottom: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#FF5F57', display: 'block' }} />
            <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#FEBC2E', display: 'block' }} />
            <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#28C840', display: 'block' }} />
            <div style={{ marginLeft: '10px', height: '18px', borderRadius: '4px', backgroundColor: 'rgba(255,255,255,0.1)', padding: '0 10px', display: 'flex', alignItems: 'center' }}>
              <span className="font-mono" style={{ fontSize: '9px', color: 'rgba(255,255,255,0.5)' }}>
                {project.imageKey === 'famousdaves' ? 'famousdaves.com' : project.imageKey === 'venture' ? 'venturesolutions.com' : 'caracalcorp.com'}
              </span>
            </div>
          </div>
          <img
            src={imageMap[project.imageKey]}
            alt={`${project.name} website`}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'top',
              display: 'block',
              transform: hovered ? 'scale(1.02)' : 'scale(1)',
              transition: 'transform 0.5s ease',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)',
            }}
          />
        </div>

        {/* Content overlay */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            padding: '32px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <div>
            <div className="font-mono" style={{ fontSize: '11px', color: project.accent, letterSpacing: '0.08em', marginBottom: '8px', fontWeight: 500 }}>
              {project.id} — {project.role}
            </div>
            <h3 className="font-display" style={{ fontSize: '28px', fontWeight: 800, letterSpacing: '-0.03em', color: '#fff', marginBottom: '6px' }}>
              {project.name}
            </h3>
            <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.65)', maxWidth: '480px' }}>{project.description}</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '12px' }}>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
              {project.stack.map((s) => (
                <span
                  key={s}
                  className="font-mono"
                  style={{
                    fontSize: '10px',
                    padding: '3px 8px',
                    borderRadius: '4px',
                    border: '1px solid rgba(255,255,255,0.2)',
                    color: 'rgba(255,255,255,0.7)',
                    backgroundColor: 'rgba(255,255,255,0.06)',
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 16px',
                borderRadius: '6px',
                backgroundColor: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: '#fff',
                fontSize: '12px',
                fontWeight: 600,
                textDecoration: 'none',
                backdropFilter: 'blur(8px)',
                transition: 'background-color 0.2s',
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'rgba(255,255,255,0.18)')}
              onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'rgba(255,255,255,0.1)')}
            >
              Visit site
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4.5M9.5 2.5V7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      ref={ref}
      className={`reveal ${inView ? 'visible' : ''} project-card-inner`}
      style={{
        display: 'grid',
        gridTemplateColumns: reversed ? '1fr 1.3fr' : '1.3fr 1fr',
        borderRadius: '16px',
        overflow: 'hidden',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: hovered ? project.accent : 'var(--border)',
        minHeight: '420px',
        transition: 'border-color 0.3s',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Content panel */}
      {!reversed && (
        <div
          style={{
            padding: '48px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            backgroundColor: 'var(--card)',
            borderRight: '1px solid var(--border)',
          }}
        >
          {metaBlock}
        </div>
      )}

      {/* Screenshot panel */}
      <div
        style={{
          overflow: 'hidden',
          padding: '20px',
          backgroundColor: 'var(--bg)',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            transform: hovered ? 'scale(1.02) translateY(-4px)' : 'scale(1)',
            transition: 'transform 0.4s ease',
          }}
        >
          <BrowserFrame
            imageKey={project.imageKey}
            accent={project.accent}
            alt={`${project.name} website screenshot`}
          />
        </div>
      </div>

      {/* Content panel (reversed) */}
      {reversed && (
        <div
          style={{
            padding: '48px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            backgroundColor: 'var(--card)',
            borderLeft: '1px solid var(--border)',
          }}
        >
          {metaBlock}
        </div>
      )}
    </div>
  )
}

export default function Work() {
  const { ref, inView } = useInView()

  return (
    <section id="work" style={{ padding: '120px 0', borderBottom: '1px solid var(--border)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        {/* Header */}
        <div ref={ref} className={`reveal ${inView ? 'visible' : ''}`} style={{ marginBottom: '64px' }}>
          <div
            className="font-mono"
            style={{ fontSize: '11px', fontWeight: 500, color: 'var(--accent)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '16px' }}
          >
            Selected Work
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px' }}>
            <h2
              className="font-display"
              style={{ fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 800, letterSpacing: '-0.04em', color: 'var(--fg)', lineHeight: 1.05 }}
            >
              Selected Work
            </h2>
            <p style={{ fontSize: '15px', color: 'var(--fg-muted)', maxWidth: '360px', lineHeight: 1.6 }}>
              A selection of products, platforms, and digital experiences I've worked on.
            </p>
          </div>
        </div>

        {/* Projects — alternating: standard / reversed / full-width */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              reversed={i === 1}
              fullWidth={i === 2}
            />
          ))}
        </div>

        {/* NDA note */}
        <div
          style={{
            marginTop: '48px',
            padding: '24px 32px',
            borderRadius: '12px',
            border: '1px solid var(--border)',
            backgroundColor: 'var(--card)',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '16px',
          }}
        >
          <div style={{ width: '4px', alignSelf: 'stretch', borderRadius: '2px', backgroundColor: 'var(--fg-subtle)', flexShrink: 0 }} />
          <div>
            <div
              className="font-mono"
              style={{ fontSize: '11px', fontWeight: 600, color: 'var(--fg-subtle)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '6px' }}
            >
              Confidentiality
            </div>
            <p style={{ fontSize: '15px', lineHeight: 1.7, color: 'var(--fg-muted)' }}>
              Some of my professional work is protected by confidentiality agreements. I'm happy to discuss additional projects and technical contributions privately.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
