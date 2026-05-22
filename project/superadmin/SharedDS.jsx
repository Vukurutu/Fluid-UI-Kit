// Fluid Design System — Shared Primitives for SuperAdmin prototype

const PRIMARY = '#114B6B';
const PRIMARY_HOVER = '#1a6e9e';
const PRIMARY_DARK = '#0b3349';

// ── Phosphor icon renderer ────────────────────────────────────────
const PhIcon = ({ d, d2, size = 16, style }) => (
  <svg width={size} height={size} fill="currentColor" viewBox="0 0 256 256" style={style}>
    {d2 && <path d={d2} opacity=".2"/>}
    <path d={d}/>
  </svg>
);

// ── Phosphor icon paths ───────────────────────────────────────────
const I = {
  chartPie:  'M128,24A104,104,0,1,0,232,128,104.12,104.12,0,0,0,128,24Zm87.9,96H136V40.1A88.09,88.09,0,0,1,215.9,120ZM120,40.1V132.28L48.8,177.14A88,88,0,0,1,120,40.1ZM128,216a87.87,87.87,0,0,1-68.43-32.79L190.82,95.86A87.88,87.88,0,0,1,216,128,88.1,88.1,0,0,1,128,216Z',
  activity:  'M236,120H196.65L175.36,62.16a8,8,0,0,0-15.18.62L128,183.36,96.82,62.78a8,8,0,0,0-15.52.62L63.35,120H20a8,8,0,0,0,0,16H68.65l13-54.68,37.49,161.84a8,8,0,0,0,15.52,0l32.4-130.21,16,47.56A8,8,0,0,0,190.65,136H236a8,8,0,0,0,0-16Z',
  hammer:    'M226.76,69.86,186.14,29.24a16,16,0,0,0-22.63,0L141,51.76A16,16,0,0,0,141,74.39L117.65,97.74a16,16,0,0,0-16.29,3.77L29.24,173.64a16,16,0,0,0,0,22.62l30.49,30.5a16,16,0,0,0,22.62,0L154.48,154.63a16,16,0,0,0,3.78-16.29L181.61,115a16,16,0,0,0,22.63,0l22.52-22.51A16,16,0,0,0,226.76,69.86ZM143.17,143.31,71,215.47,40.52,185,112.68,112.8l28.77,28.78ZM192,103.32l-39.32-39.32,22.52-22.51,39.31,39.31Z',
  storefront:'M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96v16a40,40,0,0,0,16,32v64a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V144a40,40,0,0,0,16-32ZM54,48H202l11.42,40H42.61ZM200,208H136V160h64Zm0-64H120a8,8,0,0,0-8,8v56H56V152a40,40,0,0,0,16-24,40,40,0,0,0,56,0,40,40,0,0,0,56,0,40,40,0,0,0,16,24Zm16-32a24,24,0,0,1-48,0,8,8,0,0,0-16,0,24,24,0,0,1-48,0,8,8,0,0,0-16,0,24,24,0,0,1-48,0v-8H216Z',
  chartBar:  'M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160Zm-56,48h40V200H104Zm-48,56h32v48H56Z',
  gear:      'M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm88-29.84q.06-2.16,0-4.32l14.92-18.64a8,8,0,0,0,1.48-7.06,107.21,107.21,0,0,0-10.88-26.25,8,8,0,0,0-6-3.93l-23.72-2.64q-1.48-1.56-3-3L186,40.54a8,8,0,0,0-3.94-6,107.71,107.71,0,0,0-26.25-10.87,8,8,0,0,0-7.06,1.49L130.16,40h-4.32L107.2,25.11a8,8,0,0,0-7.06-1.48A107.6,107.6,0,0,0,73.89,34.51a8,8,0,0,0-3.93,6L67.32,64.27q-1.56,1.49-3,3L40.54,70a8,8,0,0,0-6,3.94,107.71,107.71,0,0,0-10.87,26.25,8,8,0,0,0,1.49,7.06L40,125.84q-.06,2.16,0,4.32L25.11,148.8a8,8,0,0,0-1.48,7.06,107.21,107.21,0,0,0,10.88,26.25,8,8,0,0,0,6,3.93l23.72,2.64q1.49,1.56,3,3L70,215.46a8,8,0,0,0,3.94,6,107.71,107.71,0,0,0,26.25,10.87,8,8,0,0,0,7.06-1.49L125.84,216h4.32l18.64,14.92a8,8,0,0,0,7.06,1.48,107.21,107.21,0,0,0,26.25-10.88,8,8,0,0,0,3.93-6l2.64-23.72q1.56-1.48,3-3L215.46,186a8,8,0,0,0,6-3.94,107.71,107.71,0,0,0,10.87-26.25,8,8,0,0,0-1.49-7.06Z',
  shield:    'M208,40H48A16,16,0,0,0,32,56V120c0,64.11,80.11,98.8,83.58,100.22a8,8,0,0,0,6.84,0C126.22,218.61,224,182.26,224,120V56A16,16,0,0,0,208,40Zm0,80c0,49.19-63.31,81.31-80,88.81C111.3,201.3,48,169.12,48,120V56H208ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z',
  question:  'M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a16,16,0,1,1,16,16A16,16,0,0,1,112,84Z',
  caretDown: 'M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z',
  caretUp:   'M213.66,154.34a8,8,0,0,1-11.32,0L128,80,53.66,154.34a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,154.34Z',
  caretRight:'M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z',
  search:    'M229.66,218.34l-50.07-50.07a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.31ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z',
  funnel:    'M200,136H56a8,8,0,0,0,0,16H200a8,8,0,0,0,0-16Zm32-80H24a8,8,0,0,0,0,16H232a8,8,0,0,0,0-16Zm-64,160H88a8,8,0,0,0,0,16h80a8,8,0,0,0,0-16Z',
  plus:      'M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z',
  x:         'M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z',
  userMinus: 'M256,136a8,8,0,0,1-8,8H200a8,8,0,0,1,0-16h48A8,8,0,0,1,256,136Zm-57.87,58.85a8,8,0,0,1-12.26,10.3C165.75,181.19,147.37,172,128,172s-37.75,9.19-57.87,33.15a8,8,0,0,1-12.26-10.3c14.94-17.78,33.52-30.41,54.17-37.17a68,68,0,1,1,71.92,0C204.61,164.44,223.19,177.07,238.13,194.85ZM128,164a52,52,0,1,0-52-52A52.06,52.06,0,0,0,128,164Z',
  warning:   'M236.8,188.09,149.35,36.22h0a24.76,24.76,0,0,0-42.7,0L19.2,188.09a23.51,23.51,0,0,0,0,23.72A24.35,24.35,0,0,0,40.55,224h174.9a24.35,24.35,0,0,0,21.33-12.19A23.51,23.51,0,0,0,236.8,188.09ZM222.93,203.8a8.5,8.5,0,0,1-7.48,4.2H40.55a8.5,8.5,0,0,1-7.48-4.2,7.59,7.59,0,0,1,0-7.72L120.52,44.21a8.75,8.75,0,0,1,15,0l87.45,151.87A7.59,7.59,0,0,1,222.93,203.8ZM120,144V104a8,8,0,0,1,16,0v40a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,180Z',
  trash:     'M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z',
  signOut:   'M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z',
  arrowUp:   'M213.66,122.34a8,8,0,0,1-11.32,11.32L136,67.31V216a8,8,0,0,1-16,0V67.31L53.66,133.66A8,8,0,0,1,42.34,122.34l80-80a8,8,0,0,1,11.32,0Z',
  check:     'M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z',
  users:     'M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.43a8,8,0,1,0,13,9.22A80,80,0,0,1,144,172a8,8,0,0,0,0-16A80.09,80.09,0,0,1,64,76a60,60,0,1,1,60,60,8,8,0,0,0,0,16,96.07,96.07,0,0,1,93.44,58.63,8,8,0,1,0,13-9.21A95.87,95.87,0,0,0,117.25,157.92Z',
  info:      'M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm-4,48a12,12,0,1,1-12,12A12,12,0,0,1,124,72Zm12,112H120a8,8,0,0,1,0-16h4V128h-4a8,8,0,0,1,0-16h8a8,8,0,0,1,8,8v48h4a8,8,0,0,1,0,16Z',
  arrowLeft: 'M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z',
  collapse:  'M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80A8,8,0,0,1,165.66,53.66L91.31,128Z',
  expand:    'M189.66,122.34a8,8,0,0,1,0,11.32l-80,80a8,8,0,0,1-11.32-11.32L172.69,128,98.34,53.66a8,8,0,0,1,11.32-11.32Z',
  google:    'M224,128a96,96,0,1,1-21.95-61.09,8,8,0,1,1-12.33,10.18A80,80,0,1,0,207.6,136H128a8,8,0,0,1,0-16h88A8,8,0,0,1,224,128Z',
  export:    'M228.92,49.69a8,8,0,0,0-6.86-1.45L160.93,63.52,99.58,32.84a8,8,0,0,0-7.16,0l-64,32A8,8,0,0,0,24,72V200a8,8,0,0,0,11.08,7.31l61.3-27.2,61.35,30.68a8.15,8.15,0,0,0,7.16,0l64-32A8,8,0,0,0,232,168V56A8,8,0,0,0,228.92,49.69ZM104,43.75l48,24V211.25l-48-24ZM40,80.67l48-24v152.91l-48,21.33Zm176,97.33-48,24V49.08l48-21.34Z',
};

