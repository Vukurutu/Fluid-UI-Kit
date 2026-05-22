// Fluid Console — Sidebar Navigation (grouped, collapsible)

const FLUID_ICON_SVG = `<svg width="28" height="28" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="48" cy="48" r="40" fill="#114B6B"/><path d="M24.653 67.8306C25.35 67.8221 26.0329 68.0239 26.613 68.4107C27.1931 68.7974 27.6421 69.3502 27.9025 69.9972C28.2571 70.8565 28.2571 71.8215 27.9025 72.6817C27.7298 73.1099 27.4742 73.4995 27.1488 73.8277C26.6555 74.3163 26.0282 74.6474 25.3472 74.7814C24.6662 74.9153 23.9606 74.8455 23.3183 74.5804C22.8929 74.4022 22.5043 74.1466 22.1722 73.8268C21.8478 73.4985 21.5912 73.109 21.4186 72.6808C21.0639 71.8215 21.0639 70.8565 21.4186 69.9963C21.5874 69.5662 21.844 69.1757 22.1722 68.8502C22.5005 68.5258 22.89 68.2692 23.3183 68.0966C23.7399 67.9155 24.1946 67.8249 24.653 67.8306Z" fill="white"/><path d="M35.186 68.7537H38.3252C41.2917 68.7537 42.532 65.7089 42.532 64.045V32.2727C42.7037 29.5986 43.8705 27.0858 45.8032 25.2295C47.735 23.3732 50.2921 22.3073 52.9709 22.2422H60.6782V27.3282H53.6935C52.1663 27.3311 50.6958 27.9102 49.5762 28.9487C48.4566 29.9872 47.7689 31.4097 47.6501 32.9321V37.0295H60.6782V41.6448H47.7123V63.762C47.7123 69.1621 44.4317 73.9812 39.0788 73.9812H35.186V68.7537Z" fill="white"/><path d="M71.1859 20.6105C71.6499 20.6039 72.1093 20.6945 72.5356 20.8774C72.9639 21.0501 73.3534 21.3057 73.6817 21.6311C74.0099 21.9565 74.2665 22.347 74.4353 22.7771C74.79 23.6364 74.79 24.6023 74.4353 25.4616C74.2646 25.8908 74.0081 26.2813 73.6817 26.6077C73.3553 26.934 72.9648 27.1906 72.5356 27.3613C71.6764 27.716 70.7114 27.716 69.8512 27.3613C69.4211 27.1925 69.0305 26.9359 68.7051 26.6077C68.3807 26.2794 68.1241 25.8899 67.9515 25.4616C67.7336 24.9296 67.6487 24.3514 67.7062 23.7789C67.7638 23.2063 67.96 22.6564 68.2797 22.1772C68.5985 21.6981 69.0315 21.3057 69.538 21.0321C70.0445 20.7586 70.6105 20.6143 71.1859 20.6105Z" fill="#FC790A"/></svg>`;

// Phosphor SVG paths (inline, no CDN)
const PhIcon = ({ d, d2, size = 16 }) => (
  <svg width={size} height={size} fill="currentColor" viewBox="0 0 256 256">
    {d2 && <path d={d2} opacity=".2"/>}
    <path d={d}/>
  </svg>
);

