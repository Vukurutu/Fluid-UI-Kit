// Fluid Console — Usuários Screen

function UsuariosScreen() {
  const [search, setSearch] = React.useState('');
  const [tab, setTab] = React.useState('members');

  const users = [
    { name: 'Ana Costa',      email: 'ana.costa@empresa.io',    role: 'Admin',    group: 'Administradores', status: 'active',   statusLabel: 'Ativo',   last: '14/04/2026' },
    { name: 'Bruno Martins',  email: 'b.martins@empresa.io',    role: 'Developer',group: 'Equipe Dev',      status: 'active',   statusLabel: 'Ativo',   last: '13/04/2026' },
    { name: 'Carla Souza',    email: 'carla.s@empresa.io',      role: 'Operator', group: 'Equipe Ops',      status: 'active',   statusLabel: 'Ativo',   last: '12/04/2026' },
    { name: 'Diego Ferreira', email: 'd.ferreira@empresa.io',   role: 'Viewer',   group: 'Auditoria',       status: 'active',   statusLabel: 'Ativo',   last: '10/04/2026' },
    { name: 'Elena Ramos',    email: 'elena.r@empresa.io',      role: 'Developer',group: 'Equipe Dev',      status: 'inactive', statusLabel: 'Inativo', last: '01/03/2026' },
    { name: 'Felipe Nunes',   email: 'f.nunes@empresa.io',      role: 'Operator', group: 'Suporte Nível 2', status: 'inactive', statusLabel: 'Inativo', last: '28/02/2026' },
  ];

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    { key: 'name',   label: 'Nome', render: (v, row) => (
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: '#334155', flexShrink: 0 }}>
          {v.split(' ').map(n => n[0]).join('')}
        </div>
        <div>
          <div style={{ fontWeight: 500 }}>{v}</div>
          <div style={{ fontSize: 12, color: '#6B7280' }}>{row.email}</div>
        </div>
      </div>
    )},
    { key: 'status', label: 'Status',  render: (v, row) => <Badge status={v} label={row.statusLabel} /> },
    { key: 'role',   label: 'Perfil',  tdStyle: { color: '#374151' } },
    { key: 'group',  label: 'Grupo',   tdStyle: { color: '#6B7280' } },
    { key: 'last',   label: 'Último acesso', tdStyle: { color: '#6B7280' } },
    { key: '_actions', label: '', render: () => (
      <div style={{ display: 'flex', gap: 4 }}>
        <Btn variant="ghost" size="sm">Editar</Btn>
      </div>
    )},
  ];

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 700, color: '#111827' }}>Usuários</h1>
          <p style={{ fontSize: 14, color: '#6B7280', marginTop: 2 }}>Gerencie membros e permissões do workspace</p>
        </div>
        <Btn variant="primary">+ Convidar membro</Btn>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', borderBottom: '1px solid #E5E7EB', marginBottom: 16 }}>
        {[['members','Membros'],['roles','Perfis'],['groups','Grupos']].map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)} style={{
            padding: '9px 16px', background: 'none', border: 'none', cursor: 'pointer',
            fontFamily: 'Inter,sans-serif', fontSize: 14,
            fontWeight: tab === id ? 500 : 400,
            color: tab === id ? '#111827' : '#6B7280',
            borderBottom: `2px solid ${tab === id ? '#114B6B' : 'transparent'}`,
            marginBottom: -1,
          }}>{label}</button>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 10, marginBottom: 16, alignItems: 'center' }}>
        <input
          placeholder="Buscar por nome ou email…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ height: 38, padding: '0 12px', border: '1px solid #D1D5DB', borderRadius: 6, fontSize: 14, color: '#1F2937', outline: 'none', fontFamily: 'Inter,sans-serif', width: 260 }}
        />
        <span style={{ marginLeft: 'auto', fontSize: 12, color: '#9CA3AF' }}>{filtered.length} usuários</span>
      </div>

      {tab === 'members' && <Table columns={columns} rows={filtered} />}
      {tab === 'roles' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
          {['Super Admin','Admin','Developer','Operator','Viewer'].map(role => (
            <Card key={role}>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 6 }}>{role}</div>
              <div style={{ fontSize: 12, color: '#6B7280', lineHeight: 1.5 }}>
                {{ 'Super Admin': 'Acesso total ao workspace, incluindo configurações e billing.', Admin: 'Gerencia usuários, grupos e configurações do workspace.', Developer: 'Cria e edita fluxos e flowkits.', Operator: 'Ativa e monitora fluxos e execuções.', Viewer: 'Somente leitura em todos os recursos.' }[role]}
              </div>
            </Card>
          ))}
        </div>
      )}
      {tab === 'groups' && (
        <EmptyState icon="▤" title="Gerencie grupos na seção Grupos" desc="Use o menu lateral para acessar o gerenciamento completo de grupos e permissões." action={<Btn variant="primary">Ir para Grupos</Btn>} />
      )}
    </div>
  );
}

Object.assign(window, { UsuariosScreen });