// ── Badge ─────────────────────────────────────────────────────────
function Badge({ children, color = 'default', style }) {
  const variants = {
    default:  { bg: '#E5E7EB', color: '#4B5563' },
    gray:     { bg: '#E5E7EB', color: '#6B7280' },
    green:    { bg: '#DCFCE7', color: '#166534' },
    red:      { bg: '#FEF2F2', color: '#DC2626' },
    blue:     { bg: '#DBEAFE', color: '#1E40AF' },
    primary:  { bg: 'rgba(17,75,107,0.12)', color: PRIMARY },
    orange:   { bg: '#FFEDD5', color: '#F97316' },
    purple:   { bg: '#F5F3FF', color: '#7C3AED' },
    teal:     { bg: 'rgba(17,75,107,0.12)', color: PRIMARY },
    success:  { bg: 'rgba(5,150,105,0.1)', color: '#059669' },
    warning:  { bg: 'rgba(249,115,22,0.1)', color: '#F97316' },
    error:    { bg: 'rgba(220,38,38,0.08)', color: '#DC2626' },
  };
  const v = variants[color] || variants.default;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', padding: '2px 10px',
      borderRadius: 9999, fontSize: 12, fontWeight: 600,
      background: v.bg, color: v.color, ...style,
    }}>{children}</span>
  );
}