const icons = {
  dashboard:  { d: 'M216,56H40a8,8,0,0,0-8,8V192a8,8,0,0,0,8,8H216a8,8,0,0,0,8-8V64A8,8,0,0,0,216,56Zm-8,128H48V72H208Z', d2: 'M208,72V192H48V72Z' },
  monitor:    { d: 'M208,40H48A24,24,0,0,0,24,64V176a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V64A24,24,0,0,0,208,40Zm8,136a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V64a8,8,0,0,1,8-8H208a8,8,0,0,1,8,8Z', d2: 'M216,64V176a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V64a8,8,0,0,1,8-8H208A8,8,0,0,1,216,64Z' },
  flow:       { d: 'M231.06,114.34l-40-48A8,8,0,0,0,176,72V96H80V72a8,8,0,0,0-15.06-3.66l-40,48a8,8,0,0,0,0,9.32l40,48A8,8,0,0,0,80,168V144H176v24a8,8,0,0,0,15.06,3.66l40-48A8,8,0,0,0,231.06,114.34ZM88,148.42,57.26,112,88,75.58V100a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V75.58L198.74,112,168,148.42V124a8,8,0,0,0-8-8H96a8,8,0,0,0-8,8Z', d2:'M231.06,114.34l-40-48A8,8,0,0,0,176,72V96H80V72a8,8,0,0,0-15.06-3.66l-40,48a8,8,0,0,0,0,9.32l40,48A8,8,0,0,0,80,168V144H176v24a8,8,0,0,0,15.06,3.66l40-48A8,8,0,0,0,231.06,114.34Z' },
  request:    { d: 'M213.66,197.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,200H48a8,8,0,0,1-8-8V40a8,8,0,0,1,16,0V184H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,197.66Zm-42.32-128a8,8,0,0,0,0-11.32l-32-32a8,8,0,0,0-11.32,11.32L145.37,56H56a8,8,0,0,0,0,16H145.37L127.03,90.34a8,8,0,1,0,11.31,11.32Z' },
  events:     { d: 'M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,72h16a8,8,0,0,1,0,16H72a8,8,0,0,1,0-16Zm112,112H72a8,8,0,0,1,0-16H184a8,8,0,0,1,0,16Zm0-40H72a8,8,0,0,1,0-16H184a8,8,0,0,1,0,16Zm0-40H120a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Z', d2:'M208,48V208H48V48Z' },
  create:     { d: 'M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z' },
  marketplace:{ d: 'M230.14,58.87A8,8,0,0,0,224,56H32a8,8,0,0,0-6.14,13.13L104,166.79V224a8,8,0,0,0,11.58,7.16l48-24A8,8,0,0,0,168,200V166.79l78.14-97.66A8,8,0,0,0,230.14,58.87ZM154.57,152.43A8,8,0,0,0,152,158v36.29l-32,16V158a8,8,0,0,0-2.57-5.87L45,72H211Z', d2:'M211,72,152,158v42.29l-32,16V158L45,72Z' },
  consume:    { d: 'M224,128a96,96,0,1,1-96-96A96,96,0,0,1,224,128Z', d2:'M224,128a96,96,0,1,1-96-96A96,96,0,0,1,224,128Z' },
  config:     { d: 'M237.9,107.21A8,8,0,0,0,232,104H211.4a84.07,84.07,0,0,0-3.7-8.9L220,82.74A8,8,0,0,0,220,71.27L184.74,36a8,8,0,0,0-11.47,0L160.9,48.3A84.07,84.07,0,0,0,152,44.6V24a8,8,0,0,0-8-8H112a8,8,0,0,0-8,8V44.6a84.07,84.07,0,0,0-8.9,3.7L82.74,36A8,8,0,0,0,71.27,36L36,71.27A8,8,0,0,0,36,82.74L48.3,95.1A84.07,84.07,0,0,0,44.6,104H24a8,8,0,0,0-7.9,9.21,104.08,104.08,0,0,0,0,29.58A8,8,0,0,0,24,152H44.6a84.07,84.07,0,0,0,3.7,8.9L36,173.26A8,8,0,0,0,36,184.73L71.27,220a8,8,0,0,0,11.47,0L95.1,207.7a84.07,84.07,0,0,0,8.9,3.7V232a8,8,0,0,0,8,8h32a8,8,0,0,0,8-8V211.4a84.07,84.07,0,0,0,8.9-3.7l12.36,12.3a8,8,0,0,0,11.47,0L220,184.73a8,8,0,0,0,0-11.47L207.7,160.9a84.07,84.07,0,0,0,3.7-8.9H232a8,8,0,0,0,7.9-6.79,104.08,104.08,0,0,0,0-29.58A8,8,0,0,0,237.9,107.21ZM128,168a40,40,0,1,1,40-40A40,40,0,0,1,128,168Z', d2:'M128,80a48,48,0,1,0,48,48A48,48,0,0,0,128,80Z' },
  admin:      { d: 'M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.43a8,8,0,1,0,13,9.22A80,80,0,0,1,144,172a8,8,0,0,0,0-16A80.09,80.09,0,0,1,64,76a60,60,0,1,1,60,60,8,8,0,0,0,0,16,96.07,96.07,0,0,1,93.44,58.63,8,8,0,1,0,13-9.21A95.87,95.87,0,0,0,117.25,157.92Z' },
  users:      { d: 'M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.43a8,8,0,1,0,13,9.22A80,80,0,0,1,144,172a8,8,0,0,0,0-16A80.09,80.09,0,0,1,64,76a60,60,0,1,1,60,60,8,8,0,0,0,0,16,96.07,96.07,0,0,1,93.44,58.63,8,8,0,1,0,13-9.21A95.87,95.87,0,0,0,117.25,157.92Z' },
  clients:    { d: 'M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80Zm-72,78.39V184a8,8,0,0,1-16,0V158.39a32,32,0,1,1,16,0ZM144,80H112V56a16,16,0,0,1,32,0Z', d2:'M144,158.39V184a8,8,0,0,1-16,0V158.39A32,32,0,1,1,144,158.39ZM112,56a16,16,0,0,1,32,0V80H112Z' },
  connectors: { d: 'M229.66,218.34l-50.07-50.07a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.31ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z', d2:'M112,40a72,72,0,1,0,72,72A72.08,72.08,0,0,0,112,40Z' },
  support:    { d: 'M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm-4,48a12,12,0,1,1-12,12A12,12,0,0,1,124,72Zm12,112H120a8,8,0,0,1,0-16h4V128h-4a8,8,0,0,1,0-16h8a8,8,0,0,1,8,8v48h4a8,8,0,0,1,0,16Z', d2:'M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM124,72a12,12,0,1,1-12,12A12,12,0,0,1,124,72Z' },
  caretDown:  { d: 'M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z' },
  caretUp:    { d: 'M213.66,154.34a8,8,0,0,1-11.32,0L128,80l-74.34,74.34a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,154.34Z' },
};

