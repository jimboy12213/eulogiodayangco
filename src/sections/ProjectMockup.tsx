interface MockupProps {
  type: string
  accent: string
}

function SaasMockup({ accent }: { accent: string }) {
  return (
    <div style={{ width: '100%', height: '100%', backgroundColor: '#0A0A0A', borderRadius: '8px', overflow: 'hidden', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {/* Top nav */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
          <div style={{ width: '20px', height: '20px', borderRadius: '5px', backgroundColor: accent }} />
          <span style={{ fontSize: '11px', fontWeight: 700, color: '#fff', letterSpacing: '-0.02em', fontFamily: 'sans-serif' }}>Caracal</span>
        </div>
        <div style={{ display: 'flex', gap: '16px' }}>
          {['Docs', 'Pricing', 'Blog'].map((n) => (
            <span key={n} style={{ fontSize: '10px', color: '#888', fontFamily: 'sans-serif' }}>{n}</span>
          ))}
        </div>
        <div style={{ padding: '4px 10px', borderRadius: '5px', backgroundColor: accent, fontSize: '10px', fontWeight: 600, color: '#fff', fontFamily: 'sans-serif' }}>Get started</div>
      </div>
      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
        {[{ label: 'Users', val: '12.4k' }, { label: 'Revenue', val: '$84k' }, { label: 'Churn', val: '2.1%' }, { label: 'NPS', val: '72' }].map((s) => (
          <div key={s.label} style={{ borderRadius: '8px', border: '1px solid #222', backgroundColor: '#111', padding: '10px' }}>
            <div style={{ fontSize: '14px', fontWeight: 700, color: '#fff', letterSpacing: '-0.02em', fontFamily: 'sans-serif' }}>{s.val}</div>
            <div style={{ fontSize: '9px', color: '#666', fontFamily: 'sans-serif' }}>{s.label}</div>
          </div>
        ))}
      </div>
      {/* Chart placeholder */}
      <div style={{ flex: 1, borderRadius: '8px', border: '1px solid #222', backgroundColor: '#111', padding: '12px' }}>
        <div style={{ fontSize: '10px', color: '#666', marginBottom: '10px', fontFamily: 'sans-serif' }}>Monthly Revenue</div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '4px', height: '60px' }}>
          {[40, 55, 38, 70, 62, 85, 72, 90, 78, 95, 88, 100].map((h, i) => (
            <div key={i} style={{ flex: 1, borderRadius: '3px 3px 0 0', backgroundColor: i === 11 ? accent : '#2a2a2a', height: `${h}%` }} />
          ))}
        </div>
      </div>
      {/* Table */}
      <div style={{ borderRadius: '8px', border: '1px solid #222', backgroundColor: '#111', overflow: 'hidden' }}>
        {[{ name: 'Active Users', value: '12,443', change: '+8.2%' }, { name: 'Page Views', value: '89,210', change: '+3.1%' }].map((row, i) => (
          <div key={row.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', borderTop: i ? '1px solid #1a1a1a' : 'none' }}>
            <span style={{ fontSize: '10px', color: '#888', fontFamily: 'sans-serif' }}>{row.name}</span>
            <span style={{ fontSize: '10px', fontWeight: 600, color: '#fff', fontFamily: 'sans-serif' }}>{row.value}</span>
            <span style={{ fontSize: '9px', color: '#22C55E', fontFamily: 'sans-serif' }}>{row.change}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function MarketingMockup({ accent }: { accent: string }) {
  return (
    <div style={{ width: '100%', height: '100%', backgroundColor: '#F8F8F6', borderRadius: '8px', overflow: 'hidden', padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
      {/* Nav */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: '11px', fontWeight: 700, color: '#0F0F0E', fontFamily: 'sans-serif' }}>Venture Solutions</div>
        <div style={{ display: 'flex', gap: '14px' }}>
          {['Services', 'About', 'Contact'].map((n) => (
            <span key={n} style={{ fontSize: '10px', color: '#666', fontFamily: 'sans-serif' }}>{n}</span>
          ))}
        </div>
        <div style={{ padding: '4px 10px', borderRadius: '5px', backgroundColor: accent, fontSize: '10px', fontWeight: 600, color: '#fff', fontFamily: 'sans-serif' }}>Book a call</div>
      </div>
      {/* Hero */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '10px', textAlign: 'center', padding: '16px' }}>
        <div style={{ display: 'inline-block', padding: '3px 10px', borderRadius: '20px', backgroundColor: `${accent}15`, border: `1px solid ${accent}40`, fontSize: '9px', color: accent, fontWeight: 600, fontFamily: 'sans-serif' }}>
          Growth Platform
        </div>
        <div style={{ fontSize: '18px', fontWeight: 800, color: '#0F0F0E', lineHeight: 1.15, letterSpacing: '-0.03em', fontFamily: 'sans-serif' }}>
          Scale your business<br />with confidence
        </div>
        <div style={{ fontSize: '10px', color: '#666', fontFamily: 'sans-serif', maxWidth: '220px' }}>
          Marketing and sales solutions built for growing companies.
        </div>
        <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
          <div style={{ padding: '6px 14px', borderRadius: '6px', backgroundColor: accent, fontSize: '10px', fontWeight: 600, color: '#fff', fontFamily: 'sans-serif' }}>Get started</div>
          <div style={{ padding: '6px 14px', borderRadius: '6px', border: '1px solid #E0E0E0', fontSize: '10px', fontWeight: 500, color: '#333', fontFamily: 'sans-serif' }}>Learn more</div>
        </div>
      </div>
      {/* Features row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
        {['CRM Integration', 'Lead Gen', 'Analytics'].map((f) => (
          <div key={f} style={{ padding: '8px', borderRadius: '6px', border: '1px solid #E8E8E3', backgroundColor: '#fff', textAlign: 'center' }}>
            <div style={{ fontSize: '9px', fontWeight: 600, color: '#333', fontFamily: 'sans-serif' }}>{f}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ContentMockup({ accent }: { accent: string }) {
  return (
    <div style={{ width: '100%', height: '100%', backgroundColor: '#1a0a00', borderRadius: '8px', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ backgroundColor: '#2a1000', padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: '13px', fontWeight: 800, color: accent, letterSpacing: '-0.02em', fontFamily: 'serif' }}>Famous Dave's</div>
        <div style={{ display: 'flex', gap: '12px' }}>
          {['Menu', 'Locations', 'Catering'].map((n) => (
            <span key={n} style={{ fontSize: '9px', color: '#c8a070', fontFamily: 'sans-serif' }}>{n}</span>
          ))}
        </div>
        <div style={{ padding: '4px 10px', borderRadius: '4px', backgroundColor: accent, fontSize: '9px', fontWeight: 700, color: '#1a0a00', fontFamily: 'sans-serif' }}>Order Now</div>
      </div>
      {/* Hero banner */}
      <div style={{ backgroundColor: '#2d1200', padding: '16px', textAlign: 'center', borderBottom: `2px solid ${accent}` }}>
        <div style={{ fontSize: '16px', fontWeight: 800, color: '#fff', letterSpacing: '-0.02em', fontFamily: 'serif', lineHeight: 1.2 }}>
          Award-Winning BBQ<br />
          <span style={{ color: accent }}>Since 1994</span>
        </div>
      </div>
      {/* Cards */}
      <div style={{ padding: '12px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', flex: 1 }}>
        {[
          { name: "Georgia Pulled Pork", price: '$14.99' },
          { name: "BBQ Ribs Platter", price: '$22.99' },
          { name: "Brisket Sandwich", price: '$12.99' },
        ].map((item) => (
          <div key={item.name} style={{ borderRadius: '6px', backgroundColor: '#2a1000', overflow: 'hidden', border: `1px solid #3d1800` }}>
            <div style={{ height: '50px', backgroundColor: '#3d1800', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '20px' }}>🍖</span>
            </div>
            <div style={{ padding: '6px' }}>
              <div style={{ fontSize: '8px', fontWeight: 600, color: '#e8c080', fontFamily: 'sans-serif', marginBottom: '2px' }}>{item.name}</div>
              <div style={{ fontSize: '10px', fontWeight: 700, color: accent, fontFamily: 'sans-serif' }}>{item.price}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function EnterpriseMockup({ accent }: { accent: string }) {
  return (
    <div style={{ width: '100%', height: '100%', backgroundColor: '#fff', borderRadius: '8px', overflow: 'hidden', display: 'grid', gridTemplateColumns: '100px 1fr', border: '1px solid #E8E8E3' }}>
      {/* Sidebar */}
      <div style={{ backgroundColor: '#F4F4F2', borderRight: '1px solid #E8E8E3', padding: '12px 8px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <div style={{ width: '24px', height: '24px', borderRadius: '6px', backgroundColor: accent, margin: '0 auto 8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ color: '#fff', fontSize: '10px', fontWeight: 700, fontFamily: 'sans-serif' }}>CW</span>
        </div>
        {['Engagements', 'Clients', 'Reports', 'Settings'].map((item, i) => (
          <div key={item} style={{ padding: '5px 6px', borderRadius: '5px', fontSize: '9px', color: i === 0 ? accent : '#666', fontWeight: i === 0 ? 600 : 400, backgroundColor: i === 0 ? `${accent}15` : 'transparent', fontFamily: 'sans-serif' }}>
            {item}
          </div>
        ))}
      </div>
      {/* Main */}
      <div style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '11px', fontWeight: 700, color: '#0F0F0E', letterSpacing: '-0.02em', fontFamily: 'sans-serif' }}>Engagements</div>
          <div style={{ padding: '4px 10px', borderRadius: '5px', backgroundColor: accent, fontSize: '9px', fontWeight: 600, color: '#fff', fontFamily: 'sans-serif' }}>+ New</div>
        </div>
        {/* Table */}
        <div style={{ borderRadius: '6px', border: '1px solid #E8E8E3', overflow: 'hidden' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr', backgroundColor: '#F4F4F2', padding: '6px 10px' }}>
            {['Client', 'Status', 'Due'].map((h) => (
              <span key={h} style={{ fontSize: '9px', fontWeight: 600, color: '#888', fontFamily: 'sans-serif' }}>{h}</span>
            ))}
          </div>
          {[
            { client: 'Acme Corp', status: 'In Progress', due: 'Aug 30' },
            { client: 'BrightCo', status: 'Review', due: 'Sep 5' },
            { client: 'Zenith Inc', status: 'Complete', due: 'Aug 20' },
          ].map((row, i) => (
            <div key={row.client} style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr', padding: '7px 10px', borderTop: i ? '1px solid #F0F0EC' : 'none', alignItems: 'center' }}>
              <span style={{ fontSize: '10px', fontWeight: 500, color: '#0F0F0E', fontFamily: 'sans-serif' }}>{row.client}</span>
              <span style={{
                fontSize: '8px',
                fontWeight: 600,
                fontFamily: 'sans-serif',
                color: row.status === 'Complete' ? '#22C55E' : row.status === 'Review' ? accent : '#F59E0B',
              }}>{row.status}</span>
              <span style={{ fontSize: '9px', color: '#888', fontFamily: 'sans-serif' }}>{row.due}</span>
            </div>
          ))}
        </div>
        {/* Form snippet */}
        <div style={{ borderRadius: '6px', border: '1px solid #E8E8E3', padding: '10px', backgroundColor: '#FAFAF8' }}>
          <div style={{ fontSize: '9px', fontWeight: 600, color: '#888', marginBottom: '8px', fontFamily: 'sans-serif' }}>New Engagement</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {['Client name', 'Engagement type'].map((placeholder) => (
              <div key={placeholder} style={{ height: '24px', borderRadius: '4px', border: '1px solid #E0E0DC', backgroundColor: '#fff', padding: '0 8px', display: 'flex', alignItems: 'center' }}>
                <span style={{ fontSize: '9px', color: '#bbb', fontFamily: 'sans-serif' }}>{placeholder}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ProjectMockup({ type, accent }: MockupProps) {
  const wrapStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    borderRadius: '12px',
    overflow: 'hidden',
    border: '1px solid var(--border)',
    boxShadow: '0 20px 60px rgba(0,0,0,0.1)',
  }

  return (
    <div style={wrapStyle}>
      {type === 'saas' && <SaasMockup accent={accent} />}
      {type === 'marketing' && <MarketingMockup accent={accent} />}
      {type === 'content' && <ContentMockup accent={accent} />}
      {type === 'enterprise' && <EnterpriseMockup accent={accent} />}
    </div>
  )
}
