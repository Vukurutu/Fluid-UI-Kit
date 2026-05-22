type BadgeVariant = 'success' | 'error' | 'warning' | 'inactive' | 'published' | 'draft' | 'blue' | 'active';

const VARIANTS: Record<BadgeVariant, { bg: string; color: string }> = {
  success:   { bg: 'rgba(5,150,105,0.10)',   color: '#059669' },
  error:     { bg: 'rgba(220,38,38,0.08)',   color: '#DC2626' },
  warning:   { bg: 'rgba(249,115,22,0.10)',  color: '#F97316' },
  inactive:  { bg: '#F3F4F6',               color: '#9CA3AF' },
  published: { bg: '#DCFCE7',               color: '#166534' },
  draft:     { bg: '#E5E7EB',               color: '#4B5563' },
  blue:      { bg: 'rgba(17,75,107,0.12)',  color: '#114B6B' },
  active:    { bg: '#DCFCE7',               color: '#166534' },
};

interface BadgeProps {
  status: BadgeVariant;
  label: string;
}

export function Badge({ status, label }: BadgeProps) {
  const v = VARIANTS[status] ?? VARIANTS.draft;
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '2px 10px',
        borderRadius: 9999,
        fontSize: 12,
        fontWeight: 600,
        background: v.bg,
        color: v.color,
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </span>
  );
}