const NAV_GROUPS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'dashboard', single: true },
  {
    id: 'monitoramento', label: 'Monitoramento', icon: 'monitor', expandable: true,
    children: [
      { id: 'fluxos',     label: 'Fluxos',     icon: 'flow' },
      { id: 'requisicoes',label: 'Requisições', icon: 'request' },
      { id: 'eventos',    label: 'Eventos',     icon: 'events' },
    ],
  },
  { id: 'criar', label: 'Criar & Executar', icon: 'create', expandable: true, children: [
    { id: 'flowkits', label: 'Flowkits', icon: 'flow' },
    { id: 'ativacoes', label: 'Ativações', icon: 'events' },
  ]},
  { id: 'marketplace', label: 'Marketplace', icon: 'marketplace', expandable: true, children: [] },
  { id: 'consumo', label: 'Consumo', icon: 'consume', expandable: true, children: [] },
  { id: 'config', label: 'Configurações', icon: 'config', expandable: true, children: [] },
  {
    id: 'admin', label: 'Admin', icon: 'admin', expandable: true,
    children: [
      { id: 'usuarios',   label: 'Usuários',   icon: 'users' },
      { id: 'grupos',     label: 'Grupos',     icon: 'clients' },
      { id: 'conectores', label: 'Conectores', icon: 'connectors' },
    ],
  },
  { id: 'suporte', label: 'Suporte', icon: 'support', expandable: true, children: [] },
];

function Sidebar({ activeScreen, onNavigate }) {
  const [expanded, setExpanded] = React.useState({ monitoramento: true, admin: true, criar: true });
  const [collapsed, setCollapsed] = React.useState(false);

  const toggle = (id) => setExpanded(prev => ({ ...prev, [id]: !prev[id] }));

  return (
    <div style={{
      width: collapsed ? 48 : 200,
      background: '#114B6B',
      display: 'flex', flexDirection: 'column', flexShrink: 0,
      position: 'fixed', left: 0, top: 40, bottom: 0, zIndex: 20,
      transition: 'width .2s', overflow: 'hidden',
    }}>
      <nav style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', padding: '4px 0' }}>
        {NAV_GROUPS.map(group => (
          <NavGroup
            key={group.id}
            group={group}
            activeScreen={activeScreen}
            onNavigate={onNavigate}
            expanded={!!expanded[group.id]}
            onToggle={() => toggle(group.id)}
            collapsed={collapsed}
          />
        ))}
      </nav>
      {/* Collapse toggle */}
      <div
        onClick={() => setCollapsed(c => !c)}
        style={{
          borderTop: '1px solid rgba(255,255,255,0.12)',
          padding: '8px 12px', cursor: 'pointer',
          display: 'flex', alignItems: 'center',
          justifyContent: collapsed ? 'center' : 'flex-end',
          color: 'rgba(255,255,255,0.5)',
        }}>
        <svg width="14" height="14" fill="currentColor" viewBox="0 0 256 256">
          {collapsed
            ? <path d="M189.66,122.34a8,8,0,0,1,0,11.32l-80,80a8,8,0,0,1-11.32-11.32L172.69,128,98.34,53.66a8,8,0,0,1,11.32-11.32Z"/>
            : <path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80A8,8,0,0,1,165.66,53.66L91.31,128Z"/>
          }
        </svg>
      </div>
    </div>
  );
}