// ── Button ────────────────────────────────────────────────────────
function Btn({ children, variant = 'primary', size = 'md', onClick, disabled, style }) {
  const [h, setH] = React.useState(false);
  const height = size === 'sm' ? 32 : size === 'xs' ? 26 : 38;
  const px = size === 'sm' ? 10 : size === 'xs' ? 8 : 16;
  const fs = size === 'sm' || size === 'xs' ? 12 : 14;
  const variants = {
    primary: { bg: h ? PRIMARY_HOVER : PRIMARY, color: 'white', border: 'none' },
    outline: { bg: h ? '#F1F5F9' : 'transparent', color: '#334155', border: '1px solid #334155' },
    ghost:   { bg: h ? 'rgba(17,75,107,0.08)' : 'transparent', color: PRIMARY, border: 'none' },
    danger:  { bg: h ? '#B91C1C' : '#DC2626', color: 'white', border: 'none' },
    warning: { bg: h ? '#D97706' : '#F59E0B', color: 'white', border: 'none' },
    subtle:  { bg: h ? '#F3F4F6' : '#F9FAFB', color: '#374151', border: '1px solid #E5E7EB' },
  };
  const v = variants[variant] || variants.primary;
  return (
    <button onClick={onClick} disabled={disabled}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{
        height, padding: `0 ${px}px`, borderRadius: 6,
        fontFamily: 'Inter,sans-serif', fontSize: fs, fontWeight: 500,
        background: v.bg, color: v.color, border: v.border || 'none',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        display: 'inline-flex', alignItems: 'center', gap: 6,
        transition: 'background .12s', whiteSpace: 'nowrap', flexShrink: 0,
        ...style,
      }}>{children}</button>
  );
}

