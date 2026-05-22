import { useState } from 'react';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Table } from '../components/ui/Table';
import type { Column } from '../components/ui/Table';
import { Modal } from '../components/ui/Modal';
import { Input } from '../components/ui/Input';
import { Plus, MagnifyingGlass } from '@phosphor-icons/react';

interface FlowkitRow {
  name: string;
  version: string;
  status: 'published' | 'draft' | 'inactive';
  statusLabel: string;
  flows: number;
  activations: number;
  team: string;
  updated: string;
}

const FLOWKITS: FlowkitRow[] = [
  { name: 'Omie Integration Suite', version: 'v2.4.1', status: 'published', statusLabel: 'Publicado', flows: 8,  activations: 42, team: 'Core Team',     updated: '14/04/2026' },
  { name: 'Bling Ecommerce Kit',    version: 'v1.2.0', status: 'published', statusLabel: 'Publicado', flows: 5,  activations: 28, team: 'E-commerce',    updated: '13/04/2026' },
  { name: 'NFe Fiscal Automation',  version: 'v3.0.0', status: 'published', statusLabel: 'Publicado', flows: 3,  activations: 15, team: 'Fiscal',        updated: '10/04/2026' },
  { name: 'AWS Data Pipeline',      version: 'v1.0.0', status: 'draft',     statusLabel: 'Rascunho',  flows: 12, activations:  0, team: 'Infrastructure', updated: '08/04/2026' },
  { name: 'Shopify Connector',      version: 'v1.1.3', status: 'inactive',  statusLabel: 'Inativo',   flows: 4,  activations:  3, team: 'E-commerce',    updated: '01/03/2026' },
];

export function FlowkitsScreen() {
  const [search, setSearch] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');

  const visible = FLOWKITS.filter((f) =>
    f.name.toLowerCase().includes(search.toLowerCase()) ||
    f.team.toLowerCase().includes(search.toLowerCase())
  );

  const columns: Column<FlowkitRow>[] = [
    {
      key: 'name', label: 'Nome',
      render: (_, row) => (
        <div>
          <div style={{ fontWeight: 500 }}>{row.name}</div>
          <div style={{ fontSize: 12, color: '#9CA3AF', fontFamily: 'Roboto Mono, monospace', marginTop: 2 }}>{row.version}</div>
        </div>
      ),
    },
    { key: 'status',      label: 'Status',    render: (_, row) => <Badge status={row.status} label={row.statusLabel} /> },
    { key: 'flows',       label: 'Fluxos',    tdStyle: { fontWeight: 500 } },
    { key: 'activations', label: 'Ativações', tdStyle: { fontWeight: 500 } },
    { key: 'team',        label: 'Equipe',    tdStyle: { color: '#6B7280' } },
    { key: 'updated',     label: 'Atualizado', tdStyle: { color: '#6B7280' } },
    {
      key: '_actions', label: '',
      render: () => (
        <div style={{ display: 'flex', gap: 4 }}>
          <Button variant="ghost" size="sm">Ver</Button>
          <Button variant="primary" size="sm">Ativar</Button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 700, color: '#111827' }}>Flowkits</h1>
          <p style={{ fontSize: 14, color: '#6B7280', marginTop: 2 }}>
            Pacotes de integração reutilizáveis
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="outline" size="sm">Importar</Button>
          <Button variant="secondary" size="sm" onClick={() => setShowCreate(true)}>
            <Plus size={14} weight="bold" /> Novo Flowkit
          </Button>
        </div>
      </div>

      {/* Search */}
      <div style={{ position: 'relative', maxWidth: 320, marginBottom: 16 }}>
        <MagnifyingGlass
          size={14}
          style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }}
        />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar flowkit ou equipe"
          style={{
            width: '100%', height: 36, paddingLeft: 32, paddingRight: 12,
            border: '1px solid #D1D5DB', borderRadius: 6, fontSize: 13,
            fontFamily: 'Inter, sans-serif', color: '#374151', outline: 'none',
          }}
        />
      </div>

      <Table columns={columns} rows={visible} />

      <Modal
        open={showCreate}
        onClose={() => setShowCreate(false)}
        title="Novo Flowkit"
        footer={
          <>
            <Button variant="outline" onClick={() => setShowCreate(false)}>Cancelar</Button>
            <Button variant="primary" onClick={() => setShowCreate(false)}>Criar Flowkit</Button>
          </>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Input
            label="Nome do Flowkit"
            placeholder="Ex: Omie Integration Suite"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <label style={{ fontSize: 12, fontWeight: 500, color: '#4B5563' }}>Descrição</label>
            <textarea
              placeholder="Descreva o objetivo deste flowkit"
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              rows={3}
              style={{
                padding: '8px 12px', border: '1px solid #D1D5DB', borderRadius: 6,
                fontSize: 14, fontFamily: 'Inter, sans-serif', color: '#374151',
                resize: 'vertical', outline: 'none',
              }}
            />
          </div>
        </div>
      </Modal>
    </div>
  );
}
