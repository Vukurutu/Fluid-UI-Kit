import { useState } from 'react';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Table } from '../components/ui/Table';
import type { Column } from '../components/ui/Table';
import { MetricCard } from '../components/ui/Card';
import { Modal } from '../components/ui/Modal';
import { Input } from '../components/ui/Input';
import { Plus, X } from '@phosphor-icons/react';

interface Group {
  id: string;
  name: string;
  status: 'active' | 'inactive';
  statusLabel: string;
  members: number;
  roles: string;
  updated: string;
}

const GROUPS: Group[] = [
  { id: '1', name: 'Core Team',      status: 'active',   statusLabel: 'Ativo',   members: 5, roles: 'Admin, Developer',    updated: '14/04/2026' },
  { id: '2', name: 'E-commerce',     status: 'active',   statusLabel: 'Ativo',   members: 8, roles: 'Developer, Operator', updated: '13/04/2026' },
  { id: '3', name: 'Fiscal',         status: 'active',   statusLabel: 'Ativo',   members: 3, roles: 'Operator',            updated: '10/04/2026' },
  { id: '4', name: 'Infrastructure', status: 'active',   statusLabel: 'Ativo',   members: 4, roles: 'Developer',           updated: '08/04/2026' },
  { id: '5', name: 'Legado',         status: 'inactive', statusLabel: 'Inativo', members: 2, roles: 'Viewer',              updated: '01/02/2026' },
];

interface DrawerTab { id: 'info' | 'members' | 'permissions'; label: string }
const DRAWER_TABS: DrawerTab[] = [
  { id: 'info', label: 'Informações' },
  { id: 'members', label: 'Membros' },
  { id: 'permissions', label: 'Permissões' },
];

