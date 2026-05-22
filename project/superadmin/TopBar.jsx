// SuperAdmin — TopBar (full-width, sits above sidebar)
// Requires: SharedDS.jsx

const FLD_BLUE_SVG = `<svg width="28" height="28" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="48" cy="48" r="40" fill="#114B6B"/><path d="M24.653 67.8306C25.35 67.8221 26.0329 68.0239 26.613 68.4107C27.1931 68.7974 27.6421 69.3502 27.9025 69.9972C28.2571 70.8565 28.2571 71.8215 27.9025 72.6817C27.7298 73.1099 27.4742 73.4995 27.1488 73.8277C26.6555 74.3163 26.0282 74.6474 25.3472 74.7814C24.6662 74.9153 23.9606 74.8455 23.3183 74.5804C22.8929 74.4022 22.5043 74.1466 22.1722 73.8268C21.8478 73.4985 21.5912 73.109 21.4186 72.6808C21.0639 71.8215 21.0639 70.8565 21.4186 69.9963C21.5874 69.5662 21.844 69.1757 22.1722 68.8502C22.5005 68.5258 22.89 68.2692 23.3183 68.0966C23.7399 67.9155 24.1946 67.8249 24.653 67.8306Z" fill="white"/><path d="M35.186 68.7537H38.3252C41.2917 68.7537 42.532 65.7089 42.532 64.045V32.2727C42.7037 29.5986 43.8705 27.0858 45.8032 25.2295C47.735 23.3732 50.2921 22.3073 52.9709 22.2422H60.6782V27.3282H53.6935C52.1663 27.3311 50.6958 27.9102 49.5762 28.9487C48.4566 29.9872 47.7689 31.4097 47.6501 32.9321V37.0295H60.6782V41.6448H47.7123V63.762C47.7123 69.1621 44.4317 73.9812 39.0788 73.9812H35.186V68.7537Z" fill="white"/><path d="M71.1859 20.6105C71.6499 20.6039 72.1093 20.6945 72.5356 20.8774C72.9639 21.0501 73.3534 21.3057 73.6817 21.6311C74.0099 21.9565 74.2665 22.347 74.4353 22.7771C74.79 23.6364 74.79 24.6023 74.4353 25.4616C74.2646 25.8908 74.0081 26.2813 73.6817 26.6077C73.3553 26.934 72.9648 27.1906 72.5356 27.3613C71.6764 27.716 70.7114 27.716 69.8512 27.3613C69.4211 27.1925 69.0305 26.9359 68.7051 26.6077C68.3807 26.2794 68.1241 25.8899 67.9515 25.4616C67.7336 24.9296 67.6487 24.3514 67.7062 23.7789C67.7638 23.2063 67.96 22.6564 68.2797 22.1772C68.5985 21.6981 69.0315 21.3057 69.538 21.0321C70.0445 20.7586 70.6105 20.6143 71.1859 20.6105Z" fill="#FC790A"/></svg>`;

