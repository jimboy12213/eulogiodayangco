export default function CredentialBar() {
  const items = [
    '9+ YEARS EXPERIENCE',
    'REACT',
    'TYPESCRIPT',
    'ANGULAR',
    'VUE',
    'UI/UX',
    'GRAPHQL',
    'STORYBOOK',
    'NODE.JS',
    'NUXT',
    'FIGMA',
    'HUBSPOT CMS',
    'KENTICO',
    'PYTHON',
  ]

  const repeated = [...items, ...items]

  return (
    <div
      style={{
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
        overflow: 'hidden',
        padding: '14px 0',
        backgroundColor: 'var(--card)',
      }}
    >
      <div
        style={{
          display: 'flex',
          animation: 'marquee 30s linear infinite',
          width: 'max-content',
        }}
      >
        {repeated.map((item, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
            <span
              className="font-mono"
              style={{
                fontSize: '11px',
                fontWeight: 500,
                letterSpacing: '0.1em',
                color: 'var(--fg-muted)',
                whiteSpace: 'nowrap',
                padding: '0 24px',
              }}
            >
              {item}
            </span>
            <span style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: 'var(--fg-subtle)', flexShrink: 0 }} />
          </div>
        ))}
      </div>
    </div>
  )
}
