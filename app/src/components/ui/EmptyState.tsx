import type { ReactNode } from 'react';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  desc?: string;
  action?: ReactNode;
}

export function EmptyState({ icon, title, desc, action }: EmptyStateProps) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', padding: '60px 20px', gap: 12,
    }}>
      {icon && <div style={{ fontSize: 32, color: '#D1D5DB' }}>{icon}</div>}
      <div style={{ fontSize: 16, fontWeight: 600, color: '#374151' }}>{title}</div>
      {desc && <div style={{ fontSize: 14, color: '#9CA3AF', textAlign: 'center', maxWidth: 320 }}>{desc}</div>}
      {action}
    </div>
  );
}
