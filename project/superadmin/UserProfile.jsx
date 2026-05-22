// SuperAdmin — UserProfile card + Session card
// Requires: SharedDS.jsx

function UserProfile({ user, totalWorkspaces, totalGroups, onPromote, onForceLogout, onDelete }) {
  return (
    <div style={{
      background: 'white', border: '1px solid #E5E7EB', borderRadius: 6,
      padding: 20, boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
    }}>
      <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
        {/* Avatar */}
        <Avatar initials={user.initials} size={64} style={{ fontSize: 22 }} />

        {/* Info */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: '#111827', margin: 0 }}>{user.name}</h2>
            <Badge color="teal">Admin</Badge>
            <Badge color="purple">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <PhIcon d={I.google} size={11} />
                Synced via Google
              </span>
            </Badge>
          </div>
          <div style={{ fontSize: 13, color: '#6B7280', marginTop: 4 }}>{user.email}</div>

          {/* Metadata grid */}
          <div style={{ display: 'flex', gap: 24, marginTop: 12, fontSize: 12, color: '#6B7280' }}>
            <div>
              <div style={{ fontWeight: 600, color: '#9CA3AF', fontSize: 10, textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 2 }}>Criado em</div>
              {user.createdAt}
            </div>
            <div>
              <div style={{ fontWeight: 600, color: '#9CA3AF', fontSize: 10, textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 2 }}>Último acesso</div>
              {user.lastAccess}
            </div>
            <div style={{ display: 'flex', gap: 18, paddingLeft: 24, borderLeft: '1px solid #E5E7EB' }}>
              <div>
                <div style={{ fontWeight: 600, color: '#9CA3AF', fontSize: 10, textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 2 }}>Workspaces</div>
                <span style={{ fontSize: 18, fontWeight: 700, color: PRIMARY }}>{totalWorkspaces}</span>
              </div>
              <div>
                <div style={{ fontWeight: 600, color: '#9CA3AF', fontSize: 10, textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 2 }}>Grupos</div>
                <span style={{ fontSize: 18, fontWeight: 700, color: PRIMARY }}>{totalGroups}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'flex-end' }}>
          <Btn variant="outline" size="sm" onClick={onPromote}>
            <PhIcon d={I.arrowUp} size={13} /> Promover Super Admin
          </Btn>
          <Btn variant="outline" size="sm" onClick={onForceLogout}>
            <PhIcon d={I.signOut} size={13} /> Force logout
          </Btn>
          <Btn variant="danger" size="sm" onClick={onDelete}>
            <PhIcon d={I.trash} size={13} /> Deletar
          </Btn>
        </div>
      </div>
    </div>
  );
}

function SessionCard() {
  return (
    <div style={{
      background: 'white', border: '1px solid #E5E7EB', borderRadius: 6,
      padding: 16, boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <h3 style={{ fontSize: 14, fontWeight: 600, color: '#111827', margin: 0 }}>Sessão ativa</h3>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 11, color: '#059669', fontWeight: 600 }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#10B981', animation: 'pulse 2s infinite' }} />
          Online agora
        </span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 12 }}>
        <Row label="IP" value="200.142.74.18" mono />
        <Row label="Navegador" value="Chrome 124.0 · macOS" />
        <Row label="Localização" value="São Paulo, BR" />
        <Row label="Iniciada em" value="07/03/2026 14:32:11" />
      </div>
    </div>
  );
}

function Row({ label, value, mono }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12 }}>
      <span style={{ color: '#9CA3AF' }}>{label}</span>
      <span style={{ color: '#374151', fontFamily: mono ? 'Roboto Mono, monospace' : 'inherit', fontWeight: mono ? 400 : 500 }}>{value}</span>
    </div>
  );
}

Object.assign(window, { UserProfile, SessionCard });
