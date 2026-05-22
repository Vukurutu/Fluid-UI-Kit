// Dark Mode showcase — Fluid Design System
// Sections: foundation, components, console preview.

const { useState } = React;

// ── Tokens grids ────────────────────────────────────────────────
function SurfaceTokens() {
  const tokens = [
    { name: '--bg-page',         desc: 'Deepest — page background',     var: '--bg-page' },
    { name: '--bg-surface',      desc: 'Default card / table surface', var: '--bg-surface' },
    { name: '--bg-surface-elev', desc: 'Raised — modal, dropdown',     var: '--bg-surface-elev' },
    { name: '--bg-surface-dim',  desc: 'Recessed — input, code',       var: '--bg-surface-dim' },
  ];
  return (
    <div className="grid grid-4">
      {tokens.map(t => (
        <div key={t.name} className="tile">
          <div className="tile-label">surface</div>
          <div className="swatch-chip" style={{ width: '100%', height: 64, background: `var(${t.var})`, border: '1px solid var(--border-card)' }}></div>
          <div className="col" style={{ gap: 2 }}>
            <div className="swatch-name">{t.name}</div>
            <div className="swatch-val">{t.desc}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function BrandTokens() {
  const rows = [
    ['--primary-base',    'var(--primary-base)',    'Actions, focus, brand teal'],
    ['--primary-hover',   'var(--primary-hover)',   'Hover state on primary'],
    ['--primary-pressed', 'var(--primary-pressed)', 'Pressed state'],
    ['--primary-soft',    'var(--primary-soft)',    'Ghost button hover, tinted bg'],
    ['--secondary-base',  'var(--secondary-base)',  'Orange CTA (Novo Fluxo)'],
    ['--secondary-soft',  'var(--secondary-soft)',  'Orange tint'],
    ['--sidebar-bg',      'var(--sidebar-bg)',      'Sidebar anchor'],
  ];
  return (
    <div className="grid grid-2">
      {rows.map(([name, val, desc]) => (
        <div key={name} className="swatch-row">
          <div className="swatch-chip" style={{ background: val }}></div>
          <div className="col" style={{ gap: 2, flex: 1, minWidth: 0 }}>
            <div className="swatch-name">{name}</div>
            <div className="swatch-val">{desc}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function StatusTokens() {
  const rows = [
    ['Success', '--success-text', '--success-bg', 'Sucesso'],
    ['Warning', '--warning-text', '--warning-bg', 'Processando'],
    ['Error',   '--error-text',   '--error-bg',   'Falha'],
    ['Info',    '--info-text',    '--info-bg',    'Informação'],
  ];
  return (
    <div className="grid grid-4">
      {rows.map(([k, t, b, sample]) => (
        <div key={k} className="tile">
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <div className="tile-h">{k}</div>
            <span className="badge" style={{ background: `var(${b})`, color: `var(${t})` }}>{sample}</span>
          </div>
          <div className="row" style={{ gap: 6 }}>
            <div className="swatch-chip" style={{ width: 22, height: 22, background: `var(${t})` }}></div>
            <span className="swatch-val">{t}</span>
          </div>
          <div className="row" style={{ gap: 6 }}>
            <div className="swatch-chip" style={{ width: 22, height: 22, background: `var(${b})` }}></div>
            <span className="swatch-val">{b}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function TextTokens() {
  return (
    <div className="card" style={{ padding: 24 }}>
      <div className="col" style={{ gap: 16 }}>
        <div className="col" style={{ gap: 4 }}>
          <span className="swatch-val">--text-default · 100%</span>
          <div style={{ color: 'var(--text-default)', fontSize: 20, fontWeight: 600 }}>
            Salvar alterações em Omie → ERP Sync
          </div>
        </div>
        <div className="col" style={{ gap: 4 }}>
          <span className="swatch-val">--text-dim · 66%</span>
          <div style={{ color: 'var(--text-dim)', fontSize: 14 }}>
            Última execução há 3 minutos · 12 ativações no último mês
          </div>
        </div>
        <div className="col" style={{ gap: 4 }}>
          <span className="swatch-val">--text-muted · 50%</span>
          <div style={{ color: 'var(--text-muted)', fontSize: 13 }}>
            ID · timestamps · campos secundários
          </div>
        </div>
        <div className="col" style={{ gap: 4 }}>
          <span className="swatch-val">--text-placeholder · 36%</span>
          <div style={{ color: 'var(--text-placeholder)', fontSize: 14 }}>
            Buscar por nome…
          </div>
        </div>
        <div className="col" style={{ gap: 4 }}>
          <span className="swatch-val">Mono</span>
          <code className="mono" style={{ fontSize: 13, color: 'var(--text-default)' }}>
            exec_01HXY9NK4VRTPF20JQXMPBNS8M · 14/04/2026 09:32:11
          </code>
        </div>
      </div>
    </div>
  );
}

// ── Component cards ─────────────────────────────────────────────
function ButtonsCard() {
  return (
    <div className="card" style={{ padding: 20 }}>
      <div className="tile-label" style={{ marginBottom: 14 }}>Buttons</div>
      <div className="col" style={{ gap: 12 }}>
        <div className="row">
          <button className="btn btn-primary">Salvar alterações</button>
          <button className="btn btn-outline">Cancelar</button>
          <button className="btn btn-ghost">Ver detalhes</button>
          <button className="btn btn-danger">Excluir</button>
        </div>
        <div className="row">
          <button className="btn btn-primary btn-sm">Salvar</button>
          <button className="btn btn-outline btn-sm">Cancelar</button>
          <button className="btn btn-ghost btn-sm">Ver mais</button>
          <button className="btn btn-secondary btn-sm">+ Novo Fluxo</button>
          <button className="btn btn-primary btn-sm" disabled>
            <span style={{ display: 'inline-flex', animation: 'spin 1s linear infinite' }}>
              <I.Spinner size={12} />
            </span>
            Carregando
          </button>
        </div>
      </div>
    </div>
  );
}

function InputsCard() {
  return (
    <div className="card" style={{ padding: 20 }}>
      <div className="tile-label" style={{ marginBottom: 14 }}>Inputs</div>
      <div className="grid grid-2">
        <div>
          <label className="field-label">Nome do fluxo</label>
          <input className="input" placeholder="Ex: Integração Omie → ERP" />
        </div>
        <div>
          <label className="field-label">Status</label>
          <select className="select" defaultValue="Ativo">
            <option>Ativo</option><option>Inativo</option><option>Rascunho</option>
          </select>
        </div>
        <div>
          <label className="field-label">Identificador</label>
          <input className="input error" defaultValue="flow-omie-01" />
          <span className="error-msg">Nome já está em uso</span>
        </div>
        <div>
          <label className="field-label">Workspace</label>
          <input className="input" defaultValue="Default" disabled />
        </div>
      </div>
    </div>
  );
}

function ControlsCard() {
  const [t1, setT1] = useState(true);
  const [t2, setT2] = useState(false);
  const [cb1, setCb1] = useState(true);
  const [cb2, setCb2] = useState(false);
  const [tab, setTab] = useState(0);
  const tabs = ['Detalhes', 'Execuções', 'Configurações', 'Logs'];
  return (
    <div className="card" style={{ padding: 20 }}>
      <div className="tile-label" style={{ marginBottom: 14 }}>Controls</div>
      <div className="col" style={{ gap: 16 }}>
        <div className="row" style={{ gap: 20 }}>
          <div className="row" style={{ gap: 8 }}>
            <div className={`toggle ${t1 ? 'on' : 'off'}`} onClick={() => setT1(!t1)}><div className="knob"></div></div>
            <span style={{ fontSize: 12, fontWeight: 600, color: t1 ? 'var(--success-text)' : 'var(--text-muted)' }}>
              {t1 ? 'Ativo' : 'Inativo'}
            </span>
          </div>
          <div className="row" style={{ gap: 8 }}>
            <div className={`toggle ${t2 ? 'on' : 'off'}`} onClick={() => setT2(!t2)}><div className="knob"></div></div>
            <span style={{ fontSize: 12, fontWeight: 600, color: t2 ? 'var(--success-text)' : 'var(--text-muted)' }}>
              {t2 ? 'Ativo' : 'Inativo'}
            </span>
          </div>
          <div className="row" style={{ gap: 8, opacity: 0.45 }}>
            <div className="toggle off"><div className="knob"></div></div>
            <span style={{ fontSize: 12, fontWeight: 600 }}>Desabilitado</span>
          </div>
        </div>
        <div className="row" style={{ gap: 18 }}>
          <div className="row" style={{ gap: 8 }}>
            <div className={`cb ${cb1 ? 'checked' : ''}`} onClick={() => setCb1(!cb1)}></div>
            <span style={{ fontSize: 14 }}>Selecionado</span>
          </div>
          <div className="row" style={{ gap: 8 }}>
            <div className={`cb ${cb2 ? 'checked' : ''}`} onClick={() => setCb2(!cb2)}></div>
            <span style={{ fontSize: 14 }}>Não selecionado</span>
          </div>
          <div className="row" style={{ gap: 8, opacity: 0.45 }}>
            <div className="cb"></div>
            <span style={{ fontSize: 14 }}>Desabilitado</span>
          </div>
        </div>
        <div className="tabs">
          {tabs.map((tb, i) => (
            <div key={tb} className={`tab ${tab === i ? 'active' : ''}`} onClick={() => setTab(i)}>{tb}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BadgesCard() {
  return (
    <div className="card" style={{ padding: 20 }}>
      <div className="tile-label" style={{ marginBottom: 14 }}>Badges &amp; Chips</div>
      <div className="col" style={{ gap: 12 }}>
        <div className="row">
          <span className="badge success">Sucesso</span>
          <span className="badge warning">Processando</span>
          <span className="badge error">Falha</span>
          <span className="badge draft">Rascunho</span>
          <span className="badge published">Publicado</span>
          <span className="badge modified">Modificado</span>
          <span className="badge neutral">Inativo</span>
        </div>
        <div className="row">
          <span className="badge info">blue</span>
          <span className="badge dark-blue">dark-blue</span>
          <span className="badge primary">primary</span>
          <span className="badge neutral">default</span>
        </div>
      </div>
    </div>
  );
}

function ToastCard() {
  return (
    <div className="card" style={{ padding: 20 }}>
      <div className="tile-label" style={{ marginBottom: 14 }}>Toasts</div>
      <div className="col" style={{ gap: 10 }}>
        <div className="toast">
          <div className="toast-icon" style={{ background: 'var(--success-text)', color: '#06231A' }}><CheckSVG /></div>
          <span>Fluxo <strong style={{ fontWeight: 600 }}>onboarding-teste</strong> criado com sucesso</span>
          <span className="toast-close"><CrossSVG size={11} /></span>
        </div>
        <div className="toast">
          <div className="toast-icon" style={{ background: 'var(--error-text)', color: '#3F0E0E' }}><CrossSVG /></div>
          <span>Erro ao salvar — conexão expirou</span>
          <span className="toast-close"><CrossSVG size={11} /></span>
        </div>
        <div className="toast">
          <div className="toast-icon" style={{ background: 'var(--warning-text)', color: '#3F1F06' }}>
            <I.Warning size={13} />
          </div>
          <span>Execução em andamento — pode levar alguns minutos</span>
          <span className="toast-close"><CrossSVG size={11} /></span>
        </div>
        <div className="toast">
          <div className="toast-icon" style={{ background: 'var(--info-text)', color: '#0B1F3D' }}>
            <I.Info size={13} />
          </div>
          <span>Workspace atualizado para o plano Business</span>
          <span className="toast-close"><CrossSVG size={11} /></span>
        </div>
      </div>
    </div>
  );
}

function ModalCard() {
  return (
    <div className="card" style={{ padding: 20, background: 'rgba(2,5,12,0.45)' }}>
      <div className="tile-label" style={{ marginBottom: 14 }}>Modal — destructive</div>
      <div className="modal">
        <div className="modal-icon"><I.Warning size={24} /></div>
        <div className="col" style={{ gap: 8, flex: 1, minWidth: 0 }}>
          <div className="modal-title">Você está excluindo um Fluxo</div>
          <div className="modal-entity">onboarding-teste</div>
          <div className="modal-text">
            Todas as integrações configuradas com esse fluxo <strong>deixarão de executar.</strong>
            <br />Ao confirmar a exclusão <strong>não será possível reverter essa ação.</strong>
          </div>
          <div className="row" style={{ justifyContent: 'flex-end', marginTop: 6 }}>
            <button className="btn btn-outline btn-sm">Cancelar</button>
            <button className="btn btn-danger btn-sm">Excluir</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function CodeCard() {
  return (
    <div className="card" style={{ padding: 20 }}>
      <div className="tile-label" style={{ marginBottom: 14 }}>Code / JSON viewer</div>
      <div className="code-block">
        <span className="code-comment">{`// payload received — exec_01HXY9NK4V`}</span>{`
{
  `}<span className="code-key">"flow_id"</span>{`: `}<span className="code-str">"flow-omie-01"</span>{`,
  `}<span className="code-key">"status"</span>{`:  `}<span className="code-str">"success"</span>{`,
  `}<span className="code-key">"runs"</span>{`:    `}<span className="code-num">1284</span>{`,
  `}<span className="code-key">"ms"</span>{`:      `}<span className="code-num">412</span>{`
}`}
      </div>
    </div>
  );
}

// ── Mini-sidebar nav (compact)  ──────────────────────────────────
function MiniSidebar() {
  return (
    <div className="sb" style={{ height: '100%' }}>
      <div className="sb-nav"><I.ChartPieSlice /><span>Dashboard</span></div>
      <div className="sb-group"><div className="sb-group-l"><I.Activity /><span>Monitoramento</span></div><I.Caret size={12} /></div>
      <div className="sb-group open"><div className="sb-group-l"><I.Hammer /><span>Criar &amp; Executar</span></div>
        <svg width="12" height="12" viewBox="0 0 256 256" fill="currentColor" style={{ transform: 'rotate(180deg)', color: 'var(--sidebar-fg-mute)' }}>
          <path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"/>
        </svg>
      </div>
      <div className="sb-nav child active"><I.Branch /><span>Meus Fluxos</span></div>
      <div className="sb-nav child"><I.Clock /><span>Schedulers</span></div>
      <div className="sb-nav child"><I.Plugs /><span>Conexões</span></div>
      <div className="sb-nav child"><I.Key /><span>API Keys</span></div>
      <div className="sb-nav child"><I.Lock /><span>Privacidade</span></div>
      <div className="sb-group"><div className="sb-group-l"><I.Storefront /><span>Marketplace</span></div><I.Caret size={12} /></div>
      <div className="sb-group"><div className="sb-group-l"><I.ChartBar /><span>Consumo</span></div><I.Caret size={12} /></div>
      <div className="sb-group"><div className="sb-group-l"><I.Gear /><span>Configurações</span></div><I.Caret size={12} /></div>
      <div className="sb-group"><div className="sb-group-l"><I.Users /><span>Admin</span></div><I.Caret size={12} /></div>
      <div style={{ flex: 1 }}></div>
      <div className="sb-group"><div className="sb-group-l"><I.Question /><span>Suporte</span></div></div>
    </div>
  );
}

// ── Live console preview ───────────────────────────────────────
function ConsolePreview() {
  const rows = [
    { name: 'Omie → ERP Sync',    status: 'success',  badge: 'Sucesso',     date: '14/04/2026 09:32:11', author: 'Automation Fluid', id: 'exec_01HXY…' },
    { name: 'Bling Pedidos',      status: 'warning',  badge: 'Processando', date: '14/04/2026 09:28:04', author: 'Kezia Teixeira',    id: 'exec_01HXW…' },
    { name: 'NFe Emissão Auto',   status: 'error',    badge: 'Falha',       date: '14/04/2026 08:15:33', author: '—',                 id: 'exec_01HXV…' },
    { name: 'AWS S3 Backup',      status: 'success',  badge: 'Sucesso',     date: '13/04/2026 23:45:00', author: 'Thauan Mendes',     id: 'exec_01HXU…' },
    { name: 'Shopify Connector',  status: 'success',  badge: 'Sucesso',     date: '13/04/2026 22:12:09', author: 'Automation Fluid', id: 'exec_01HXT…' },
  ];
  return (
    <div className="console-frame">
      <MiniSidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, background: 'var(--bg-page)' }}>
        <div className="topbar">
          <div className="crumb">fluid.<span className="sep">/</span><span className="cur">Meus Fluxos</span></div>
          <div className="row" style={{ gap: 12 }}>
            <div className="health-dot"></div>
            <span style={{ fontSize: 12, color: 'var(--text-dim)' }}>Todos os sistemas operacionais</span>
            <div style={{ width: 1, height: 20, background: 'var(--border-default)' }}></div>
            <I.Bell size={16} style={{ color: 'var(--text-dim)' }} />
            <div className="avatar">KT</div>
          </div>
        </div>
        <div style={{ padding: 20, overflow: 'auto', flex: 1 }}>
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: 16 }}>
            <div className="col" style={{ gap: 2 }}>
              <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-default)' }}>Meus Fluxos</div>
              <div style={{ fontSize: 13, color: 'var(--text-dim)' }}>5 execuções nas últimas 24h · Workspace Default</div>
            </div>
            <div className="row">
              <div style={{ position: 'relative' }}>
                <I.Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input className="input" placeholder="Buscar por nome" style={{ width: 220, paddingLeft: 30, height: 32, fontSize: 13 }} />
              </div>
              <button className="btn btn-outline btn-sm"><I.Funnel size={12} /> Filtrar</button>
              <button className="btn btn-secondary btn-sm"><I.Plus size={12} /> Novo Fluxo</button>
            </div>
          </div>
          <div className="table-wrap">
            <table className="fl-table">
              <thead>
                <tr><th>Nome</th><th>Status</th><th>Modificado em</th><th>ID</th><th></th></tr>
              </thead>
              <tbody>
                {rows.map(r => (
                  <tr key={r.id}>
                    <td style={{ fontWeight: 500 }}>{r.name}</td>
                    <td><span className={`badge ${r.status}`}>{r.badge}</span></td>
                    <td>
                      <div className="cell-date">{r.date}</div>
                      <div className="cell-author">{r.author}</div>
                    </td>
                    <td className="cell-mono">{r.id}</td>
                    <td style={{ textAlign: 'right' }}>
                      <button className="btn btn-ghost btn-sm">Detalhes</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, {
  SurfaceTokens, BrandTokens, StatusTokens, TextTokens,
  ButtonsCard, InputsCard, ControlsCard, BadgesCard, ToastCard, ModalCard, CodeCard,
  ConsolePreview,
});
