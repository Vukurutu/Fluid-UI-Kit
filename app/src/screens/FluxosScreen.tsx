import { useState } from 'react';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Table } from '../components/ui/Table';
import type { Column } from '../components/ui/Table';
import { MagnifyingGlass, Plus, Funnel } from '@phosphor-icons/react';

interface FluxoRow {
  name: string;
  status: 'published' | 'error' | 'draft' | 'inactive';
  statusLabel: string;
  connector: string;
  executions: number;
  updated: string;
}

const ALL_FLOWS: FluxoRow[] = [
  { name: 'Omie → ERP Sync',    status: 'published', statusLabel: 'Publicado', connector: 'Omie',    executions: 1284, updated: '14/04/2026' },
  { name: 'Bling Pedidos',      status: 'published', statusLabel: 'Publicado', connector: 'Bling',   executions:  843, updated: '13/04/2026' },
  { name: 'NFe Emissão Auto',   status: 'error',     statusLabel: 'Com falha', connector: 'SEFAZ',   executions:  321, updated: '12/04/2026' },
  { name: 'AWS S3 Backup',      status: 'published', statusLabel: 'Publicado', connector: 'AWS S3',  executions: 2190, updated: '14/04/2026' },
  { name: 'Shopify Connector',  status: 'published', statusLabel: 'Publicado', connector: 'Shopify', executions:  567, updated: '11/04/2026' },
  { name: 'Rascunho CRM Sync',  status: 'draft',     statusLabel: 'Rascunho',  connector: '—',       executions:    0, updated: '10/04/2026' },
  { name: 'Old Legacy Flow',    status: 'inactive',  statusLabel: 'Inativo',   connector: 'Custom',  executions:   12, updated: '01/03/2026' },
];

const STATUS_FILTERS = ['Todos', 'Publicado', 'Com falha', 'Rascunho', 'Inativo'] as const;

export function FluxosScreen() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<string>('Todos');

  const visible = ALL_FLOWS.filter((f) => {
    const matchSearch = f.name.toLowerCase().includes(search.toLowerCase()) ||
      f.connector.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'Todos' || f.statusLabel === filter;
    return matchSearch && matchFilter;
  });

  const columns: Column<FluxoRow>[] = [
    { key: 'name',       label: 'Nome',     render: (v) => <span style={{ fontWeight: 500 }}>{v as string}</span> },
    { key: 'status',     label: 'Status',   render: (_, row) => <Badge status={row.status} label={row.statusLabel} /> },
    { key: 'connector',  label: 'Conector', tdStyle: { color: '#6B7280' } },
    { key: 'executions', label: 'Execuções', tdStyle: { fontWeight: 500 } },
    { key: 'updated',    label: 'Atualizado', tdStyle: { color: '#6B7280' } },
    {
      key: '_actions', label: '',
      render: () => <Button variant="ghost" size="sm">Editar</Button>,
    },
  ];

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 700, color: '#111827' }}>Fluxos</h1>
          <p style={{ fontSize: 14, color: '#6B7280', marginTop: 2 }}>
            {ALL_FLOWS.length} fluxos no workspace
          </p>
        </div>
        <Button variant="secondary" size="sm">
          <Plus size={14} weight="bold" /> Novo Fluxo
        </Button>
      </div>

      {/* Toolbar */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16, alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1, maxWidth: 320 }}>
          <MagnifyingGlass
            size={14}
            style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }}
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por nome ou conector"
            style={{
              width: '100%', height: 36, paddingLeft: 32, paddingRight: 12,
              border: '1px solid #D1D5DB', borderRadius: 6, fontSize: 13,
              fontFamily: 'Inter, sans-serif', color: '#374151', outline: 'none',
            }}
          />
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          {STATUS_FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                height: 32, padding: '0 12px', borderRadius: 6, fontSize: 12,
                fontWeight: filter === f ? 600 : 400,
                background: filter === f ? '#114B6B' : 'white',
                color: filter === f ? 'white' : '#374151',
                border: `1px solid ${filter === f ? '#114B6B' : '#D1D5DB'}`,
                cursor: 'pointer', fontFamily: 'Inter, sans-serif',
              }}
            >
              {f}
            </button>
          ))}
        </div>
        <Button variant="outline" size="sm">
          <Funnel size={12} /> Filtrar
        </Button>
      </div>

      <Table columns={columns} rows={visible} />
      {visible.length === 0 && (
        <div style={{ padding: '40px 0', textAlign: 'center', color: '#9CA3AF', fontSize: 14 }}>
          Nenhum fluxo encontrado para "{search}"
        </div>
      )}
    </div>
  );
}
