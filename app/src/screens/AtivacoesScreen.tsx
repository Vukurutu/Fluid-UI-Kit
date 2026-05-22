import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Table } from '../components/ui/Table';
import type { Column } from '../components/ui/Table';

interface AtivacaoRow {
  flowkit: string;
  customer: string;
  status: 'active' | 'error' | 'inactive';
  statusLabel: string;
  flows: number;
  since: string;
}

const ROWS: AtivacaoRow[] = [
  { flowkit: 'Omie Integration Suite', customer: 'Acme Corp',   status: 'active',   statusLabel: 'Ativo',   flows: 8,  since: '01/03/2026' },
  { flowkit: 'Bling Ecommerce Kit',    customer: 'Beta Ltda',   status: 'active',   statusLabel: 'Ativo',   flows: 5,  since: '15/03/2026' },
  { flowkit: 'NFe Fiscal Automation',  customer: 'Gama SA',     status: 'error',    statusLabel: 'Falha',   flows: 3,  since: '20/02/2026' },
  { flowkit: 'AWS Data Pipeline',      customer: 'Delta Inc',   status: 'active',   statusLabel: 'Ativo',   flows: 12, since: '10/01/2026' },
  { flowkit: 'Shopify Connector',      customer: 'Epsilon ME',  status: 'inactive', statusLabel: 'Inativo', flows: 4,  since: '05/04/2026' },
];

const COLUMNS: Column<AtivacaoRow>[] = [
  { key: 'flowkit',   label: 'Flowkit',   render: (v) => <span style={{ fontWeight: 500 }}>{v as string}</span> },
  { key: 'customer',  label: 'Customer',  tdStyle: { color: '#6B7280' } },
  { key: 'status',    label: 'Status',    render: (_, row) => <Badge status={row.status} label={row.statusLabel} /> },
  { key: 'flows',     label: 'Fluxos',    tdStyle: { fontWeight: 500 } },
  { key: 'since',     label: 'Desde',     tdStyle: { color: '#6B7280' } },
  { key: '_actions',  label: '',          render: () => <Button variant="ghost" size="sm">Desativar</Button> },
];

export function AtivacoesScreen() {
  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, color: '#111827' }}>Ativações</h1>
        <p style={{ fontSize: 14, color: '#6B7280', marginTop: 2 }}>Flowkits ativados por customers</p>
      </div>
      <Table columns={COLUMNS} rows={ROWS} />
    </div>
  );
}