function NavGroup({ group, activeScreen, onNavigate, expanded, onToggle, collapsed }) {
  const isActive = activeScreen === group.id ||
    (group.children || []).some(c => c.id === activeScreen);

  if (group.single) {
    return (
      <NavRow
        id={group.id} label={group.label} icon={group.icon}
        active={activeScreen === group.id}
        onClick={() => onNavigate(group.id)}
        collapsed={collapsed}
      />
    );
  }

  return (
    <div>
      <div
        onClick={() => group.children && group.children.length > 0 ? onToggle() : onNavigate(group.id)}
        style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: collapsed ? '7px 14px' : '7px 10px 7px 12px',
          margin: '1px 6px', borderRadius: 6, cursor: 'pointer',
          background: isActive && !expanded ? 'rgba(255,255,255,0.18)' : 'transparent',
          justifyContent: collapsed ? 'center' : 'space-between',
          transition: 'background .15s',
        }}
        onMouseEnter={e => { if (!isActive || expanded) e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; }}
        onMouseLeave={e => { if (!isActive || expanded) e.currentTarget.style.background = 'transparent'; }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ color: 'rgba(255,255,255,0.65)', display: 'flex', flexShrink: 0 }}>
            <PhIcon d={icons[group.icon]?.d} d2={icons[group.icon]?.d2} />
          </span>
          {!collapsed && (
            <span style={{ fontSize: 13, fontWeight: 500, color: 'rgba(255,255,255,0.85)', whiteSpace: 'nowrap' }}>
              {group.label}
            </span>
          )}
        </div>
        {!collapsed && group.children && group.children.length > 0 && (
          <span style={{ color: 'rgba(255,255,255,0.4)', display: 'flex' }}>
            <PhIcon d={expanded ? icons.caretUp.d : icons.caretDown.d} size={12} />
          </span>
        )}
      </div>
      {!collapsed && expanded && group.children && group.children.map(child => (
        <NavRow
          key={child.id}
          id={child.id} label={child.label} icon={child.icon}
          active={activeScreen === child.id}
          onClick={() => onNavigate(child.id)}
          collapsed={collapsed}
          indent
        />
      ))}
    </div>
  );
}

function NavRow({ id, label, icon, active, onClick, collapsed, indent }) {
  const [hover, setHover] = React.useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 8,
        padding: collapsed ? '6px 14px' : `6px 10px 6px ${indent ? 28 : 12}px`,
        margin: '1px 6px', borderRadius: 6, cursor: 'pointer',
        background: active ? 'rgba(255,255,255,0.18)' : hover ? 'rgba(255,255,255,0.08)' : 'transparent',
        transition: 'background .15s',
        justifyContent: collapsed ? 'center' : 'flex-start',
      }}>
      <span style={{ color: active ? 'white' : 'rgba(255,255,255,0.6)', display: 'flex', flexShrink: 0 }}>
        <PhIcon d={icons[icon]?.d} d2={icons[icon]?.d2} />
      </span>
      {!collapsed && (
        <span style={{ fontSize: 13, fontWeight: active ? 500 : 400, color: active ? 'white' : 'rgba(255,255,255,0.85)', whiteSpace: 'nowrap' }}>
          {label}
        </span>
      )}
    </div>
  );
}

Object.assign(window, { Sidebar, FLUID_ICON_SVG });
