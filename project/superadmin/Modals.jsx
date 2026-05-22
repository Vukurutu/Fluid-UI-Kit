// SuperAdmin — All 8 modals wired
// Requires: SharedDS.jsx

// ── Modal shell (icon + title + body + footer) ────────────────────
function MShell({ iconColor, iconBg, icon, title, subtitle, children, footer, onClose, width = 520 }) {
  return (
    <ModalOverlay onClose={onClose} width={width}>
      <div style={{ display: 'flex', gap: 16 }}>
        <div style={{ flexShrink: 0, width: 44, height: 44, borderRadius: 6, background: iconBg, color: iconColor, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <PhIcon d={icon} size={22} />
        </div>
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
            <div style={{ fontSize: 18, fontWeight: 500, color: '#111827', lineHeight: 1.3 }}>{title}</div>
            <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF', padding: 2, display: 'flex' }}>
              <PhIcon d={I.x} size={16} />
            </button>
          </div>
          {subtitle && <div style={{ fontFamily: 'Roboto Mono, monospace', fontSize: 14, color: '#6B7280' }}>{subtitle}</div>}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 4 }}>
            {children}
          </div>
          {footer && <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, marginTop: 4 }}>{footer}</div>}
        </div>
      </div>
    </ModalOverlay>
  );
}

// ── 1. Add Workspace ──────────────────────────────────────────────
function AddWorkspaceModal({ available, onClose, onConfirm }) {
  const [selected, setSelected] = React.useState(null);
  return (
    <MShell
      icon={I.plus} iconBg="rgba(17,75,107,0.1)" iconColor={PRIMARY}
      title="Conceder acesso a workspace" onClose={onClose} width={500}
      footer={
        <>
          <Btn variant="outline" onClick={onClose}>Cancelar</Btn>
          <Btn variant="primary" disabled={!selected} onClick={() => onConfirm(selected)}>Conceder acesso</Btn>
        </>
      }>
      <p style={{ fontSize: 13, color: '#6B7280', margin: 0 }}>
        Selecione o workspace para conceder acesso. O usuário será adicionado com o grupo padrão "Members".
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 280, overflowY: 'auto' }}>
        {available.map(ws => (
          <label key={ws.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', border: `1px solid ${selected === ws.id ? PRIMARY : '#E5E7EB'}`, borderRadius: 6, cursor: 'pointer', background: selected === ws.id ? 'rgba(17,75,107,0.04)' : 'white' }}>
            <input type="radio" name="ws" checked={selected === ws.id} onChange={() => setSelected(ws.id)} style={{ accentColor: PRIMARY }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 500, color: '#111827' }}>{ws.name}</div>
              <div style={{ fontSize: 12, color: '#6B7280' }}>{ws.description}</div>
            </div>
          </label>
        ))}
      </div>
    </MShell>
  );
}

// ── 2. Remove Access (single) ─────────────────────────────────────
function RemoveAccessModal({ workspace, onClose, onConfirm }) {
  return (
    <MShell
      icon={I.warning} iconBg="#FEF2F2" iconColor="#DC2626"
      title="Você está removendo um acesso" subtitle={workspace.name}
      onClose={onClose}
      footer={
        <>
          <Btn variant="outline" onClick={onClose}>Cancelar</Btn>
          <Btn variant="danger" onClick={onConfirm}>Remover acesso</Btn>
        </>
      }>
      <p style={{ fontSize: 14, color: '#374151', margin: 0 }}>
        O usuário <strong>perderá imediatamente o acesso</strong> a este workspace e a todos os grupos associados.
      </p>
      <Alert type="warning" title="Esta ação é reversível">
        Você pode conceder o acesso novamente a qualquer momento, mas as configurações de grupos atuais serão perdidas.
      </Alert>
    </MShell>
  );
}

