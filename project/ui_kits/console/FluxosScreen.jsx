// Fluid Console — Fluxos Screen

function FluxosScreen() {
  const [search, setSearch] = React.useState('');
  const [filterStatus, setFilterStatus] = React.useState('todos');

  const allFlows = [
    { name: 'Omie → ERP Sync',    status: 'published', statusLabel: 'Publicado', connector: 'Omie API',   execucoes: 847,  updated: '12/04/2026' },
    { name: 'Bling Pedidos v2',   status: 'warning',   statusLabel: 'Processando',connector: 'Bling',    execucoes: 312,  updated: '14/04/2026' },
    { name: 'NFe Emissão Auto',   status: 'error',     statusLabel: 'Falha',      connector: 'NFe',      execucoes: 1204, updated: '13/04/2026' },
    { name: 'AWS S3 Backup',      status: 'published', statusLabel: 'Publicado',  connector: 'AWS S3',   execucoes: 2041, updated: '10/04/2026' },
    { name: 'Shopify Orders',     status: 'published', statusLabel: 'Publicado',  connector: 'Shopify',  execucoes: 503,  updated: '14/04/2026' },
    { name: 'Webhook Receiver',   status: 'draft',     statusLabel: 'Rascunho',   connector: 'HTTP',     execucoes: 0,    updated: '09/04/2026' },
    { name: 'GraphQL Sync',       status: 'inactive',  statusLabel: 'Inativo',    connector: 'GraphQL',  execucoes: 88,   updated: '01/04/2026' },
  ];

  const filtered = allFlows.filter(f => {
    const matchName = f.name.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'todos' || f.status === filterStatus;
    return matchName && matchStatus;
  });

  const columns = [
    { key: 'name',       label: 'Nome',        render: v => <span style={{ fontWeight: 500 }}>{v}</span> },
    { key: 'status',     label: 'Status',      render: (v, row) => <Badge status={v} label={row.statusLabel} /> },
    { key: 'connector',  label: 'Conector',    tdStyle: { color: '#6B7280' } },
    { key: 'execucoes',  label: 'Execuções',   tdStyle: { color: '#374151', fontWeight: 500 } },
    { key: 'updated',    label: 'Atualizado',  tdStyle: { color: '#6B7280' } },
    { key: '_actions',   label: '',
      render: (_, row) => (
        <div style={{ display: 'flex', gap: 4 }}>
          <Btn variant="ghost" size="sm">Editar</Btn>
        </div>
      )
    },
  ];

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 700, color: '#111827' }}>Fluxos</h1>
          <p style={{ fontSize: 14, color: '#6B7280', marginTop: 2 }}>Gerencie e monitore seus fluxos de integração</p>
        </div>
        <Btn variant="primary">+ Novo Fluxo</Btn>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 16, alignItems: 'center' }}>
        <input
          placeholder="Buscar por nome…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            height: 38, padding: '0 12px', border: '1px solid #D1D5DB',
            borderRadius: 6, fontSize: 14, color: '#1F2937', outline: 'none',
            fontFamily: 'Inter,sans-serif', width: 220,
          }}
        />
        {['todos','published','error','draft','inactive'].map(s => (
          <button key={s} onClick={() => setFilterStatus(s)} style={{
            height: 34, padding: '0 12px', borderRadius: 6, fontSize: 13,
            fontFamily: 'Inter,sans-serif', cursor: 'pointer', transition: 'all .15s',
            fontWeight: filterStatus === s ? 600 : 400,
            background: filterStatus === s ? 'rgba(17,75,107,0.08)' : 'transparent',
            color: filterStatus === s ? '#114B6B' : '#6B7280',
            border: filterStatus === s ? '1px solid rgba(17,75,107,0.2)' : '1px solid transparent',
          }}>
            {{ todos: 'Todos', published: 'Publicado', error: 'Com falha', draft: 'Rascunho', inactive: 'Inativo' }[s]}
          </button>
        ))}
        <span style={{ marginLeft: 'auto', fontSize: 12, color: '#9CA3AF' }}>{filtered.length} fluxos</span>
      </div>

      <Table columns={columns} rows={filtered} />
    </div>
  );
}

Object.assign(window, { FluxosScreen });
