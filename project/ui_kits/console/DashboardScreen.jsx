// Fluid Console — Dashboard Screen

function DashboardScreen() {
  const executions = [
    { name: 'Omie → ERP Sync', status: 'success', statusLabel: 'Sucesso', time: '14/04 09:32', duration: '1.2s', id: 'exec_01HXY9KW2B' },
    { name: 'Bling Pedidos v2', status: 'warning', statusLabel: 'Processando', time: '14/04 09:28', duration: '—', id: 'exec_01HXW8JV1A' },
    { name: 'NFe Emissão Auto', status: 'error', statusLabel: 'Falha', time: '14/04 08:15', duration: '0.3s', id: 'exec_01HXV7IU0Z' },
    { name: 'AWS S3 Backup', status: 'success', statusLabel: 'Sucesso', time: '14/04 08:00', duration: '4.7s', id: 'exec_01HXU6HT9Y' },
    { name: 'Shopify Orders', status: 'success', statusLabel: 'Sucesso', time: '13/04 23:45', duration: '0.8s', id: 'exec_01HXT5GS8X' },
  ];

  const columns = [
    { key: 'name',   label: 'Fluxo',     render: v => <span style={{ fontWeight: 500 }}>{v}</span> },
    { key: 'status', label: 'Status',    render: (v, row) => <Badge status={v} label={row.statusLabel} /> },
    { key: 'time',   label: 'Horário',   tdStyle: { color: '#6B7280' } },
    { key: 'duration', label: 'Duração', tdStyle: { color: '#6B7280' } },
    { key: 'id',     label: 'ID',        render: v => <span style={{ fontFamily: 'Roboto Mono,monospace', fontSize: 12, color: '#6B7280' }}>{v}</span> },
  ];

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, color: '#111827' }}>Dashboard</h1>
        <p style={{ fontSize: 14, color: '#6B7280', marginTop: 2 }}>Visão geral das execuções · Workspace Default</p>
      </div>

      {/* Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 24 }}>
        <MetricCard title="Execuções hoje"    value="1.247"  sub="↑ 12% vs. ontem"        color="#114B6B" />
        <MetricCard title="Taxa de sucesso"   value="98.3%"  sub="↑ 0.4pp vs. ontem"      color="#059669" />
        <MetricCard title="Em processamento"  value="3"      sub="tempo médio: 2.1s"       color="#F97316" />
        <MetricCard title="Falhas hoje"       value="21"     sub="↓ 5 vs. ontem"           color="#DC2626" />
      </div>

      {/* Executions table */}
      <Card style={{ padding: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderBottom: '1px solid #E5E7EB' }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: '#111827' }}>Execuções recentes</span>
          <Btn variant="ghost" size="sm">Ver todas →</Btn>
        </div>
        <Table columns={columns} rows={executions} />
      </Card>
    </div>
  );
}

Object.assign(window, { DashboardScreen });
