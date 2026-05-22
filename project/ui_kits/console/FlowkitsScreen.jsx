// Fluid Console — Flowkits Screen

function FlowkitsScreen() {
  const [search, setSearch] = React.useState('');
  const [showModal, setShowModal] = React.useState(false);

  const flowkits = [
    { name: 'Omie Integration Suite', version: 'v2.4.1', status: 'active', statusLabel: 'Ativo', flows: 8, activations: 124, owner: 'Equipe Dev', updated: '12/04/2026' },
    { name: 'Bling Ecommerce Kit',    version: 'v1.2.0', status: 'active', statusLabel: 'Ativo', flows: 5, activations: 67,  owner: 'Equipe Ops', updated: '10/04/2026' },
    { name: 'NFe Fiscal Automation',  version: 'v3.0.0', status: 'error',  statusLabel: 'Falha', flows: 3, activations: 89,  owner: 'Equipe Dev', updated: '13/04/2026' },
    { name: 'AWS Data Pipeline',      version: 'v1.0.3', status: 'active', statusLabel: 'Ativo', flows: 12, activations: 203, owner: 'Infra',     updated: '08/04/2026' },
    { name: 'Shopify Connector',      version: 'v2.1.0', status: 'draft',  statusLabel: 'Rascunho', flows: 4, activations: 0, owner: 'Equipe Dev', updated: '09/04/2026' },
  ];

  const filtered = flowkits.filter(f => f.name.toLowerCase().includes(search.toLowerCase()));

  const columns = [
    { key: 'name',    label: 'Nome',     render: (v, row) => (
      <div>
        <div style={{ fontWeight: 500 }}>{v}</div>
        <div style={{ fontSize: 11, color: '#9CA3AF', fontFamily: 'Roboto Mono,monospace', marginTop: 1 }}>{row.version}</div>
      </div>
    )},
    { key: 'status',      label: 'Status',    render: (v, row) => <Badge status={v} label={row.statusLabel} /> },
    { key: 'flows',       label: 'Fluxos',    tdStyle: { color: '#374151', fontWeight: 500 } },
    { key: 'activations', label: 'Ativações', tdStyle: { color: '#374151', fontWeight: 500 } },
    { key: 'owner',       label: 'Equipe',    tdStyle: { color: '#6B7280' } },
    { key: 'updated',     label: 'Atualizado',tdStyle: { color: '#6B7280' } },
    { key: '_actions',    label: '',
      render: () => (
        <div style={{ display: 'flex', gap: 4 }}>
          <Btn variant="ghost" size="sm">Ver</Btn>
          <Btn variant="outline" size="sm">Ativar</Btn>
        </div>
      )
    },
  ];

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 700, color: '#111827' }}>Flowkits</h1>
          <p style={{ fontSize: 14, color: '#6B7280', marginTop: 2 }}>Pacotes de integração reutilizáveis</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Btn variant="outline">Importar</Btn>
          <Btn variant="primary" onClick={() => setShowModal(true)}>+ Novo Flowkit</Btn>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
        <input
          placeholder="Buscar flowkit…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            height: 38, padding: '0 12px', border: '1px solid #D1D5DB',
            borderRadius: 6, fontSize: 14, color: '#1F2937', outline: 'none',
            fontFamily: 'Inter,sans-serif', width: 220,
          }}
        />
        <span style={{ marginLeft: 'auto', fontSize: 12, color: '#9CA3AF', alignSelf: 'center' }}>{filtered.length} flowkits</span>
      </div>

      <Table columns={columns} rows={filtered} />

      {showModal && (
        <CreateFlowkitModal onClose={() => setShowModal(false)} />
      )}
    </div>
  );
}

function CreateFlowkitModal({ onClose }) {
  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)',
      zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center',
    }} onClick={onClose}>
      <div style={{
        background: 'white', borderRadius: 8, padding: 24, maxWidth: 480, width: '90vw',
        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)',
      }} onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, paddingBottom: 16, borderBottom: '1px solid #E5E7EB' }}>
          <span style={{ fontSize: 16, fontWeight: 600, color: '#111827' }}>Criar Flowkit</span>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6B7280', fontSize: 16 }}>✕</button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 20 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <label style={{ fontSize: 12, fontWeight: 500, color: '#4B5563' }}>Nome do Flowkit</label>
            <input placeholder="Ex: Integração Omie Suite" style={{ height: 38, padding: '0 12px', border: '1px solid #D1D5DB', borderRadius: 6, fontSize: 14, fontFamily: 'Inter,sans-serif', outline: 'none' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <label style={{ fontSize: 12, fontWeight: 500, color: '#4B5563' }}>Descrição</label>
            <textarea placeholder="Descreva o propósito deste flowkit…" style={{ padding: '8px 12px', border: '1px solid #D1D5DB', borderRadius: 6, fontSize: 14, fontFamily: 'Inter,sans-serif', outline: 'none', resize: 'vertical', minHeight: 80 }} />
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
          <Btn variant="outline" onClick={onClose}>Cancelar</Btn>
          <Btn variant="primary">Criar Flowkit</Btn>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { FlowkitsScreen });
