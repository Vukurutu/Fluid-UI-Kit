// Fluid Console — Shared Components
// Export to window for use across files

const COLORS = {
  primary: '#114B6B',
  primaryLight: '#1D83B9',
  primaryDark: '#0E4260',
  secondary: '#E26C09',
  success: '#059669',
  warning: '#F97316',
  error: '#DC2626',
  gray50: '#F9FAFB',
  gray100: '#F3F4F6',
  gray200: '#E5E7EB',
  gray300: '#D1D5DB',
  gray400: '#9CA3AF',
  gray500: '#6B7280',
  gray600: '#4B5563',
  gray700: '#374151',
  gray800: '#1F2937',
  gray900: '#111827',
};

// ── Logo ──────────────────────────────────────────────────────────
function FluidLogo({ size = 'md' }) {
  const s = size === 'sm' ? { dot: 20, text: 14 } : { dot: 26, text: 16 };
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{
        width: s.dot, height: s.dot, borderRadius: '50%', background: '#1D83B9',
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      }}>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M2 6C2 3.8 3.8 2 6 2s4 1.8 4 4-1.8 4-4 4-4-1.8-4-4z" fill="white"/>
          <path d="M6 4v4M4 6h4" stroke="#1D83B9" strokeWidth="1.5"/>
        </svg>
      </div>
      <span style={{ fontWeight: 600, fontSize: s.text, color: 'white', letterSpacing: '-0.3px' }}>
        fluid<span style={{ color: '#E26C09' }}>.</span>
      </span>
    </div>
  );
}

// ── Status Badge ──────────────────────────────────────────────────
function Badge({ status, label }) {
  const variants = {
    success:    { bg: 'rgba(5,150,105,0.1)',   color: '#059669' },
    error:      { bg: 'rgba(220,38,38,0.08)',  color: '#DC2626' },
    warning:    { bg: 'rgba(249,115,22,0.1)',  color: '#F97316' },
    inactive:   { bg: '#F3F4F6',              color: '#9CA3AF' },
    published:  { bg: '#DCFCE7',              color: '#166534' },
    draft:      { bg: '#E5E7EB',              color: '#4B5563' },
    blue:       { bg: 'rgba(17,75,107,0.12)', color: '#114B6B' },
    active:     { bg: '#DCFCE7',              color: '#166534' },
  };
  const v = variants[status] || variants.draft;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', padding: '2px 10px',
      borderRadius: 9999, fontSize: 12, fontWeight: 600,
      background: v.bg, color: v.color,
    }}>{label}</span>
  );
}

// ── Button ────────────────────────────────────────────────────────
function Btn({ children, variant = 'primary', size = 'md', onClick, disabled }) {
  const [hover, setHover] = React.useState(false);
  const h = size === 'sm' ? 32 : 38;
  const px = size === 'sm' ? 12 : 16;
  const fs = size === 'sm' ? 12 : 14;

  const styles = {
    primary: {
      bg: hover ? '#1D83B9' : '#114B6B', color: 'white', border: 'none',
    },
        ghost: {
      bg: hover ? 'rgba(17,75,107,0.08)' : 'transparent',
      color: '#114B6B', border: 'none',
    },
    danger: {
      bg: '#DC2626', color: 'white', border: 'none', opacity: hover ? 0.9 : 1,
    },
  };
  const v = styles[variant] || styles.primary;

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        height: h, padding: `0 ${px}px`, borderRadius: 6,
        fontFamily: 'Inter,sans-serif', fontSize: fs, fontWeight: 500,
        background: v.bg, color: v.color, border: v.border || 'none',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : (v.opacity || 1),
        display: 'inline-flex', alignItems: 'center', gap: 6,
        transition: 'background 0.15s', whiteSpace: 'nowrap',
      }}
    >{children}</button>
  );
}

// ── Input ─────────────────────────────────────────────────────────
function Input({ placeholder, value, onChange, label, style }) {
  const [focused, setFocused] = React.useState(false);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4, ...style }}>
      {label && <label style={{ fontSize: 12, fontWeight: 500, color: '#4B5563' }}>{label}</label>}
      <input
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          height: 38, padding: '0 12px',
          border: `1px solid ${focused ? '#114B6B' : '#D1D5DB'}`,
          borderRadius: 6, fontFamily: 'Inter,sans-serif', fontSize: 14,
          color: '#1F2937', background: 'white', outline: 'none',
          boxShadow: focused ? '0 0 0 3px rgba(17,75,107,0.15)' : 'none',
          transition: 'border-color .15s, box-shadow .15s',
        }}
      />
    </div>
  );
}

// ── Card ──────────────────────────────────────────────────────────
function Card({ children, style }) {
  return (
    <div style={{
      background: 'white', border: '1px solid #E5E7EB', borderRadius: 6,
      boxShadow: '0 1px 3px rgba(0,0,0,0.06)', padding: 16, ...style,
    }}>{children}</div>
  );
}

// ── Table ─────────────────────────────────────────────────────────
function Table({ columns, rows, onRowClick }) {
  const [hovered, setHovered] = React.useState(null);
  return (
    <div style={{ border: '1px solid #E5E7EB', borderRadius: 6, overflow: 'hidden', background: 'white' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
        <thead>
          <tr style={{ background: '#F3F4F6' }}>
            {columns.map(col => (
              <th key={col.key} style={{
                padding: '10px 16px', textAlign: 'left', fontSize: 12,
                fontWeight: 600, color: '#4B5563', borderBottom: '1px solid #E5E7EB',
                whiteSpace: 'nowrap',
              }}>{col.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => onRowClick && onRowClick(row)}
              style={{
                background: hovered === i ? '#F9FAFB' : 'white',
                cursor: onRowClick ? 'pointer' : 'default',
                borderBottom: i < rows.length - 1 ? '1px solid #F3F4F6' : 'none',
                transition: 'background .1s',
              }}
            >
              {columns.map(col => (
                <td key={col.key} style={{ padding: '11px 16px', color: '#111827', ...col.tdStyle }}>
                  {col.render ? col.render(row[col.key], row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ── Metric Card ───────────────────────────────────────────────────
function MetricCard({ title, value, sub, color }) {
  return (
    <Card style={{ flex: 1, minWidth: 0 }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 6 }}>{title}</div>
      <div style={{ fontSize: 28, fontWeight: 700, color: color || '#111827', lineHeight: 1 }}>{value}</div>
      {sub && <div style={{ fontSize: 12, color: '#6B7280', marginTop: 4 }}>{sub}</div>}
    </Card>
  );
}

// ── Empty State ───────────────────────────────────────────────────
function EmptyState({ icon, title, desc, action }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '60px 20px', gap: 12 }}>
      <div style={{ fontSize: 32, color: '#D1D5DB' }}>{icon}</div>
      <div style={{ fontSize: 16, fontWeight: 600, color: '#374151' }}>{title}</div>
      {desc && <div style={{ fontSize: 14, color: '#9CA3AF', textAlign: 'center', maxWidth: 320 }}>{desc}</div>}
      {action}
    </div>
  );
}

// Export all to window
Object.assign(window, {
  COLORS, FluidLogo, Badge, Btn, Input, Card, Table, MetricCard, EmptyState,
});
