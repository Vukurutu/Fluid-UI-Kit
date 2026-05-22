// SuperAdmin — App orchestrator

const MOCK_USER = {
  name: 'Joana Silva',
  email: 'joana.silva@acme.io',
  initials: 'JS',
  createdAt: '12/03/2025',
  lastAccess: '07/03/2026 14:32',
};

const ALL_GROUPS = [
  { name: 'Admins',     type: 'default', memberCount: 8 },
  { name: 'Members',    type: 'default', memberCount: 24 },
  { name: 'Viewers',    type: 'default', memberCount: 12 },
  { name: 'Developers', type: 'default', memberCount: 9 },
  { name: 'Operators',  type: 'default', memberCount: 6 },
  { name: 'Auditors',   type: 'default', memberCount: 3 },
  { name: 'Fiscal',     type: 'custom',  memberCount: 4 },
  { name: 'E-commerce', type: 'custom',  memberCount: 7 },
  { name: 'NFe Reviewers', type: 'custom', memberCount: 2 },
];

const INITIAL_WORKSPACES = [
  {
    id: 'ws-1', name: 'WS Automação', adminBadge: true,
    stats: '24 projetos · 142 fluxos · acesso desde 12/03/2025',
    groups: [
      { name: 'Admins', type: 'default' },
      { name: 'Members', type: 'default' },
      { name: 'Developers', type: 'default' },
      { name: 'Fiscal', type: 'custom' },
      { name: 'E-commerce', type: 'custom' },
      { name: 'NFe Reviewers', type: 'custom' },
    ],
    permissions: ['flows.read', 'flows.write', 'flows.publish', 'connections.read'],
    isExpanded: true,
  },
  {
    id: 'ws-2', name: 'WS Produção',
    stats: '18 projetos · 96 fluxos · acesso desde 18/05/2025',
    groups: [
      { name: 'Members', type: 'default' },
      { name: 'Viewers', type: 'default' },
      { name: 'Operators', type: 'default' },
      { name: 'Fiscal', type: 'custom' },
      { name: 'E-commerce', type: 'custom' },
    ],
    permissions: ['flows.read', 'executions.read', 'connections.read'],
    isExpanded: true,
  },
  {
    id: 'ws-3', name: 'WS Analytics',
    stats: '12 projetos · 38 fluxos · acesso desde 02/09/2025',
    groups: [
      { name: 'Viewers', type: 'default' },
      { name: 'Auditors', type: 'default' },
      { name: 'NFe Reviewers', type: 'custom' },
    ],
    permissions: [],
    isExpanded: false,
  },
];

const ALL_WORKSPACES_AVAILABLE = [
  { id: 'ws-4', name: 'WS Sandbox',     description: 'Ambiente de testes e validação' },
  { id: 'ws-5', name: 'WS Integrações', description: 'Conectores e webhooks externos' },
  { id: 'ws-6', name: 'WS Datalake',    description: 'Pipelines de dados batch' },
];