export function GruposScreen() {
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState('');
  const [drawerGroup, setDrawerGroup] = useState<Group | null>(null);
  const [drawerTab, setDrawerTab] = useState<'info' | 'members' | 'permissions'>('info');

  const columns: Column<Group>[] = [
    { key: 'name',    label: 'Nome',      render: (v) => <span style={{ fontWeight: 500 }}>{v as string}</span> },
    { key: 'status',  label: 'Status',    render: (_, row) => <Badge status={row.status} label={row.statusLabel} /> },
    { key: 'members', label: 'Membros',   tdStyle: { fontWeight: 500 } },
    { key: 'roles',   label: 'Perfis',    tdStyle: { color: '#6B7280', fontSize: 13 } },
    { key: 'updated', label: 'Atualizado', tdStyle: { color: '#6B7280' } },
    {
      key: '_actions', label: '',
      render: (_, row) => (
        <Button variant="ghost" size="sm" onClick={() => { setDrawerGroup(row); setDrawerTab('info'); }}>
          Detalhes
        </Button>
      ),
    },
  ];

  const activeGroups = GROUPS.filter((g) => g.status === 'active').length;
  const totalMembers = GROUPS.reduce((sum, g) => sum + g.members, 0);

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 700, color: '#111827' }}>Grupos</h1>
          <p style={{ fontSize: 14, color: '#6B7280', marginTop: 2 }}>Grupos de controle de acesso baseado em perfis</p>
        </div>
        <Button variant="primary" size="sm" onClick={() => setShowCreate(true)}>
          <Plus size={14} weight="bold" /> Criar Grupo
        </Button>
      </div>

      {/* Metrics */}
      <div style={{ display: 'flex', gap: 16, marginBottom: 20 }}>
        <MetricCard title="Total de grupos"   value={GROUPS.length} />
        <MetricCard title="Grupos ativos"     value={activeGroups} color="#059669" />
        <MetricCard title="Total de membros"  value={totalMembers} />
      </div>

      <Table columns={columns} rows={GROUPS} />

      {/* Create Modal */}
      <Modal
        open={showCreate}
        onClose={() => setShowCreate(false)}
        title="Criar Grupo"
        footer={
          <>
            <Button variant="outline" onClick={() => setShowCreate(false)}>Cancelar</Button>
            <Button variant="primary" onClick={() => setShowCreate(false)}>Criar Grupo</Button>
          </>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Input
            label="Nome do grupo"
            placeholder="Ex: Core Team"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
          />
          <div style={{ padding: '12px', background: '#F9FAFB', borderRadius: 6, border: '1px solid #E5E7EB' }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 4 }}>Permissões</div>
            <div style={{ fontSize: 13, color: '#6B7280' }}>As permissões poderão ser configuradas após a criação do grupo.</div>
          </div>
        </div>
      </Modal>

      {/* Detail Drawer */}
      {drawerGroup && (
        <div
          onClick={() => setDrawerGroup(null)}
          style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.3)',
            display: 'flex', justifyContent: 'flex-end', zIndex: 1000,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 420, height: '100%', background: 'white',
              boxShadow: '-4px 0 24px rgba(0,0,0,0.12)',
              display: 'flex', flexDirection: 'column',
            }}
          >
            {/* Drawer header */}
            <div style={{
              padding: '16px 20px', borderBottom: '1px solid #E5E7EB',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: 16 }}>{drawerGroup.name}</div>
                <div style={{ marginTop: 4 }}>
                  <Badge status={drawerGroup.status} label={drawerGroup.statusLabel} />
                </div>
              </div>
              <button
                onClick={() => setDrawerGroup(null)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF', padding: 4 }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Drawer tabs */}
            <div style={{ display: 'flex', borderBottom: '1px solid #E5E7EB', flexShrink: 0 }}>
              {DRAWER_TABS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setDrawerTab(t.id)}
                  style={{
                    padding: '10px 16px', background: 'none', border: 'none',
                    borderBottom: drawerTab === t.id ? '2px solid #114B6B' : '2px solid transparent',
                    marginBottom: -1, cursor: 'pointer', fontSize: 13,
                    color: drawerTab === t.id ? '#111827' : '#6B7280',
                    fontWeight: drawerTab === t.id ? 500 : 400,
                    fontFamily: 'Inter, sans-serif',
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Drawer content */}
            <div style={{ padding: 20, overflowY: 'auto', flex: 1 }}>
              {drawerTab === 'info' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {[
                    ['Nome', drawerGroup.name],
                    ['Membros', String(drawerGroup.members)],
                    ['Perfis', drawerGroup.roles],
                    ['Última atualização', drawerGroup.updated],
                  ].map(([label, val]) => (
                    <div key={label}>
                      <div style={{ fontSize: 11, fontWeight: 600, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 4 }}>{label}</div>
                      <div style={{ fontSize: 14, color: '#111827' }}>{val}</div>
                    </div>
                  ))}
                </div>
              )}
              {drawerTab === 'members' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {Array.from({ length: drawerGroup.members }, (_, i) => (
                    <div key={i} style={{
                      display: 'flex', alignItems: 'center', gap: 10,
                      padding: '8px 12px', background: '#F9FAFB',
                      borderRadius: 6, border: '1px solid #F3F4F6',
                    }}>
                      <div style={{
                        width: 28, height: 28, borderRadius: '50%', background: '#E0E7FF',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 11, fontWeight: 700, color: '#4338CA', flexShrink: 0,
                      }}>
                        M{i + 1}
                      </div>
                      <div style={{ fontSize: 13, fontWeight: 500 }}>Membro {i + 1}</div>
                    </div>
                  ))}
                </div>
              )}
              {drawerTab === 'permissions' && (
                <div style={{ fontSize: 13, color: '#6B7280' }}>
                  Perfis com acesso: <strong style={{ color: '#374151' }}>{drawerGroup.roles}</strong>
                </div>
              )}
            </div>

            <div style={{ padding: 16, borderTop: '1px solid #E5E7EB', display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
              <Button variant="outline" size="sm" onClick={() => setDrawerGroup(null)}>Fechar</Button>
              <Button variant="danger" size="sm">Excluir grupo</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
