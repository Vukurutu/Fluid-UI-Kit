import { MetricCard } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Table } from '../components/ui/Table';
import type { Column } from '../components/ui/Table';

interface ExecutionRow {
  name: string;
  status: 'success' | 'warning' | 'error';
  statusLabel: string;
  time: string;
  duration: string;
  id: string;
}

const ROWS: ExecutionRow[] = [
  { name: 'Omie → ERP Sync',   status: 'success', statusLabel: 'Sucesso',      time: 'há 2 min',   duration: '1.2s',  id: 'exec_01HXY9NK4V' },
  { name: 'Bling Pedidos',     status: 'warning', statusLabel: 'Processando',  time: 'há 5 min',   duration: '—',     id: 'exec_01HXW8MJ3R' },
  { name: 'NFe Emissão Auto',  status: 'error',   statusLabel: 'Falha',        time: 'há 12 min',  duration: '0.8s',  id: 'exec_01HXV7LI2Q' },
  { name: 'AWS S3 Backup',     status: 'success', statusLabel: 'Sucesso',      time: 'há 18 min',  duration: '3.4s',  id: 'exec_01HXU6KH1P' },
  { name: 'Shopify Connector', status: 'success', statusLabel: 'Sucesso',      time: 'há 31 min',  duration: '0.9s',  id: 'exec_01HXT5JG0O' },
];

const COLUMNS: Column<ExecutionRow>[] = [
  { key: 'name',     label: 'Fluxo',  render: (v) => <span style={{ fontWeight: 500 }}>{v as string}</span> },
  { key: 'status',   label: 'Status', render: (_, row) => <Badge status={row.status} label={row.statusLabel} /> },
  { key: 'time',     label: 'Há quanto tempo', tdStyle: { color: '#6B7280' } },
  { key: 'duration', label: 'Duração', tdStyle: { fontFamily: 'Roboto Mono, monospace', fontSize: 12, color: '#6B7280' } },
  { key: 'id',       label: 'ID',     tdStyle: { fontFamily: 'Roboto Mono, monospace', fontSize: 12, color: '#9CA3AF' } },
];

export function DashboardScreen() {
  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, color: '#111827' }}>Dashboard</h1>
        <p style={{ fontSize: 14, color: '#6B7280', marginTop: 2 }}>
          Workspace Default · visão geral do sistema
        </p>
      </div>

      <div style={{ display: 'flex', gap: 16, marginBottom: 24 }}>
        <MetricCard title="Execuções hoje"   value="1.247" sub="+12% vs. ontem" color="#111827" />
        <MetricCard title="Taxa de sucesso"  value="98.3%" sub="últimas 24h"    color="#059669" />
        <MetricCard title="Em processamento" value="3"     sub="agora"          color="#F97316" />
        <MetricCard title="Falhas hoje"      value="21"    sub="-3 vs. ontem"   color="#DC2626" />
      </div>

      <div style={{ fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 10 }}>
        Execuções recentes
      </div>
      <Table columns={COLUMNS} rows={ROWS} />
    </div>
  );
}
