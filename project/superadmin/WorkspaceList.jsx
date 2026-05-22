// SuperAdmin — Workspace list with bulk-selection mode
// Requires: SharedDS.jsx

function WorkspaceList({
  workspaces,
  selectedIds,
  onToggleSelect,
  onToggleSelectAll,
  onToggleExpand,
  onRemoveAccess,
  onAddGroup,
  onRemoveGroup,
  onManageGroups,
  onAddWorkspace,
  search,
  onSearch,
  onBulkRemoveAccess,
  onBulkAddGroup,
  onClearSelection,
}) {
  const allIds = workspaces.map(w => w.id);
  const allSelected = allIds.length > 0 && allIds.every(id => selectedIds.includes(id));
  const someSelected = !allSelected && selectedIds.some(id => allIds.includes(id));
  const selectionCount = selectedIds.length;

  return (
    <div style={{ background: 'white', border: '1px solid #E5E7EB', borderRadius: 6, overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
      {/* Section header */}
      <div style={{ padding: '14px 16px', borderBottom: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <div>
          <h3 style={{ fontSize: 16, fontWeight: 600, color: '#111827', margin: 0 }}>Workspaces</h3>
          <div style={{ fontSize: 12, color: '#6B7280', marginTop: 2 }}>
            {workspaces.length} workspaces · gerencie acessos e grupos por contexto
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <PhIcon d={I.search} size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
            <input value={search} onChange={e => onSearch(e.target.value)} placeholder="Buscar workspace…"
              style={{ height: 34, padding: '0 12px 0 30px', border: '1px solid #D1D5DB', borderRadius: 6, fontSize: 13, color: '#1F2937', outline: 'none', fontFamily: 'Inter,sans-serif', width: 200 }} />
          </div>
          <Btn variant="subtle" size="sm">
            <PhIcon d={I.funnel} size={13} /> Filtrar
          </Btn>
          <Btn variant="primary" size="sm" onClick={onAddWorkspace}>
            <PhIcon d={I.plus} size={13} /> Adicionar
          </Btn>
        </div>
      </div>

      {/* Bulk action toolbar — slides in when there's a selection */}
      {selectionCount > 0 && (
        <div style={{
          background: 'rgba(17,75,107,0.06)',
          borderBottom: '1px solid rgba(17,75,107,0.18)',
          padding: '8px 16px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12,
          animation: 'slideDown .15s ease',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Checkbox checked={allSelected} indeterminate={someSelected} onChange={onToggleSelectAll} />
            <span style={{ fontSize: 13, fontWeight: 600, color: PRIMARY }}>
              {selectionCount} {selectionCount === 1 ? 'workspace selecionado' : 'workspaces selecionados'}
            </span>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <Btn variant="ghost" size="sm" onClick={onBulkAddGroup}>
              <PhIcon d={I.plus} size={13} /> Adicionar grupo
            </Btn>
            <Btn variant="ghost" size="sm" onClick={onBulkRemoveAccess} style={{ color: '#DC2626' }}>
              <PhIcon d={I.userMinus} size={13} /> Remover acesso
            </Btn>
            <button onClick={onClearSelection}
              style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#6B7280', padding: '4px 8px', fontSize: 12, display: 'flex', alignItems: 'center', gap: 4 }}>
              <PhIcon d={I.x} size={13} /> Limpar
            </button>
          </div>
        </div>
      )}

      {/* Workspace rows */}
      <div>
        {workspaces.length === 0 ? (
          <EmptyWorkspaces />
        ) : (
          workspaces.map(ws => (
            <WorkspaceRow
              key={ws.id}
              ws={ws}
              isSelected={selectedIds.includes(ws.id)}
              onToggleSelect={() => onToggleSelect(ws.id)}
              onToggleExpand={() => onToggleExpand(ws.id)}
              onRemoveAccess={() => onRemoveAccess(ws)}
              onAddGroup={() => onAddGroup(ws)}
              onRemoveGroup={(g) => onRemoveGroup(ws, g)}
              onManageGroups={() => onManageGroups(ws)}
              dimmed={selectionCount > 0 && !selectedIds.includes(ws.id)}
            />
          ))
        )}
      </div>
    </div>
  );
}

function WorkspaceRow({ ws, isSelected, onToggleSelect, onToggleExpand, onRemoveAccess, onAddGroup, onRemoveGroup, onManageGroups, dimmed }) {
  const MAX_VISIBLE = 4;
  const visibleGroups = ws.groups.slice(0, MAX_VISIBLE);
  const overflow = ws.groups.length - MAX_VISIBLE;

  return (
    <div style={{
      borderBottom: '1px solid #F3F4F6',
      transition: 'opacity .15s',
      opacity: dimmed ? 0.55 : 1,
      background: isSelected ? 'rgba(17,75,107,0.04)' : 'white',
    }}>
      <div style={{ padding: '12px 16px', display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        {/* Checkbox */}
        <div style={{ paddingTop: 4 }}>
          <Checkbox checked={isSelected} onChange={onToggleSelect} />
        </div>

        {/* Expand caret */}
        <button onClick={onToggleExpand}
          style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: 0, color: '#6B7280', display: 'flex', alignItems: 'center', paddingTop: 4, flexShrink: 0 }}>
          <PhIcon d={ws.isExpanded ? I.caretDown : I.caretRight} size={14} />
        </button>

        {/* Main info */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: '#111827' }}>{ws.name}</span>
            {ws.adminBadge && <Badge color="teal">Admin</Badge>}
          </div>
          <div style={{ fontSize: 12, color: '#9CA3AF', marginTop: 2 }}>{ws.stats}</div>

          {/* Groups chips */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10, alignItems: 'center' }}>
            {visibleGroups.map(g => (
              <GroupChip key={g.name} group={g} onRemove={() => onRemoveGroup(g)} />
            ))}
            {overflow > 0 && (
              <button onClick={onManageGroups}
                style={{ display: 'inline-flex', alignItems: 'center', padding: '2px 10px', borderRadius: 9999, fontSize: 12, fontWeight: 600, background: 'rgba(17,75,107,0.08)', color: PRIMARY, border: 'none', cursor: 'pointer', fontFamily: 'Inter,sans-serif' }}>
                +{overflow}
              </button>
            )}
            <button onClick={onAddGroup}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 3, padding: '2px 10px', borderRadius: 9999, fontSize: 12, fontWeight: 500, background: 'transparent', color: '#6B7280', border: '1px dashed #D1D5DB', cursor: 'pointer', fontFamily: 'Inter,sans-serif' }}>
              <PhIcon d={I.plus} size={11} /> Grupo
            </button>
          </div>
        </div>

        {/* Right actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
          <button onClick={onManageGroups}
            style={{ height: 28, padding: '0 10px', borderRadius: 6, border: '1px solid #E5E7EB', background: 'white', color: '#374151', fontSize: 12, fontWeight: 500, cursor: 'pointer', fontFamily: 'Inter,sans-serif', display: 'inline-flex', alignItems: 'center', gap: 5 }}
            onMouseEnter={e => e.currentTarget.style.background = '#F9FAFB'}
            onMouseLeave={e => e.currentTarget.style.background = 'white'}>
            Gerenciar grupos
          </button>
          <button onClick={onRemoveAccess}
            title="Remover acesso ao workspace"
            style={{ width: 28, height: 28, borderRadius: 6, border: '1px solid #E5E7EB', background: 'white', color: '#DC2626', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            onMouseEnter={e => { e.currentTarget.style.background = '#FEF2F2'; e.currentTarget.style.borderColor = '#FECACA'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'white'; e.currentTarget.style.borderColor = '#E5E7EB'; }}>
            <PhIcon d={I.userMinus} size={13} />
          </button>
        </div>
      </div>

      {/* Expanded: permissions */}
      {ws.isExpanded && ws.permissions && ws.permissions.length > 0 && (
        <div style={{ padding: '0 16px 14px 76px' }}>
          <div style={{ background: '#F9FAFB', border: '1px solid #F3F4F6', borderRadius: 6, padding: '10px 14px' }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 6 }}>Permissões consolidadas</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {ws.permissions.map(p => (
                <span key={p} style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '2px 8px', background: 'white', border: '1px solid #E5E7EB', borderRadius: 4, fontSize: 11, color: '#374151', fontFamily: 'Roboto Mono, monospace' }}>
                  <PhIcon d={I.check} size={10} style={{ color: '#059669' }} /> {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function GroupChip({ group, onRemove }) {
  const isDefault = group.type === 'default';
  const bg = isDefault ? '#F3F4F6' : '#F5F3FF';
  const color = isDefault ? '#374151' : '#7C3AED';
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: '2px 4px 2px 10px', borderRadius: 9999, fontSize: 12, fontWeight: 500,
      background: bg, color,
    }}>
      {group.name}
      <button onClick={onRemove}
        style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'currentColor', opacity: .55, padding: 2, display: 'flex', alignItems: 'center', borderRadius: '50%' }}
        onMouseEnter={e => e.currentTarget.style.opacity = 1}
        onMouseLeave={e => e.currentTarget.style.opacity = .55}>
        <PhIcon d={I.x} size={11} />
      </button>
    </span>
  );
}

function EmptyWorkspaces() {
  return (
    <div style={{ padding: '48px 20px', textAlign: 'center' }}>
      <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px', color: '#9CA3AF' }}>
        <PhIcon d={I.shield} size={22} />
      </div>
      <div style={{ fontSize: 14, fontWeight: 600, color: '#374151', marginBottom: 4 }}>Nenhum workspace</div>
      <div style={{ fontSize: 13, color: '#9CA3AF', maxWidth: 320, margin: '0 auto' }}>
        Este usuário não tem acesso a nenhum workspace. Use "Adicionar" para conceder o primeiro acesso.
      </div>
    </div>
  );
}

Object.assign(window, { WorkspaceList });