// ── 3. Promote Super Admin ────────────────────────────────────────
function PromoteModal({ user, onClose, onConfirm }) {
  return (
    <MShell
      icon={I.arrowUp} iconBg="rgba(17,75,107,0.1)" iconColor={PRIMARY}
      title="Promover a Super Admin" subtitle={user.email}
      onClose={onClose}
      footer={
        <>
          <Btn variant="outline" onClick={onClose}>Cancelar</Btn>
          <Btn variant="primary" onClick={onConfirm}>Promover</Btn>
        </>
      }>
      <p style={{ fontSize: 14, color: '#374151', margin: 0 }}>
        Ao promover, o usuário terá <strong>acesso total a todos os workspaces</strong>, incluindo configurações de billing, gestão de tenants e ações destrutivas.
      </p>
      <Alert type="info" title="Privilégios concedidos">
        Acesso a todos workspaces · Gestão de Super Admins · Configurações globais · Logs de auditoria
      </Alert>
    </MShell>
  );
}

// ── 4. Force Logout ───────────────────────────────────────────────
function ForceLogoutModal({ user, onClose, onConfirm }) {
  return (
    <MShell
      icon={I.signOut} iconBg="#FEF3C7" iconColor="#92400E"
      title="Encerrar todas as sessões" subtitle={user.email}
      onClose={onClose}
      footer={
        <>
          <Btn variant="outline" onClick={onClose}>Cancelar</Btn>
          <Btn variant="warning" onClick={onConfirm}>Encerrar sessões</Btn>
        </>
      }>
      <p style={{ fontSize: 14, color: '#374151', margin: 0 }}>
        Todas as sessões ativas serão encerradas. O usuário será desconectado de todos os dispositivos e precisará fazer login novamente.
      </p>
      <Alert type="warning" title="Atenção">
        Esta ação não revoga o acesso — apenas força um novo login. Para revogar acesso, use "Deletar".
      </Alert>
    </MShell>
  );
}

// ── 5. Delete User (critical) ─────────────────────────────────────
function DeleteUserModal({ user, onClose, onConfirm }) {
  const [typed, setTyped] = React.useState('');
  const valid = typed === 'DELETE';
  return (
    <MShell
      icon={I.trash} iconBg="#FEF2F2" iconColor="#DC2626"
      title="Deletar usuário permanentemente" subtitle={user.email}
      onClose={onClose}
      footer={
        <>
          <Btn variant="outline" onClick={onClose}>Cancelar</Btn>
          <Btn variant="danger" disabled={!valid} onClick={onConfirm}>Deletar permanentemente</Btn>
        </>
      }>
      <p style={{ fontSize: 14, color: '#374151', margin: 0 }}>
        Esta ação é <strong>permanente e irreversível</strong>. O usuário será removido de todos os workspaces, grupos e logs.
      </p>
      <Alert type="error" title="Dados perdidos definitivamente">
        Histórico de execuções · Tokens API · Webhooks configurados · Comentários e atribuições
      </Alert>
      <div>
        <label style={{ display: 'block', fontSize: 12, fontWeight: 500, color: '#4B5563', marginBottom: 6 }}>
          Digite <strong style={{ fontFamily: 'Roboto Mono, monospace', color: '#111827' }}>DELETE</strong> para confirmar:
        </label>
        <input value={typed} onChange={e => setTyped(e.target.value)} placeholder="DELETE"
          style={{ width: '100%', height: 38, padding: '0 12px', border: `1px solid ${valid ? '#059669' : '#D1D5DB'}`, borderRadius: 6, fontSize: 14, fontFamily: 'Roboto Mono, monospace', outline: 'none', color: '#111827' }} />
      </div>
    </MShell>
  );
}

