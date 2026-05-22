import { useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import {
  ChartPieSlice, ArrowsLeftRight, Stack, Lightning, Gear,
  Storefront, ChartBar, Question, CaretDown, List,
} from '@phosphor-icons/react';

export type Screen =
  | 'dashboard'
  | 'fluxos'
  | 'flowkits'
  | 'ativacoes'
  | 'usuarios'
  | 'grupos'
  | 'config';

interface SidebarProps {
  activeScreen: Screen;
  onNavigate: (screen: Screen) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

interface NavGroup {
  id: string;
  label: string;
  icon: ReactNode;
  children?: { id: Screen; label: string }[];
  screen?: Screen;
}

const NAV: NavGroup[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <ChartPieSlice size={16} />, screen: 'dashboard' },
  {
    id: 'monitoramento', label: 'Monitoramento', icon: <ArrowsLeftRight size={16} />,
    children: [
      { id: 'fluxos', label: 'Fluxos' },
      { id: 'ativacoes', label: 'Ativações' },
    ],
  },
  {
    id: 'criareexecutar', label: 'Criar & Executar', icon: <Stack size={16} />,
    children: [
      { id: 'flowkits', label: 'Flowkits' },
    ],
  },
  { id: 'marketplace', label: 'Marketplace', icon: <Storefront size={16} /> },
  { id: 'consumo', label: 'Consumo', icon: <ChartBar size={16} /> },
  { id: 'config', label: 'Configurações', icon: <Gear size={16} />, screen: 'config' },
  {
    id: 'admin', label: 'Admin', icon: <Lightning size={16} />,
    children: [
      { id: 'usuarios', label: 'Usuários' },
      { id: 'grupos', label: 'Grupos' },
    ],
  },
];

function isGroupActive(group: NavGroup, active: Screen): boolean {
  if (group.screen === active) return true;
  return group.children?.some((c) => c.id === active) ?? false;
}

export function Sidebar({ activeScreen, onNavigate, collapsed, onToggleCollapse }: SidebarProps) {
  const [openGroups, setOpenGroups] = useState<Set<string>>(() => {
    const s = new Set<string>();
    NAV.forEach((g) => { if (isGroupActive(g, activeScreen)) s.add(g.id); });
    return s;
  });

  useEffect(() => {
    // auto-open the group containing the active screen when nav changes
    setOpenGroups((prev) => {
      const next = new Set(prev);
      NAV.forEach((g) => { if (isGroupActive(g, activeScreen)) next.add(g.id); });
      return next;
    });
  }, [activeScreen]);

  const toggleGroup = (id: string) => {
    setOpenGroups((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div style={{
      width: collapsed ? 48 : 220,
      height: '100vh',
      background: '#114B6B',
      display: 'flex',
      flexDirection: 'column',
      flexShrink: 0,
      position: 'fixed',
      left: 0,
      top: 0,
      bottom: 0,
      overflowY: 'auto',
      overflowX: 'hidden',
      transition: 'width .2s ease',
      zIndex: 20,
    }}>
      {/* Logo */}
      <div style={{
        height: 48,
        display: 'flex',
        alignItems: 'center',
        padding: '0 12px',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
        flexShrink: 0,
        gap: 8,
        overflow: 'hidden',
      }}>
        <div style={{
          width: 26, height: 26, borderRadius: '50%', background: '#1D83B9',
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <circle cx="6" cy="6" r="4" stroke="white" strokeWidth="1.5" fill="none"/>
            <circle cx="6" cy="6" r="1.5" fill="white"/>
          </svg>
        </div>
        {!collapsed && (
          <span style={{ fontWeight: 600, fontSize: 16, color: 'white', letterSpacing: '-0.3px', whiteSpace: 'nowrap' }}>
            fluid<span style={{ color: '#E26C09' }}>.</span>
          </span>
        )}
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '4px 0', overflowY: 'auto' }}>
        {NAV.map((group) => {
          if (group.screen) {
            const active = activeScreen === group.screen;
            return (
              <NavItem
                key={group.id}
                icon={group.icon}
                label={group.label}
                active={active}
                collapsed={collapsed}
                onClick={() => onNavigate(group.screen!)}
              />
            );
          }
          if (!group.children?.length) {
            return (
              <NavItem
                key={group.id}
                icon={group.icon}
                label={group.label}
                active={false}
                collapsed={collapsed}
                onClick={() => {}}
              />
            );
          }
          const open = openGroups.has(group.id);
          const groupActive = isGroupActive(group, activeScreen);
          return (
            <div key={group.id}>
              <NavGroupHeader
                icon={group.icon}
                label={group.label}
                open={open}
                active={groupActive}
                collapsed={collapsed}
                onClick={() => toggleGroup(group.id)}
              />
              {open && !collapsed && group.children.map((child) => {
                const childActive = activeScreen === child.id;
                return (
                  <NavChildItem
                    key={child.id}
                    label={child.label}
                    active={childActive}
                    onClick={() => onNavigate(child.id as Screen)}
                  />
                );
              })}
            </div>
          );
        })}
      </nav>

      {/* Support */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', padding: '4px 0' }}>
        <NavItem
          icon={<Question size={16} />}
          label="Suporte"
          active={false}
          collapsed={collapsed}
          onClick={() => {}}
        />
      </div>

      {/* Collapse toggle */}
      <button
        onClick={onToggleCollapse}
        style={{
          background: 'none', border: 'none', cursor: 'pointer',
          padding: '12px',
          display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'flex-start',
          color: 'rgba(255,255,255,0.55)',
          transition: 'color .12s',
          borderTop: '1px solid rgba(255,255,255,0.1)',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.9)')}
        onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
        title={collapsed ? 'Expandir' : 'Colapsar'}
      >
        <List size={16} />
        {!collapsed && <span style={{ marginLeft: 8, fontSize: 12 }}>Colapsar</span>}
      </button>
    </div>
  );
}

function NavItem({
  icon, label, active, collapsed, onClick,
}: {
  icon: ReactNode; label: string; active: boolean; collapsed: boolean; onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      title={collapsed ? label : undefined}
      style={{
        display: 'flex', alignItems: 'center', gap: 9,
        padding: '7px 12px', margin: '1px 6px',
        borderRadius: 6, cursor: 'pointer',
        background: active
          ? 'rgba(255,255,255,0.18)'
          : hovered ? 'rgba(255,255,255,0.10)' : 'transparent',
        color: active || hovered ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.72)',
        fontSize: 13, fontWeight: active ? 500 : 400,
        transition: 'background .1s, color .1s',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
      }}
    >
      <span style={{ flexShrink: 0, color: active || hovered ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.55)' }}>
        {icon}
      </span>
      {!collapsed && label}
    </div>
  );
}

function NavGroupHeader({
  icon, label, open, active, collapsed, onClick,
}: {
  icon: ReactNode; label: string; open: boolean; active: boolean; collapsed: boolean; onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      title={collapsed ? label : undefined}
      style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '7px 12px', margin: '1px 6px',
        borderRadius: 6, cursor: 'pointer',
        background: open ? 'rgba(255,255,255,0.05)' : (hovered ? 'rgba(255,255,255,0.05)' : 'transparent'),
        transition: 'background .1s',
        overflow: 'hidden',
      }}
    >
      <div style={{
        display: 'flex', alignItems: 'center', gap: 9,
        color: open || active || hovered ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.72)',
        fontSize: 13, fontWeight: open ? 500 : 400,
      }}>
        <span style={{ flexShrink: 0, color: open || hovered ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.55)' }}>
          {icon}
        </span>
        {!collapsed && label}
      </div>
      {!collapsed && (
        <CaretDown
          size={12}
          style={{
            color: 'rgba(255,255,255,0.55)',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform .15s',
            flexShrink: 0,
          }}
        />
      )}
    </div>
  );
}

function NavChildItem({
  label, active, onClick,
}: { label: string; active: boolean; onClick: () => void }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: '7px 12px 7px 37px',
        margin: '1px 6px',
        borderRadius: 6,
        cursor: 'pointer',
        fontSize: 13,
        fontWeight: active ? 500 : 400,
        background: active
          ? 'rgba(255,255,255,0.18)'
          : hovered ? 'rgba(255,255,255,0.10)' : 'transparent',
        color: active || hovered ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.72)',
        transition: 'background .1s, color .1s',
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </div>
  );
}
