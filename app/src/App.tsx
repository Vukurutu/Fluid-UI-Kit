import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import type { Screen } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { DashboardScreen } from './screens/DashboardScreen';
import { FluxosScreen } from './screens/FluxosScreen';
import { FlowkitsScreen } from './screens/FlowkitsScreen';
import { AtivacoesScreen } from './screens/AtivacoesScreen';
import { UsuariosScreen } from './screens/UsuariosScreen';
import { GruposScreen } from './screens/GruposScreen';
import { ConfigScreen } from './screens/ConfigScreen';

const SCREENS: Record<Screen, () => React.ReactElement> = {
  dashboard: DashboardScreen,
  fluxos: FluxosScreen,
  flowkits: FlowkitsScreen,
  ativacoes: AtivacoesScreen,
  usuarios: UsuariosScreen,
  grupos: GruposScreen,
  config: ConfigScreen,
};

const SIDEBAR_WIDTH = 220;
const SIDEBAR_COLLAPSED_WIDTH = 48;

export default function App() {
  const [screen, setScreen] = useState<Screen>(() => {
    const saved = localStorage.getItem('fluid-console-screen');
    return (saved as Screen) || 'dashboard';
  });
  const [collapsed, setCollapsed] = useState(false);

  const navigate = (s: Screen) => {
    setScreen(s);
    localStorage.setItem('fluid-console-screen', s);
  };

  // Listen for sidebar collapse toggle from sidebar's own button
  // We pass a callback to Sidebar for this
  const sidebarWidth = collapsed ? SIDEBAR_COLLAPSED_WIDTH : SIDEBAR_WIDTH;
  const ScreenComponent = SCREENS[screen];

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: '#F9FAFB' }}>
      <Sidebar
        activeScreen={screen}
        onNavigate={navigate}
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((c) => !c)}
      />
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          marginLeft: sidebarWidth,
          overflow: 'hidden',
          transition: 'margin-left .2s ease',
        }}
      >
        <TopBar screen={screen} />
        <main style={{ flex: 1, overflowY: 'auto', padding: 24 }}>
          <ScreenComponent />
        </main>
      </div>
    </div>
  );
}
