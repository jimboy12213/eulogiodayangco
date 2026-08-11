import { useEffect, useState } from 'react'
import profilePhoto from '../imports/Untitled_-_August_11__2026_at_15.40.28.png'

// angle: degrees from top, clockwise (0=top, 90=right, 180=bottom, 270=left)
const techBadges = [
  {
    name: 'TypeScript',
    angle: 0,
    delay: '0s',
    icon: (
      <svg width="20" height="20" viewBox="0 0 512 512" fill="none" aria-hidden="true">
        <rect width="512" height="512" rx="50" fill="#3178C6"/>
        <path d="M317 407v52c8 4 18 7 29 9s22 3 35 3c12 0 23-1 34-4s20-7 28-13 14-14 19-23 7-21 7-34c0-10-1-18-4-26s-7-14-12-20-12-11-19-16-16-9-26-13c-7-3-13-5-18-8s-9-5-12-7-5-5-7-8-2-6-2-10c0-3 1-6 2-9s4-5 6-7 6-3 10-4 8-2 13-2c3 0 7 0 11 1s8 2 12 3 8 3 12 5 7 4 10 7v-48c-8-3-16-5-25-6s-19-2-30-2c-12 0-23 1-34 4s-20 7-28 13-14 14-18 23-7 20-7 33c0 17 5 31 14 42s23 21 42 28c7 3 14 5 19 8s10 5 13 8 6 6 8 9 3 7 3 12c0 4-1 7-2 10s-4 6-7 8-7 4-11 5-10 2-16 2c-11 0-22-2-32-6s-20-10-29-18z" fill="white"/>
        <path d="M179 280h48v-41H76v41h48v127h55V280z" fill="white"/>
      </svg>
    ),
  },
  {
    name: 'HTML',
    angle: 36,
    delay: '0.3s',
    icon: (
      <svg width="20" height="20" viewBox="0 0 512 512" fill="none" aria-hidden="true">
        <path d="M72 0l39.6 445.7L255.8 490l144.4-44.4L440 0H72z" fill="#E44D26"/>
        <path d="M256 45.4v404.2l116.8-35.7L404.2 45.4H256z" fill="#F16529"/>
        <path d="M168.4 193.4l6.7 74.4h80.9V193.4H168.4zM155.9 67.8H256v72.7h-72.7l4.7 52.2H256v72.4h-136zM256 354.8l-.3.1-49.5-13.4-3.2-35.6h-72.5l6.2 69.4 119 33.1.3-.1V354.8z" fill="white"/>
        <path d="M256 193.4v74.4h75.3l-7.1 79.6-68.2 18.4v75.3l119.1-33v-.5L394.4 67.8H256v72.7h110.5l-7.4 52.9H256z" fill="#EBEBEB"/>
      </svg>
    ),
  },
  {
    name: 'React',
    angle: 72,
    delay: '0.6s',
    icon: (
      <svg width="20" height="20" viewBox="0 0 512 512" fill="none" aria-hidden="true">
        <circle cx="256" cy="256" r="512" fill="#20232A"/>
        <circle cx="256" cy="256" r="46" fill="#61DAFB"/>
        <ellipse cx="256" cy="256" rx="210" ry="84" stroke="#61DAFB" strokeWidth="18" fill="none"/>
        <ellipse cx="256" cy="256" rx="210" ry="84" stroke="#61DAFB" strokeWidth="18" fill="none" transform="rotate(60 256 256)"/>
        <ellipse cx="256" cy="256" rx="210" ry="84" stroke="#61DAFB" strokeWidth="18" fill="none" transform="rotate(120 256 256)"/>
      </svg>
    ),
  },
  {
    name: 'JavaScript',
    angle: 108,
    delay: '0.9s',
    icon: (
      <svg width="20" height="20" viewBox="0 0 512 512" fill="none" aria-hidden="true">
        <rect width="512" height="512" fill="#F7DF1E"/>
        <path d="M324 370c10 17 22 29 45 29 19 0 31-9 31-22 0-15-12-21-34-30l-12-5c-33-14-55-32-55-70 0-35 26-61 68-61 29 0 50 10 65 37l-35 23c-8-14-16-19-29-19-14 0-22 9-22 19 0 14 9 19 29 28l12 5c39 17 61 34 61 73 0 42-33 65-77 65-43 0-71-21-85-48l37-24zm-170 4c7 13 14 23 29 23 15 0 23-6 23-27v-148h46v149c0 45-26 65-65 65-35 0-55-18-65-40l32-22z" fill="black"/>
      </svg>
    ),
  },
  {
    name: 'HubSpot',
    angle: 144,
    delay: '1.2s',
    icon: (
      <svg width="20" height="20" viewBox="0 0 512 512" fill="none" aria-hidden="true">
        <circle cx="256" cy="256" r="256" fill="#FF7A59"/>
        <circle cx="310" cy="168" r="44" fill="white"/>
        <path d="M310 212v88M268 256h84" stroke="white" strokeWidth="24" strokeLinecap="round"/>
        <circle cx="174" cy="310" r="52" fill="white"/>
        <circle cx="174" cy="310" r="28" fill="#FF7A59"/>
        <path d="M310 256L222 310" stroke="white" strokeWidth="20" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: 'Vue.js',
    angle: 180,
    delay: '1.5s',
    icon: (
      <svg width="20" height="20" viewBox="0 0 261.76 226.69" fill="none" aria-hidden="true">
        <path d="M161.096 0L130.88 51.468 100.664 0H0l130.88 226.69L261.76 0z" fill="#41B883"/>
        <path d="M161.096 0L130.88 51.468 100.664 0H52.512l78.368 135.677L209.248 0z" fill="#34495E"/>
      </svg>
    ),
  },
  {
    name: 'Storybook',
    angle: 216,
    delay: '1.8s',
    icon: (
      <svg width="20" height="20" viewBox="0 0 256 319" fill="none" aria-hidden="true">
        <path d="M188.851 0L183.649 64.607C183.122 70.919 190.518 74.745 195.338 70.561L220.973 48.525L245.449 70.561C250.269 74.745 257.665 70.919 257.138 64.607L252.149 0H188.851Z" fill="#FF4785"/>
        <path d="M0 283.86L7.93 302.92C12.12 312.34 22.52 317.28 32.53 314.03L256 240.83V29.87C256 19.24 247.46 10.7 236.83 10.7H17.17C6.54 10.7 0 17.24 0 27.87V283.86Z" fill="#FF4785"/>
        <path d="M54 29.87V240.83L17.17 252.08V27.87C17.17 17.24 23.71 10.7 34.34 10.7H54V29.87Z" fill="#FF4785"/>
        <path d="M107.5 102.5C107.5 108.851 122.5 108.851 122.5 120.5C122.5 131.5 107 132 95 130L93.5 143.5C108 146 138.5 145 138.5 120.5C138.5 97 123.5 98 123.5 88C123.5 81.649 133 80 145 82L146.5 69C132 66.5 107.5 70 107.5 102.5Z" fill="white"/>
      </svg>
    ),
  },
  {
    name: 'CSS',
    angle: 252,
    delay: '2.1s',
    icon: (
      <svg width="20" height="20" viewBox="0 0 512 512" fill="none" aria-hidden="true">
        <path d="M72 0l39.6 445.7L256 490l144.4-44.4L440 0H72z" fill="#264DE4"/>
        <path d="M256 45.4v404.2l116.8-35.7 31.4-323.1H256z" fill="#2965F1"/>
        <path d="M168.5 193.4l6.7 74.4H256v-74.4H168.5zM155.9 67.8H256v72.7h-72.7l4.7 52.2H256v72.4H150.2zM256 354.8l-.3.1-49.5-13.4-3.2-35.6h-72.5l6.2 69.4 119 33.1.3-.1V354.8z" fill="white"/>
        <path d="M256 193.4v74.4h74.3l-7 79.6-67.3 18.4v75.3l119.1-33v-.5 0L394.4 67.8H256v72.7h110.5l-7.4 52.9H256z" fill="#EBEBEB"/>
      </svg>
    ),
  },
  {
    name: 'Figma',
    angle: 288,
    delay: '2.4s',
    icon: (
      <svg width="20" height="20" viewBox="0 0 38 57" fill="none" aria-hidden="true">
        <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" fill="#1ABCFE"/>
        <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" fill="#0ACF83"/>
        <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#FF7262"/>
        <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#F24E1E"/>
        <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#A259FF"/>
      </svg>
    ),
  },
  {
    name: 'Angular',
    angle: 324,
    delay: '2.7s',
    icon: (
      <svg width="20" height="20" viewBox="0 0 250 250" fill="none" aria-hidden="true">
        <path d="M125 30L31.9 63.2l14.2 123.1L125 230l78.9-43.7 14.2-123.1L125 30z" fill="#DD0031"/>
        <path d="M125 30v22.2-.1V230l78.9-43.7 14.2-123.1L125 30z" fill="#C3002F"/>
        <path d="M125 52.1L66.8 182.6h21.7l11.7-29.2h49.4l11.7 29.2H183L125 52.1zm17 83.3h-34l17-40.9 17 40.9z" fill="white"/>
      </svg>
    ),
  },
]

// Compute (left%, top%) from angle and orbit radius percentage
function orbitPos(angleDeg: number, r = 44) {
  const rad = (angleDeg * Math.PI) / 180
  return {
    left: `${50 + r * Math.sin(rad)}%`,
    top: `${50 - r * Math.cos(rad)}%`,
  }
}

export default function Hero() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(t)
  }, [])

  const techTags = ['React', 'TypeScript', 'Angular', 'Vue', 'GraphQL']

  return (
    <section
      id="hero"
      style={{
        minHeight: 'calc(100vh - 64px)',
        display: 'flex',
        alignItems: 'center',
        paddingTop: '64px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          opacity: 0.3,
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 80% 50% at 30% 0%, transparent 50%, var(--bg) 100%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 24px',
          width: '100%',
          position: 'relative',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '0',
          alignItems: 'center',
        }}
        className="grid-2col"
      >
        {/* Left — text content */}
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'none' : 'translateY(24px)',
            transition: 'all 0.8s ease',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            paddingTop: '48px',
            paddingBottom: '48px',
            paddingRight: '48px',
          }}
        >
          {/* Availability pill */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 14px',
              borderRadius: '20px',
              borderWidth: '1px',
              borderStyle: 'solid',
              borderColor: 'var(--border)',
              backgroundColor: 'var(--card)',
              marginBottom: '32px',
              cursor: 'default',
              alignSelf: 'flex-start',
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
            <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--fg-muted)' }}>
              Available for new opportunities
            </span>
          </div>

          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(36px, 5vw, 66px)',
              fontWeight: 800,
              lineHeight: 1.03,
              letterSpacing: '-0.04em',
              color: 'var(--fg)',
              marginBottom: '24px',
            }}
          >
            I build interfaces people actually want to use.
          </h1>

          <div
            className="font-mono"
            style={{
              fontSize: '13px',
              fontWeight: 500,
              color: 'var(--accent)',
              letterSpacing: '0.02em',
              marginBottom: '20px',
              textTransform: 'uppercase',
            }}
          >
            Senior Frontend Developer · UI/UX Developer
          </div>

          <p
            style={{
              fontSize: '16px',
              lineHeight: 1.7,
              color: 'var(--fg-muted)',
              marginBottom: '36px',
              maxWidth: '460px',
            }}
          >
            9+ years building modern web applications and digital experiences with React, TypeScript,
            Angular, Vue, and modern frontend technologies.
          </p>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '36px' }}>
            <a
              href="#work"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '13px 26px',
                borderRadius: '8px',
                backgroundColor: 'var(--fg)',
                color: 'var(--bg)',
                fontSize: '14px',
                fontWeight: 600,
                letterSpacing: '-0.01em',
                textDecoration: 'none',
                transition: 'opacity 0.2s',
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.opacity = '0.85')}
              onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.opacity = '1')}
            >
              View Selected Work
            </a>
            <a
              href="#contact"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '13px 26px',
                borderRadius: '8px',
                borderWidth: '1px',
                borderStyle: 'solid',
                borderColor: 'var(--border)',
                backgroundColor: 'transparent',
                color: 'var(--fg)',
                fontSize: '14px',
                fontWeight: 600,
                letterSpacing: '-0.01em',
                textDecoration: 'none',
                transition: 'background-color 0.2s',
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'var(--card)')}
              onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'transparent')}
            >
              Let's Talk
            </a>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {techTags.map((tag) => (
              <span
                key={tag}
                className="font-mono"
                style={{
                  fontSize: '12px',
                  fontWeight: 500,
                  color: 'var(--fg-muted)',
                  padding: '4px 10px',
                  borderRadius: '4px',
                  borderWidth: '1px',
                  borderStyle: 'solid',
                  borderColor: 'var(--border)',
                  letterSpacing: '0.01em',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Right — orbital photo */}
        <div
          className="hero-visual"
          style={{
            opacity: visible ? 1 : 0,
            transition: 'opacity 0.9s ease 0.15s',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            paddingTop: '48px',
            paddingBottom: '48px',
          }}
        >
          {/* Orbital container — square, badges positioned around the circle */}
          <div
            style={{
              position: 'relative',
              width: 'min(480px, 90%)',
              aspectRatio: '1',
              flexShrink: 0,
              overflow: 'visible',
            }}
          >
            {/* Outer dashed orbit ring */}
            <div
              style={{
                position: 'absolute',
                inset: '0',
                borderRadius: '50%',
                borderWidth: '1px',
                borderStyle: 'dashed',
                borderColor: 'var(--border)',
                opacity: 0.6,
              }}
            />

            {/* Inner accent circle (slightly smaller than photo) */}
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '58%',
                aspectRatio: '1',
                borderRadius: '50%',
                backgroundColor: 'var(--accent-subtle)',
                borderWidth: '1px',
                borderStyle: 'solid',
                borderColor: 'var(--border)',
              }}
            />

            {/* Photo — centered circle */}
            <img
              src={profilePhoto}
              alt="Eulogio B. Dayangco Jr. — Senior Frontend Developer"
              className="photo-blend"
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '56%',
                aspectRatio: '1',
                borderRadius: '50%',
                objectFit: 'cover',
                objectPosition: 'top center',
                display: 'block',
                zIndex: 1,
              }}
            />

            {/* Orbital badges — outer div anchors position, inner div floats */}
            {techBadges.map((badge) => {
              const pos = orbitPos(badge.angle)
              const animName = badge.angle % 72 === 0 ? 'float' : 'float-slow'
              const animDuration = badge.angle % 72 === 0 ? '4s' : '4.5s'
              return (
                <div
                  key={badge.name}
                  style={{
                    position: 'absolute',
                    left: pos.left,
                    top: pos.top,
                    transform: 'translate(-50%, -50%)',
                    zIndex: 2,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '7px 11px',
                      borderRadius: '10px',
                      borderWidth: '1px',
                      borderStyle: 'solid',
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--card)',
                      boxShadow: '0 4px 14px rgba(0,0,0,0.08)',
                      animation: `${animName} ${animDuration} ease-in-out ${badge.delay} infinite`,
                      whiteSpace: 'nowrap',
                      cursor: 'default',
                    }}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
                      {badge.icon}
                    </span>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 600,
                        color: 'var(--fg)',
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {badge.name}
                    </span>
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
