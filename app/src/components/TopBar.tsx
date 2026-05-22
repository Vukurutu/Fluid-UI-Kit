import type { Screen } from './Sidebar';

const SCREEN_LABELS: Record<Screen, string> = {
  dashboard: 'Dashboard',
  fluxos: 'Fluxos',
  flowkits: 'Flowkits',
  ativacoes: 'Ativações',
  usuarios: 'Usuários',
  grupos: 'Grupos',
  config: 'Configurações',
};

interface TopBarProps {
  screen: Screen;
}

export function TopBar({ screen }: TopBarProps) {
  return (
    <div style={{
      height: 48,
      background: 'white',
      borderBottom: '1px solid #E5E7EB',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px',
      flexShrink: 0,
      position: 'sticky',
      top: 0,
      zIndex: 10,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
        <span style={{ color: '#9CA3AF' }}>fluid.</span>
        <span style={{ color: '#D1D5DB' }}>/</span>
        <span style={{ fontWeight: 500, color: '#374151' }}>{SCREEN_LABELS[screen]}</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#059669' }} />
          <span style={{ fontSize: 12, color: '#6B7280' }}>Todos os sistemas operacionais</span>
        </div>
        <div style={{ width: 1, height: 20, background: '#E5E7EB' }} />
        <div style={{
          width: 28, height: 28, borderRadius: '50%',
          background: '#F1F5F9',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 11, fontWeight: 700, color: '#334155', cursor: 'pointer',
        }}>
          AC
        </div>
      </div>
    </div>
  );
}