// ── 6. Add Group to a workspace ───────────────────────────────────
function AddGroupModal({ workspace, available, onClose, onConfirm }) {
  const [selected, setSelected] = React.useState([]);
  const toggle = (name) => setSelected(s => s.includes(name) ? s.filter(x => x !== name) : [...s, name]);
  return (
    <MShell
      icon={I.plus} iconBg="rgba(17,75,107,0.1)" iconColor={PRIMARY}
      title={`Adicionar grupos`} subtitle={workspace.name}
      onClose={onClose}
      footer={
        <>
          <Btn variant="outline" onClick={onClose}>Cancelar</Btn>
          <Btn variant="primary" disabled={selected.length === 0} onClick={() => onConfirm(selected)}>
            Adicionar {selected.length > 0 ? `(${selected.length})` : ''}
          </Btn>
        </>
      }>
      <p style={{ fontSize: 13, color: '#6B7280', margin: 0 }}>
        Selecione um ou mais grupos para adicionar o usuário neste workspace.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, maxHeight: 280, overflowY: 'auto', border: '1px solid #E5E7EB', borderRadius: 6, padding: 6 }}>
        {available.length === 0 ? (
          <div style={{ padding: 16, textAlign: 'center', fontSize: 13, color: '#9CA3AF' }}>Nenhum grupo disponível</div>
        ) : (
          available.map(g => (
            <label key={g.name} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderRadius: 4, cursor: 'pointer', background: selected.includes(g.name) ? 'rgba(17,75,107,0.06)' : 'transparent' }}>
              <Checkbox checked={selected.includes(g.name)} onChange={() => toggle(g.name)} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: '#111827' }}>{g.name}</div>
                <div style={{ fontSize: 11, color: '#9CA3AF' }}>{g.memberCount || 0} membros · {g.type === 'default' ? 'Padrão' : 'Personalizado'}</div>
              </div>
              <Badge color={g.type === 'default' ? 'gray' : 'purple'}>{g.type === 'default' ? 'Padrão' : 'Personalizado'}</Badge>
            </label>
          ))
        )}
      </div>
    </MShell>
  );
}

// ── 7. Remove Group ───────────────────────────────────────────────
function RemoveGroupModal({ context, onClose, onConfirm }) {
  return (
    <MShell
      icon={I.warning} iconBg="#FEF2F2" iconColor="#DC2626"
      title="Remover do grupo" subtitle={`${context.groupName} · ${context.workspaceName}`}
      onClose={onClose}
      footer={
        <>
          <Btn variant="outline" onClick={onClose}>Cancelar</Btn>
          <Btn variant="danger" onClick={onConfirm}>Remover do grupo</Btn>
        </>
      }>
      <p style={{ fontSize: 14, color: '#374151', margin: 0 }}>
        O usuário <strong>perderá as permissões</strong> deste grupo neste workspace, mas continuará tendo acesso ao workspace.
      </p>
      <Alert type="warning" title="Reversível">
        Você pode adicionar o usuário ao grupo novamente a qualquer momento.
      </Alert>
    </MShell>
  );
}

// ── 8. Manage Groups (full list) ──────────────────────────────────
function ManageGroupsModal({ workspace, allGroups, onClose, onRemove, onAdd }) {
  const currentNames = workspace.groups.map(g => g.name);
  return (
    <ModalOverlay onClose={onClose} width={560}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, paddingBottom: 16, borderBottom: '1px solid #E5E7EB' }}>
        <div>
          <div style={{ fontSize: 18, fontWeight: 500, color: '#111827' }}>Gerenciar grupos</div>
          <div style={{ fontFamily: 'Roboto Mono, monospace', fontSize: 13, color: '#6B7280', marginTop: 2 }}>{workspace.name}</div>
        </div>
        <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF', padding: 2, display: 'flex' }}>
          <PhIcon d={I.x} size={16} />
        </button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, maxHeight: 400, overflowY: 'auto' }}>
        {allGroups.map(g => {
          const isMember = currentNames.includes(g.name);
          return (
            <div key={g.name} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', border: '1px solid #E5E7EB', borderRadius: 6 }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 13, fontWeight: 500, color: '#111827' }}>{g.name}</span>
                  <Badge color={g.type === 'default' ? 'gray' : 'purple'}>{g.type === 'default' ? 'Padrão' : 'Personalizado'}</Badge>
                </div>
                <div style={{ fontSize: 11, color: '#9CA3AF', marginTop: 2 }}>{g.memberCount || 0} membros neste workspace</div>
              </div>
              {isMember
                ? <Btn variant="outline" size="xs" onClick={() => onRemove(g)}>Remover</Btn>
                : <Btn variant="primary" size="xs" onClick={() => onAdd(g)}>Adicionar</Btn>
              }
            </div>
          );
        })}
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 16 }}>
        <Btn variant="outline" onClick={onClose}>Fechar</Btn>
      </div>
    </ModalOverlay>
  );
}

