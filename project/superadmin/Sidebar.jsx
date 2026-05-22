// SuperAdmin — Sidebar Navigation
// Requires: SharedDS.jsx

const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: 'chartPie', single: true },
  { id: 'monitor', label: 'Monitoramento', icon: 'activity', children: [
    { id: 'fluxos', label: 'Fluxos', icon: 'activity' },
    { id: 'requests', label: 'Requisições', icon: 'export' },
    { id: 'events', label: 'Eventos', icon: 'info' },
  ]},
  { id: 'create', label: 'Criar & Executar', icon: 'hammer', children: [
    { id: 'flows-create', label: 'Meus Fluxos', icon: 'hammer' },
    { id: 'schedulers', label: 'Schedulers', icon: 'gear' },
    { id: 'connections', label: 'Conexões', icon: 'arrowUp' },
  ]},
  { id: 'marketplace', label: 'Marketplace', icon: 'storefront', children: [] },
  { id: 'consume', label: 'Consumo', icon: 'chartBar', children: [] },
  { id: 'config', label: 'Configurações', icon: 'gear', children: [] },
  { id: 'admin', label: 'Admin', icon: 'shield', children: [
    { id: 'usuarios', label: 'Usuários', icon: 'users' },
    { id: 'groups', label: 'Grupos', icon: 'users' },
    { id: 'connectors', label: 'Conectores', icon: 'search' },
  ]},
  { id: 'support', label: 'Suporte', icon: 'question', children: [] },
];

function SANavItem({ item, active, onClick, indent, collapsed }) {
  const [hov, setHov] = React.useState(false);
  return (
    <div onClick={onClick}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 8,
        padding: collapsed ? '6px' : `6px 10px 6px ${indent ? 26 : 10}px`,
        margin: '1px 6px', borderRadius: 6, cursor: 'pointer',
        justifyContent: collapsed ? 'center' : 'flex-start',
        background: active ? 'rgba(255,255,255,0.18)' : hov ? 'rgba(255,255,255,0.08)' : 'transparent',
        transition: 'background .12s',
      }}>
      <span style={{ color: active ? 'white' : 'rgba(255,255,255,0.6)', display: 'flex', flexShrink: 0 }}>
        <PhIcon d={I[item.icon]} size={15} />
      </span>
      {!collapsed && (
        <span style={{ fontSize: 13, fontWeight: active ? 500 : 400, color: active ? 'white' : 'rgba(255,255,255,0.85)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {item.label}
        </span>
      )}
    </div>
  );
}

function SANavGroup({ group, active, activeChild, onNavigate, collapsed }) {
  const [open, setOpen] = React.useState(active);
  const hasChildren = group.children && group.children.length > 0;
  const isActive = active || (group.children || []).some(c => c.id === activeChild);

  if (group.single || !hasChildren) {
    return <SANavItem item={group} active={active} onClick={() => onNavigate(group.id)} collapsed={collapsed} />;
  }

  return (
    <div>
      <div onClick={() => setOpen(o => !o)}
        onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; }}
        onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent'; }}
        style={{
          display: 'flex', alignItems: 'center',
          padding: collapsed ? '6px' : '6px 10px',
          margin: '1px 6px', borderRadius: 6, cursor: 'pointer',
          justifyContent: collapsed ? 'center' : 'space-between',
          background: isActive && !open ? 'rgba(255,255,255,0.18)' : 'transparent',
          transition: 'background .12s',
        }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ color: isActive ? 'white' : 'rgba(255,255,255,0.6)', display: 'flex' }}>
            <PhIcon d={I[group.icon]} size={15} />
          </span>
          {!collapsed && <span style={{ fontSize: 13, fontWeight: isActive ? 500 : 400, color: isActive ? 'white' : 'rgba(255,255,255,0.85)' }}>{group.label}</span>}
        </div>
        {!collapsed && <PhIcon d={open ? I.caretUp : I.caretDown} size={11} style={{ color: 'rgba(255,255,255,0.4)' }} />}
      </div>
      {!collapsed && open && group.children.map(child => (
        <SANavItem key={child.id} item={child} active={activeChild === child.id} onClick={() => onNavigate(child.id)} indent collapsed={collapsed} />
      ))}
    </div>
  );
}

function SASidebar({ activeScreen, onNavigate }) {
  const [collapsed, setCollapsed] = React.useState(false);
  const w = collapsed ? 44 : 200;

  return (
    <div style={{
      position: 'fixed', left: 0, top: 40, bottom: 0,
      width: w, background: PRIMARY, display: 'flex', flexDirection: 'column',
      zIndex: 20, transition: 'width .18s', overflow: 'hidden',
    }}>
      <nav style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', padding: '4px 0' }}>
        {NAV.map(group => (
          <SANavGroup
            key={group.id}
            group={group}
            active={activeScreen === group.id}
            activeChild={activeScreen}
            onNavigate={onNavigate}
            collapsed={collapsed}
          />
        ))}
      </nav>

      {/* User footer */}
      {!collapsed && (
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.12)', padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Avatar initials="AG" size={26} bg="#1a6e9e" />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12, fontWeight: 500, color: 'white', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Admin Geral</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>admin@fluid.io</div>
          </div>
        </div>
      )}

      {/* Collapse toggle */}
      <div onClick={() => setCollapsed(c => !c)}
        style={{ padding: '6px', cursor: 'pointer', display: 'flex', justifyContent: collapsed ? 'center' : 'flex-end', color: 'rgba(255,255,255,0.4)', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <PhIcon d={collapsed ? I.expand : I.collapse} size={13} />
      </div>
    </div>
  );
}

Object.assign(window, { SASidebar });
