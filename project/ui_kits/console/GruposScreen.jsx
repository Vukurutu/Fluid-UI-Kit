// Fluid Console — Grupos Screen

function GruposScreen() {
  const [showCreate, setShowCreate] = React.useState(false);
  const [selected, setSelected] = React.useState(null);

  const grupos = [
    { name: 'Administradores', members: 4,  roles: 'Super Admin, Admin', status: 'active', statusLabel: 'Ativo', updated: '10/04/2026' },
    { name: 'Equipe Dev',      members: 12, roles: 'Developer, Viewer',  status: 'active', statusLabel: 'Ativo', updated: '12/04/2026' },
    { name: 'Equipe Ops',      members: 7,  roles: 'Operator, Viewer',   status: 'active', statusLabel: 'Ativo', updated: '08/04/2026' },
    { name: 'Auditoria',       members: 3,  roles: 'Viewer',             status: 'active', statusLabel: 'Ativo', updated: '05/04/2026' },
    { name: 'Suporte Nível 2', members: 5,  roles: 'Operator',           status: 'inactive', statusLabel: 'Inativo', updated: '01/03/2026' },
  ];

  const columns = [
    { key: 'name',    label: 'Grupo',    render: v => <span style={{ fontWeight: 500 }}>{v}</span> },
    { key: 'status',  label: 'Status',   render: (v, row) => <Badge status={v} label={row.statusLabel} /> },
    { key: 'members', label: 'Membros',  tdStyle: { fontWeight: 500 } },
    { key: 'roles',   label: 'Perfis',   tdStyle: { color: '#6B7280', fontSize: 13 } },
    { key: 'updated', label: 'Atualizado', tdStyle: { color: '#6B7280' } },
    { key: '_actions', label: '',
      render: (_, row) => (
        <div style={{ display: 'flex', gap: 4 }}>
          <Btn variant="ghost" size="sm" onClick={() => setSelected(row)}>Detalhes</Btn>
        </div>
      )
    },
  ];

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 700, color: '#111827' }}>Grupos</h1>
          <p style={{ fontSize: 14, color: '#6B7280', marginTop: 2 }}>Gerencie grupos de acesso e permissões</p>
        </div>
        <Btn variant="primary" onClick={() => setShowCreate(true)}>+ Criar Grupo</Btn>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginBottom: 24 }}>
        <MetricCard title="Total de grupos"   value={grupos.length}                              color="#114B6B" />
        <MetricCard title="Grupos ativos"     value={grupos.filter(g=>g.status==='active').length} color="#059669" />
        <MetricCard title="Total de membros"  value={grupos.reduce((a,g)=>a+g.members,0)}        color="#374151" />
      </div>

      <Table columns={columns} rows={grupos} onRowClick={setSelected} />

      {showCreate && <CreateGrupoModal onClose={() => setShowCreate(false)} />}
      {selected && <GrupoDetailDrawer grupo={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}

function CreateGrupoModal({ onClose }) {
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={onClose}>
      <div style={{ background: 'white', borderRadius: 8, padding: 24, maxWidth: 480, width: '90vw', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' }} onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, paddingBottom: 16, borderBottom: '1px solid #E5E7EB' }}>
          <span style={{ fontSize: 16, fontWeight: 600, color: '#111827' }}>Criar Grupo</span>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6B7280', fontSize: 16 }}>✕</button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 20 }}>
          {[['Nome do grupo','Ex: Equipe de Operações'],['Descrição','Descreva as responsabilidades do grupo…']].map(([label, ph]) => (
            <div key={label} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <label style={{ fontSize: 12, fontWeight: 500, color: '#4B5563' }}>{label}</label>
              <input placeholder={ph} style={{ height: 38, padding: '0 12px', border: '1px solid #D1D5DB', borderRadius: 6, fontSize: 14, fontFamily: 'Inter,sans-serif', outline: 'none' }} />
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
          <Btn variant="outline" onClick={onClose}>Cancelar</Btn>
          <Btn variant="primary">Criar Grupo</Btn>
        </div>
      </div>
    </div>
  );
}

function GrupoDetailDrawer({ grupo, onClose }) {
  const [tab, setTab] = React.useState('info');
  const tabs = [{ id: 'info', label: 'Informações' }, { id: 'membros', label: 'Membros' }, { id: 'roles', label: 'Permissões' }];
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 40 }} onClick={onClose}>
      <div style={{
        position: 'absolute', right: 0, top: 0, bottom: 0, width: 380,
        background: 'white', borderLeft: '1px solid #E5E7EB',
        boxShadow: '-4px 0 16px rgba(0,0,0,0.08)',
        display: 'flex', flexDirection: 'column',
      }} onClick={e => e.stopPropagation()}>
        <div style={{ padding: '16px 16px 0', borderBottom: '1px solid #E5E7EB' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
            <div>
              <div style={{ fontSize: 16, fontWeight: 600, color: '#111827' }}>{grupo.name}</div>
              <div style={{ marginTop: 4 }}><Badge status={grupo.status} label={grupo.statusLabel} /></div>
            </div>
            <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6B7280', fontSize: 16 }}>✕</button>
          </div>
          <div style={{ display: 'flex', gap: 0 }}>
            {tabs.map(t => (
              <button key={t.id} onClick={() => setTab(t.id)} style={{
                padding: '8px 14px', background: 'none', border: 'none', cursor: 'pointer',
                fontSize: 14, fontFamily: 'Inter,sans-serif',
                fontWeight: tab === t.id ? 500 : 400,
                color: tab === t.id ? '#111827' : '#6B7280',
                borderBottom: `2px solid ${tab === t.id ? '#114B6B' : 'transparent'}`,
                marginBottom: -1,
              }}>{t.label}</button>
            ))}
          </div>
        </div>
        <div style={{ padding: 16, flex: 1, overflowY: 'auto' }}>
          {tab === 'info' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[['Membros', grupo.members],['Perfis', grupo.roles],['Última atualização', grupo.updated]].map(([label, val]) => (
                <div key={label}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#9CA3AF', textTransform: 'uppercase', marginBottom: 2 }}>{label}</div>
                  <div style={{ fontSize: 14, color: '#111827' }}>{val}</div>
                </div>
              ))}
            </div>
          )}
          {tab === 'membros' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {Array.from({ length: grupo.members }).map((_, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: '1px solid #F3F4F6' }}>
                  <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: '#334155' }}>
                    {String.fromCharCode(65 + i)}{String.fromCharCode(66 + i)}
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 500, color: '#111827' }}>Membro {i + 1}</div>
                    <div style={{ fontSize: 12, color: '#6B7280' }}>membro{i+1}@empresa.io</div>
                  </div>
                </div>
              ))}
            </div>
          )}
          {tab === 'roles' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {grupo.roles.split(', ').map(role => (
                <div key={role} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 12px', border: '1px solid #E5E7EB', borderRadius: 6 }}>
                  <span style={{ fontSize: 14, fontWeight: 500, color: '#111827' }}>{role}</span>
                  <Badge status="blue" label="Ativo" />
                </div>
              ))}
            </div>
          )}
        </div>
        <div style={{ padding: 16, borderTop: '1px solid #E5E7EB', display: 'flex', gap: 8 }}>
          <Btn variant="outline">Editar</Btn>
          <Btn variant="danger">Excluir</Btn>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { GruposScreen });