function TopBar() {
  const [wsOpen, setWsOpen] = React.useState(false);
  const [tenantOpen, setTenantOpen] = React.useState(false);

  const workspaces = ['Homologação', 'Produção', 'Desenvolvimento'];
  const [activeWs, setActiveWs] = React.useState('Homologação');

  const tenants = ['fld-admin', 'acme-corp', 'beta-ltda'];
  const [activeTenant, setActiveTenant] = React.useState('fld-admin');

  const dropStyle = { position: 'absolute', top: '100%', left: 0, marginTop: 4, background: 'white', border: '1px solid #E5E7EB', borderRadius: 6, boxShadow: '0 4px 12px rgba(0,0,0,0.1)', minWidth: 160, zIndex: 60, overflow: 'hidden' };
  const optStyle = (active) => ({ padding: '8px 14px', fontSize: 13, cursor: 'pointer', fontWeight: active ? 500 : 400, color: active ? PRIMARY : '#374151', background: active ? 'rgba(17,75,107,0.06)' : 'white', display: 'block', width: '100%', border: 'none', textAlign: 'left', fontFamily: 'Inter,sans-serif' });

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, height: 40,
      background: 'white', borderBottom: '1px solid #E5E7EB',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 16px', zIndex: 30,
      boxShadow: '0px 1px 2px -1px rgba(0,0,0,0.1), 0px 1px 3px 0px rgba(0,0,0,0.1)',
    }}>
      {/* Left: favicon + workspace selector */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {/* FLD Blue favicon */}
        <div dangerouslySetInnerHTML={{ __html: FLD_BLUE_SVG }} style={{ width: 28, height: 28, flexShrink: 0 }} />

        {/* Workspace selector */}
        <div style={{ position: 'relative' }}>
          <button onClick={() => { setWsOpen(o => !o); setTenantOpen(false); }}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '3px 8px', borderRadius: 6, border: 'none', cursor: 'pointer',
              background: wsOpen ? '#F3F4F6' : 'transparent', fontSize: 13, fontWeight: 700,
              color: '#334155', fontFamily: 'Inter,sans-serif', transition: 'background .1s',
            }}>
            <svg width="16" height="16" fill="#334155" viewBox="0 0 256 256"><path d="M208,40H48A16,16,0,0,0,32,56v58.78c0,89.61,75.82,119.34,91,124.39a15.53,15.53,0,0,0,10,0c15.2-5.05,91-34.78,91-124.39V56A16,16,0,0,0,208,40Zm0,74.79c0,78.42-66.35,104.62-80,109.18-13.53-4.51-80-30.69-80-109.18V56H208Z"/></svg>
            {activeWs}
            <PhIcon d={I.caretDown} size={11} />
          </button>
          {wsOpen && (
            <div style={dropStyle}>
              {workspaces.map(ws => (
                <button key={ws} style={optStyle(ws === activeWs)} onClick={() => { setActiveWs(ws); setWsOpen(false); }}>{ws}</button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right: tenant + help + user */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {/* Tenant selector */}
        <div style={{ position: 'relative' }}>
          <button onClick={() => { setTenantOpen(o => !o); setWsOpen(false); }}
            style={{
              display: 'flex', alignItems: 'center', gap: 5,
              padding: '3px 8px', borderRadius: 6, border: '1px solid #E5E7EB',
              cursor: 'pointer', background: tenantOpen ? '#F3F4F6' : 'white',
              fontSize: 12, fontWeight: 600, color: '#374151',
              fontFamily: 'Inter,sans-serif', transition: 'background .1s',
            }}>
            <div style={{ width: 14, height: 14, borderRadius: '50%', background: PRIMARY, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <PhIcon d={I.shield} size={9} style={{ color: 'white' }} />
            </div>
            {activeTenant}
            <PhIcon d={I.caretDown} size={10} />
          </button>
          {tenantOpen && (
            <div style={{ ...dropStyle, left: 'auto', right: 0 }}>
              {tenants.map(t => (
                <button key={t} style={optStyle(t === activeTenant)} onClick={() => { setActiveTenant(t); setTenantOpen(false); }}>{t}</button>
              ))}
            </div>
          )}
        </div>

        {/* Divider */}
        <div style={{ width: 1, height: 20, background: '#E5E7EB' }} />

        {/* Help */}
        <button style={{ width: 28, height: 28, border: 'none', background: 'transparent', cursor: 'pointer', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6B7280' }}
          onMouseEnter={e => e.currentTarget.style.background = '#F3F4F6'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
          <PhIcon d={I.question} size={16} />
        </button>

        {/* User avatar */}
        <Avatar initials="AG" size={26} style={{ cursor: 'pointer' }} />
      </div>

      {/* Close dropdowns on outside click */}
      {(wsOpen || tenantOpen) && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 55 }} onClick={() => { setWsOpen(false); setTenantOpen(false); }} />
      )}
    </div>
  );
}

Object.assign(window, { TopBar });