// ── 9. Bulk Remove Access ─────────────────────────────────────────
function BulkRemoveAccessModal({ workspaces, onClose, onConfirm }) {
  return (
    <MShell
      icon={I.warning} iconBg="#FEF2F2" iconColor="#DC2626"
      title={`Remover acesso de ${workspaces.length} workspaces`} subtitle="ação em massa"
      onClose={onClose}
      footer={
        <>
          <Btn variant="outline" onClick={onClose}>Cancelar</Btn>
          <Btn variant="danger" onClick={onConfirm}>Remover de {workspaces.length} workspaces</Btn>
        </>
      }>
      <p style={{ fontSize: 14, color: '#374151', margin: 0 }}>
        O usuário <strong>perderá imediatamente o acesso</strong> aos seguintes workspaces e a todos os grupos associados:
      </p>
      <div style={{ background: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: 6, padding: 10, maxHeight: 160, overflowY: 'auto' }}>
        {workspaces.map(ws => (
          <div key={ws.id} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 0', fontSize: 13, color: '#374151' }}>
            <PhIcon d={I.shield} size={12} style={{ color: '#9CA3AF' }} />
            <span style={{ fontWeight: 500 }}>{ws.name}</span>
            <span style={{ color: '#9CA3AF' }}>· {ws.groups.length} grupos</span>
          </div>
        ))}
      </div>
      <Alert type="warning" title="Esta ação é reversível">
        Você pode conceder o acesso novamente, mas as configurações atuais de grupos serão perdidas.
      </Alert>
    </MShell>
  );
}

// ── 10. Bulk Add Group ────────────────────────────────────────────
function BulkAddGroupModal({ workspaces, available, onClose, onConfirm }) {
  const [selectedGroup, setSelectedGroup] = React.useState(null);
  // Only show groups that are 'default' (cross-workspace safe)
  const defaultGroups = available.filter(g => g.type === 'default');

  return (
    <MShell
      icon={I.plus} iconBg="rgba(17,75,107,0.1)" iconColor={PRIMARY}
      title={`Adicionar grupo em ${workspaces.length} workspaces`} subtitle="ação em massa"
      onClose={onClose} width={560}
      footer={
        <>
          <Btn variant="outline" onClick={onClose}>Cancelar</Btn>
          <Btn variant="primary" disabled={!selectedGroup} onClick={() => onConfirm(selectedGroup)}>
            Adicionar em {workspaces.length} workspaces
          </Btn>
        </>
      }>
      <Alert type="info" title="Grupos padrão apenas">
        Para ações cross-workspace, apenas grupos padrão (presentes em todos os workspaces) podem ser aplicados em massa.
      </Alert>
      <p style={{ fontSize: 13, color: '#6B7280', margin: 0 }}>Selecione o grupo padrão a aplicar:</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 220, overflowY: 'auto' }}>
        {defaultGroups.map(g => (
          <label key={g.name} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', border: `1px solid ${selectedGroup === g.name ? PRIMARY : '#E5E7EB'}`, borderRadius: 6, cursor: 'pointer', background: selectedGroup === g.name ? 'rgba(17,75,107,0.04)' : 'white' }}>
            <input type="radio" name="bg" checked={selectedGroup === g.name} onChange={() => setSelectedGroup(g.name)} style={{ accentColor: PRIMARY }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: '#111827' }}>{g.name}</div>
              <div style={{ fontSize: 11, color: '#9CA3AF' }}>Padrão · disponível em todos os workspaces</div>
            </div>
          </label>
        ))}
      </div>
      <div style={{ background: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: 6, padding: 10 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: '#9CA3AF', textTransform: 'uppercase', marginBottom: 6 }}>Aplicar em</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
          {workspaces.map(ws => (
            <span key={ws.id} style={{ display: 'inline-flex', alignItems: 'center', padding: '2px 8px', background: 'white', border: '1px solid #E5E7EB', borderRadius: 4, fontSize: 11, color: '#374151' }}>
              {ws.name}
            </span>
          ))}
        </div>
      </div>
    </MShell>
  );
}

Object.assign(window, {
  AddWorkspaceModal, RemoveAccessModal, PromoteModal, ForceLogoutModal,
  DeleteUserModal, AddGroupModal, RemoveGroupModal, ManageGroupsModal,
  BulkRemoveAccessModal, BulkAddGroupModal,
});
