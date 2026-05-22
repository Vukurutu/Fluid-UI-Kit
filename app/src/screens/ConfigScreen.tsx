import { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';

const SETTINGS_NAV = ['Workspace', 'Segurança', 'API Keys', 'Notificações', 'Billing'];

export function ConfigScreen() {
  const [activeSection, setActiveSection] = useState('Workspace');
  const [name, setName] = useState('Default');
  const [id, setId] = useState('default');

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, color: '#111827' }}>Configurações</h1>
        <p style={{ fontSize: 14, color: '#6B7280', marginTop: 2 }}>Workspace Default</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 24 }}>
        {/* Sidebar nav */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {SETTINGS_NAV.map((item) => (
            <button
              key={item}
              onClick={() => setActiveSection(item)}
              style={{
                padding: '8px 12px', borderRadius: 6, fontSize: 14,
                textAlign: 'left', cursor: 'pointer', border: 'none',
                background: item === activeSection ? 'rgba(17,75,107,0.08)' : 'transparent',
                color: item === activeSection ? '#114B6B' : '#374151',
                fontWeight: item === activeSection ? 500 : 400,
                fontFamily: 'Inter, sans-serif',
              }}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Content */}
        <Card>
          {activeSection === 'Workspace' && (
            <>
              <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 16, paddingBottom: 16, borderBottom: '1px solid #E5E7EB' }}>
                Informações do Workspace
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 480 }}>
                <Input label="Nome do Workspace" value={name} onChange={(e) => setName(e.target.value)} />
                <Input label="Identificador" value={id} onChange={(e) => setId(e.target.value)} />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <label style={{ fontSize: 12, fontWeight: 500, color: '#4B5563' }}>Plano</label>
                  <input
                    value="Business"
                    disabled
                    style={{
                      height: 38, padding: '0 12px', border: '1px solid #D1D5DB',
                      borderRadius: 6, fontSize: 14, fontFamily: 'Inter, sans-serif',
                      color: '#9CA3AF', background: '#F9FAFB', outline: 'none',
                    }}
                  />
                </div>
                <div>
                  <Button variant="primary">Salvar alterações</Button>
                </div>
              </div>
            </>
          )}
          {activeSection !== 'Workspace' && (
            <div style={{ padding: '40px 0', textAlign: 'center', color: '#9CA3AF', fontSize: 14 }}>
              Seção "{activeSection}" em construção
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