function App() {
  const [workspaces, setWorkspaces] = React.useState(INITIAL_WORKSPACES);
  const [selectedIds, setSelectedIds] = React.useState([]);
  const [search, setSearch] = React.useState('');
  const [activeScreen, setActiveScreen] = React.useState('usuarios');

  // Toasts
  const [toasts, setToasts] = React.useState([]);
  const toast = (type, message) => {
    const id = Date.now() + Math.random();
    setToasts(t => [...t, { id, type, message }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 4000);
  };

  // Modal state
  const [modal, setModal] = React.useState(null); // {type, ctx}
  const closeModal = () => setModal(null);

  // ── Derived ──
  const filtered = React.useMemo(() => {
    if (!search) return workspaces;
    return workspaces.filter(w => w.name.toLowerCase().includes(search.toLowerCase()));
  }, [workspaces, search]);

  const totalGroups = workspaces.reduce((a, w) => a + w.groups.length, 0);

  const availableForAdd = ALL_WORKSPACES_AVAILABLE.filter(w => !workspaces.find(ws => ws.name === w.name));

  // ── Handlers ──
  const toggleSelect = (id) => setSelectedIds(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
  const toggleSelectAll = () => {
    const allIds = filtered.map(w => w.id);
    const allSel = allIds.every(id => selectedIds.includes(id));
    setSelectedIds(allSel ? [] : allIds);
  };
  const clearSelection = () => setSelectedIds([]);

  const toggleExpand = (id) => setWorkspaces(ws => ws.map(w => w.id === id ? { ...w, isExpanded: !w.isExpanded } : w));

  // Single workspace actions
  const handleRemoveAccess = (ws) => setModal({ type: 'removeAccess', ctx: ws });
  const handleAddGroup = (ws) => setModal({ type: 'addGroup', ctx: ws });
  const handleRemoveGroup = (ws, g) => setModal({ type: 'removeGroup', ctx: { workspaceId: ws.id, workspaceName: ws.name, groupName: g.name, groupType: g.type } });
  const handleManageGroups = (ws) => setModal({ type: 'manageGroups', ctx: ws });

  // User-level actions
  const handlePromote = () => setModal({ type: 'promote' });
  const handleForceLogout = () => setModal({ type: 'forceLogout' });
  const handleDelete = () => setModal({ type: 'deleteUser' });
  const handleAddWorkspace = () => setModal({ type: 'addWorkspace' });

  // Bulk actions
  const handleBulkRemoveAccess = () => setModal({ type: 'bulkRemoveAccess' });
  const handleBulkAddGroup = () => setModal({ type: 'bulkAddGroup' });

  // Confirmations
  const confirmRemoveAccess = () => {
    const ws = modal.ctx;
    setWorkspaces(prev => prev.filter(w => w.id !== ws.id));
    closeModal(); toast('success', `Acesso a ${ws.name} removido`);
  };
  const confirmPromote = () => { closeModal(); toast('success', `${MOCK_USER.name} promovido(a) a Super Admin`); };
  const confirmForceLogout = () => { closeModal(); toast('warning', 'Todas as sessões foram encerradas'); };
  const confirmDelete = () => { closeModal(); toast('error', `Usuário deletado permanentemente`); };
  const confirmAddWorkspace = (wsId) => {
    const ws = ALL_WORKSPACES_AVAILABLE.find(w => w.id === wsId);
    if (!ws) return closeModal();
    setWorkspaces(prev => [...prev, { id: ws.id, name: ws.name, stats: 'novo acesso · adicionado agora', groups: [{ name: 'Members', type: 'default' }], permissions: ['flows.read'], isExpanded: true }]);
    closeModal(); toast('success', `Acesso a ${ws.name} concedido`);
  };
  const confirmAddGroup = (groupNames) => {
    const ws = modal.ctx;
    setWorkspaces(prev => prev.map(w => {
      if (w.id !== ws.id) return w;
      const newGroups = groupNames.map(name => ALL_GROUPS.find(g => g.name === name)).filter(Boolean);
      return { ...w, groups: [...w.groups, ...newGroups.filter(g => !w.groups.find(eg => eg.name === g.name))] };
    }));
    closeModal(); toast('success', `${groupNames.length} grupo(s) adicionado(s) em ${ws.name}`);
  };
  const confirmRemoveGroup = () => {
    const { workspaceId, groupName } = modal.ctx;
    setWorkspaces(prev => prev.map(w => w.id === workspaceId ? { ...w, groups: w.groups.filter(g => g.name !== groupName) } : w));
    closeModal(); toast('success', `Removido do grupo ${groupName}`);
  };
  const confirmBulkRemoveAccess = () => {
    const ids = selectedIds.slice();
    setWorkspaces(prev => prev.filter(w => !ids.includes(w.id)));
    clearSelection(); closeModal();
    toast('success', `Acesso removido de ${ids.length} workspace${ids.length === 1 ? '' : 's'}`);
  };
  const confirmBulkAddGroup = (groupName) => {
    const group = ALL_GROUPS.find(g => g.name === groupName);
    const ids = selectedIds.slice();
    setWorkspaces(prev => prev.map(w => {
      if (!ids.includes(w.id)) return w;
      if (w.groups.find(g => g.name === groupName)) return w;
      return { ...w, groups: [...w.groups, { name: group.name, type: group.type }] };
    }));
    closeModal();
    toast('success', `Grupo "${groupName}" adicionado em ${ids.length} workspace${ids.length === 1 ? '' : 's'}`);
  };

  // Manage groups (toggle add/remove inline)
  const manageAddGroup = (g) => {
    const ws = modal.ctx;
    setWorkspaces(prev => prev.map(w => w.id === ws.id ? { ...w, groups: [...w.groups, { name: g.name, type: g.type }] } : w));
    setModal({ type: 'manageGroups', ctx: { ...ws, groups: [...ws.groups, { name: g.name, type: g.type }] } });
    toast('success', `${g.name} adicionado em ${ws.name}`);
  };
  const manageRemoveGroup = (g) => {
    const ws = modal.ctx;
    setWorkspaces(prev => prev.map(w => w.id === ws.id ? { ...w, groups: w.groups.filter(x => x.name !== g.name) } : w));
    setModal({ type: 'manageGroups', ctx: { ...ws, groups: ws.groups.filter(x => x.name !== g.name) } });
    toast('success', `${g.name} removido de ${ws.name}`);
  };

  const selectedWorkspaces = workspaces.filter(w => selectedIds.includes(w.id));
  const availableGroupsForCtx = (ws) => ALL_GROUPS.filter(g => !ws.groups.find(eg => eg.name === g.name));

  // Empty/error variant via localStorage tweak
  const [variant, setVariant] = React.useState(localStorage.getItem('sa-variant') || 'default');
  const applyVariant = (v) => { setVariant(v); localStorage.setItem('sa-variant', v); if (v === 'empty') setWorkspaces([]); else if (v === 'default') setWorkspaces(INITIAL_WORKSPACES); };

  return (
    <div style={{ minHeight: '100vh', background: '#F9FAFB' }} data-screen-label="Super Admin · Usuário">
      <TopBar />
      <SASidebar activeScreen={activeScreen} onNavigate={setActiveScreen} />

      <main style={{ marginLeft: 200, paddingTop: 40, padding: '52px 24px 24px 224px', maxWidth: '100%' }}>
        {/* Page header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#6B7280', marginBottom: 4 }}>
              <span>Admin</span>
              <PhIcon d={I.caretRight} size={11} />
              <span>Usuários</span>
              <PhIcon d={I.caretRight} size={11} />
              <span style={{ fontFamily: 'Roboto Mono, monospace', color: '#374151' }}>{MOCK_USER.email}</span>
            </div>
            <h1 style={{ fontSize: 20, fontWeight: 700, color: '#111827', margin: 0 }}>Gestão de acessos</h1>
            <div style={{ fontSize: 13, color: '#6B7280', marginTop: 2 }}>
              Gerencie workspaces, grupos e ações administrativas para este usuário
            </div>
          </div>
          {/* Variant switcher (for prototype demo) */}
          <div style={{ display: 'flex', gap: 4, padding: 3, background: 'white', border: '1px solid #E5E7EB', borderRadius: 6 }}>
            {['default', 'empty'].map(v => (
              <button key={v} onClick={() => applyVariant(v)}
                style={{ padding: '4px 10px', fontSize: 11, fontWeight: 500, border: 'none', borderRadius: 4, cursor: 'pointer', background: variant === v ? PRIMARY : 'transparent', color: variant === v ? 'white' : '#6B7280', fontFamily: 'Inter,sans-serif' }}>
                {v === 'default' ? 'Com dados' : 'Vazio'}
              </button>
            ))}
          </div>
        </div>

        {/* Profile + Session grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 16, marginBottom: 16 }}>
          <UserProfile
            user={MOCK_USER}
            totalWorkspaces={workspaces.length}
            totalGroups={totalGroups}
            onPromote={handlePromote}
            onForceLogout={handleForceLogout}
            onDelete={handleDelete}
          />
          <SessionCard />
        </div>

        {/* Workspaces */}
        <WorkspaceList
          workspaces={filtered}
          selectedIds={selectedIds}
          onToggleSelect={toggleSelect}
          onToggleSelectAll={toggleSelectAll}
          onClearSelection={clearSelection}
          onToggleExpand={toggleExpand}
          onRemoveAccess={handleRemoveAccess}
          onAddGroup={handleAddGroup}
          onRemoveGroup={handleRemoveGroup}
          onManageGroups={handleManageGroups}
          onAddWorkspace={handleAddWorkspace}
          onBulkRemoveAccess={handleBulkRemoveAccess}
          onBulkAddGroup={handleBulkAddGroup}
          search={search}
          onSearch={setSearch}
        />
      </main>

      {/* Modals */}
      {modal?.type === 'addWorkspace' && (
        <AddWorkspaceModal available={availableForAdd} onClose={closeModal} onConfirm={confirmAddWorkspace} />
      )}
      {modal?.type === 'removeAccess' && (
        <RemoveAccessModal workspace={modal.ctx} onClose={closeModal} onConfirm={confirmRemoveAccess} />
      )}
      {modal?.type === 'promote' && (
        <PromoteModal user={MOCK_USER} onClose={closeModal} onConfirm={confirmPromote} />
      )}
      {modal?.type === 'forceLogout' && (
        <ForceLogoutModal user={MOCK_USER} onClose={closeModal} onConfirm={confirmForceLogout} />
      )}
      {modal?.type === 'deleteUser' && (
        <DeleteUserModal user={MOCK_USER} onClose={closeModal} onConfirm={confirmDelete} />
      )}
      {modal?.type === 'addGroup' && (
        <AddGroupModal workspace={modal.ctx} available={availableGroupsForCtx(modal.ctx)} onClose={closeModal} onConfirm={confirmAddGroup} />
      )}
      {modal?.type === 'removeGroup' && (
        <RemoveGroupModal context={modal.ctx} onClose={closeModal} onConfirm={confirmRemoveGroup} />
      )}
      {modal?.type === 'manageGroups' && (
        <ManageGroupsModal workspace={modal.ctx} allGroups={ALL_GROUPS} onClose={closeModal} onAdd={manageAddGroup} onRemove={manageRemoveGroup} />
      )}
      {modal?.type === 'bulkRemoveAccess' && (
        <BulkRemoveAccessModal workspaces={selectedWorkspaces} onClose={closeModal} onConfirm={confirmBulkRemoveAccess} />
      )}
      {modal?.type === 'bulkAddGroup' && (
        <BulkAddGroupModal workspaces={selectedWorkspaces} available={ALL_GROUPS} onClose={closeModal} onConfirm={confirmBulkAddGroup} />
      )}

      <ToastContainer toasts={toasts} onDismiss={(id) => setToasts(t => t.filter(x => x.id !== id))} />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