// ── Alert ─────────────────────────────────────────────────────────
function Alert({ type = 'info', title, children }) {
  const cfg = {
    info:    { bg: '#EFF6FF', border: '#BFDBFE', color: '#1E40AF', icon: I.info },
    success: { bg: '#F0FDF4', border: '#BBF7D0', color: '#166534', icon: I.check },
    warning: { bg: '#FFFBEB', border: '#FDE68A', color: '#92400E', icon: I.warning },
    error:   { bg: '#FEF2F2', border: '#FECACA', color: '#991B1B', icon: I.warning },
  };
  const c = cfg[type];
  return (
    <div style={{ background: c.bg, border: `1px solid ${c.border}`, borderRadius: 6, padding: '10px 14px', display: 'flex', gap: 10, fontSize: 13, color: c.color }}>
      <PhIcon d={c.icon} size={16} style={{ flexShrink: 0, marginTop: 1 }} />
      <div>
        {title && <div style={{ fontWeight: 600, marginBottom: children ? 2 : 0 }}>{title}</div>}
        {children && <div style={{ opacity: .85 }}>{children}</div>}
      </div>
    </div>
  );
}

// ── Modal overlay ─────────────────────────────────────────────────
function ModalOverlay({ onClose, children, width = 520 }) {
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}
      onClick={onClose}>
      <div onClick={e => e.stopPropagation()}
        style={{ background: 'white', borderRadius: 6, padding: 24, width, maxWidth: '95vw', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1),0 10px 10px -5px rgba(0,0,0,0.04)' }}>
        {children}
      </div>
    </div>
  );
}

// ── Checkbox ──────────────────────────────────────────────────────
function Checkbox({ checked, onChange, indeterminate }) {
  const ref = React.useRef();
  React.useEffect(() => { if (ref.current) ref.current.indeterminate = !!indeterminate; }, [indeterminate]);
  return (
    <div onClick={e => { e.stopPropagation(); onChange(!checked); }}
      style={{
        width: 16, height: 16, borderRadius: 4, flexShrink: 0, cursor: 'pointer',
        background: (checked || indeterminate) ? PRIMARY : 'white',
        border: `1.5px solid ${(checked || indeterminate) ? PRIMARY : '#D1D5DB'}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'background .1s, border-color .1s',
      }}>
      {(checked || indeterminate) && (
        <svg width="10" height="10" fill="none" stroke="white" strokeWidth="2.5" viewBox="0 0 24 24">
          {indeterminate && !checked
            ? <path d="M5 12h14" strokeLinecap="round"/>
            : <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round"/>
          }
        </svg>
      )}
    </div>
  );
}

// ── Avatar ────────────────────────────────────────────────────────
function Avatar({ initials, size = 36, bg = 'linear-gradient(135deg,#114B6B,#1a6e9e)', color = 'white', style }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%', background: bg,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: size * 0.38, fontWeight: 700, color, flexShrink: 0, ...style,
    }}>{initials}</div>
  );
}

// ── Toast system ──────────────────────────────────────────────────
function ToastContainer({ toasts, onDismiss }) {
  const cfg = {
    success: { bg: '#059669', icon: I.check },
    error:   { bg: '#DC2626', icon: I.x },
    warning: { bg: '#F59E0B', icon: I.warning },
    info:    { bg: '#3B82F6', icon: I.info },
  };
  return (
    <div style={{ position: 'fixed', top: 52, right: 16, zIndex: 100, display: 'flex', flexDirection: 'column', gap: 8, pointerEvents: 'none' }}>
      {toasts.map(t => {
        const c = cfg[t.type] || cfg.info;
        return (
          <div key={t.id} style={{
            display: 'flex', alignItems: 'center', gap: 10,
            background: c.bg, color: 'white', borderRadius: 6,
            padding: '10px 14px', fontSize: 14, minWidth: 280, maxWidth: 380,
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)', pointerEvents: 'all',
            animation: 'slideIn .2s ease',
          }}>
            <div style={{ width: 20, height: 20, borderRadius: '50%', background: 'rgba(0,0,0,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <PhIcon d={c.icon} size={11} />
            </div>
            <span style={{ flex: 1 }}>{t.message}</span>
            <span onClick={() => onDismiss(t.id)} style={{ cursor: 'pointer', opacity: .8, fontSize: 12 }}>✕</span>
          </div>
        );
      })}
    </div>
  );
}

Object.assign(window, { PhIcon, I, Badge, Btn, Alert, ModalOverlay, Checkbox, Avatar, ToastContainer, PRIMARY, PRIMARY_HOVER });
