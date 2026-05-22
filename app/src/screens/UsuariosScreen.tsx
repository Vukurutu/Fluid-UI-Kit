import { useState } from 'react';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Table } from '../components/ui/Table';
import type { Column } from '../components/ui/Table';
import { EmptyState } from '../components/ui/EmptyState';
import { MagnifyingGlass, Plus, UsersThree } from '@phosphor-icons/react';

interface Member {
  name: string;
  email: string;
  status: 'active' | 'inactive';
  statusLabel: string;
  role: string;
  group: string;
  lastAccess: string;
}

const MEMBERS: Member[] = [
  { name: 'Ana Carolina',    email: 'ana@empresa.com',     status: 'active',   statusLabel: 'Ativo',   role: 'Admin',     group: 'Core Team',    lastAccess: 'há 2h' },
  { name: 'Bruno Souza',     email: 'bruno@empresa.com',   status: 'active',   statusLabel: 'Ativo',   role: 'Developer', group: 'E-commerce',   lastAccess: 'há 30 min' },
  { name: 'Carla Mendes',    email: 'carla@empresa.com',   status: 'active',   statusLabel: 'Ativo',   role: 'Operator',  group: 'Fiscal',       lastAccess: 'há 1 dia' },
  { name: 'Daniel Lima',     email: 'daniel@empresa.com',  status: 'inactive', statusLabel: 'Inativo', role: 'Viewer',    group: '—',            lastAccess: 'há 15 dias' },
  { name: 'Eduarda Rocha',   email: 'eduarda@empresa.com', status: 'active',   statusLabel: 'Ativo',   role: 'Developer', group: 'Core Team',    lastAccess: 'há 5h' },
  { name: 'Felipe Araujo',   email: 'felipe@empresa.com',  status: 'active',   statusLabel: 'Ativo',   role: 'Operator',  group: 'Infrastructure', lastAccess: 'há 20 min' },
];

const ROLES = [
  { name: 'Super Admin', desc: 'Acesso total ao workspace, incluindo configurações de segurança e billing.', count: 1, color: '#DC2626' },
  { name: 'Admin',       desc: 'Gerencia membros, grupos e configurações do workspace.', count: 2, color: '#D97706' },
  { name: 'Developer',   desc: 'Cria e edita fluxos, flowkits e conexões.', count: 8, color: '#2563EB' },
  { name: 'Operator',    desc: 'Executa fluxos e visualiza logs de execução.', count: 5, color: '#059669' },
  { name: 'Viewer',      desc: 'Somente leitura. Visualiza dados e relatórios.', count: 3, color: '#6B7280' },
];

type Tab = 'membros' | 'perfis' | 'grupos';

export function UsuariosScreen() {
  const [tab, setTab] = useState<Tab>('membros');
  const [search, setSearch] = useState('');

  const visible = MEMBERS.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.email.toLowerCase().includes(search.toLowerCase())
  );

  const memberColumns: Column<Member>[] = [
    {
      key: 'name', label: 'Membro',
      render: (_, row) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: '50%', background: '#E0E7FF',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 12, fontWeight: 700, color: '#4338CA', flexShrink: 0,
          }}>
            {row.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}
          </div>
          <div>
            <div style={{ fontWeight: 500 }}>{row.name}</div>
            <div style={{ fontSize: 12, color: '#9CA3AF' }}>{row.email}</div>
          </div>
        </div>
      ),
    },
    { key: 'status',     label: 'Status',      render: (_, row) => <Badge status={row.status} label={row.statusLabel} /> },
    { key: 'role',       label: 'Perfil',       tdStyle: { color: '#374151', fontWeight: 500 } },
    { key: 'group',      label: 'Grupo',        tdStyle: { color: '#6B7280' } },
    { key: 'lastAccess', label: 'Último acesso', tdStyle: { color: '#6B7280' } },
    { key: '_actions',   label: '',              render: () => <Button variant="ghost" size="sm">Editar</Button> },
  ];

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 700, color: '#111827' }}>Usuários</h1>
          <p style={{ fontSize: 14, color: '#6B7280', marginTop: 2 }}>{MEMBERS.length} membros no workspace</p>
        </div>
        <Button variant="primary" size="sm">
          <Plus size={14} weight="bold" /> Convidar membro
        </Button>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', borderBottom: '1px solid #E5E7EB', marginBottom: 20, gap: 0 }}>
        {(['membros', 'perfis', 'grupos'] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{
              padding: '10px 16px', fontSize: 14, background: 'none', border: 'none',
              borderBottom: tab === t ? '2px solid #114B6B' : '2px solid transparent',
              marginBottom: -1, cursor: 'pointer', color: tab === t ? '#111827' : '#6B7280',
              fontWeight: tab === t ? 500 : 400, fontFamily: 'Inter, sans-serif',
              textTransform: 'capitalize',
            }}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {tab === 'membros' && (
        <>
          <div style={{ position: 'relative', maxWidth: 320, marginBottom: 16 }}>
            <MagnifyingGlass
              size={14}
              style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }}
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por nome ou email"
              style={{
                width: '100%', height: 36, paddingLeft: 32, paddingRight: 12,
                border: '1px solid #D1D5DB', borderRadius: 6, fontSize: 13,
                fontFamily: 'Inter, sans-serif', color: '#374151', outline: 'none',
              }}
            />
          </div>
          <Table columns={memberColumns} rows={visible} />
        </>
      )}

      {tab === 'perfis' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 12 }}>
          {ROLES.map((r) => (
            <div key={r.name} style={{
              background: 'white', border: '1px solid #E5E7EB', borderRadius: 6,
              padding: 16, boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: r.color }} />
                  <span style={{ fontWeight: 600, fontSize: 14, color: '#111827' }}>{r.name}</span>
                </div>
                <span style={{ fontSize: 12, color: '#6B7280' }}>{r.count} usuários</span>
              </div>
              <p style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.5 }}>{r.desc}</p>
            </div>
          ))}
        </div>
      )}

      {tab === 'grupos' && (
        <EmptyState
          icon={<UsersThree size={32} />}
          title="Nenhum grupo encontrado"
          desc='Acesse a seção "Grupos" para criar e gerenciar grupos de usuários.'
          action={<Button variant="primary" size="sm">Ver Grupos</Button>}
        />
      )}
    </div>
  );
}
