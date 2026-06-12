export default function UsuarioDetallePage({ user, onBack }) {
  const roleColor = user.role === "admin" ? "#e53935" : "#43a047";
  const createdAt = user.creationAt
    ? new Date(user.creationAt).toLocaleDateString("es-CO", { year: "numeric", month: "long", day: "numeric" })
    : "No disponible";

  function Row({ label, value }) {
    return (
      <div style={{ display: "flex", padding: "12px 0", borderBottom: "1px solid #f0f0f0", fontSize: "14px" }}>
        <span style={{ color: "#757575", width: "140px", flexShrink: 0 }}>{label}</span>
        <span style={{ color: "#212121", fontWeight: 500 }}>{value}</span>
      </div>
    );
  }

  return (
    <div style={{ padding: "24px" }}>
      <button onClick={onBack} style={{ display: "flex", alignItems: "center", gap: "8px", background: "none", border: "none", cursor: "pointer", color: "#1976d2", fontSize: "14px", marginBottom: "20px", padding: 0 }}>
        ← Volver a usuarios
      </button>

      <div style={{ backgroundColor: "white", borderRadius: "4px", padding: "32px", maxWidth: "600px" }}>
        <img src={user.avatar} alt={user.name}
          style={{ width: "80px", height: "80px", borderRadius: "50%", objectFit: "cover", marginBottom: "16px", border: "3px solid #e0e0e0", display: "block" }}
          onError={e => { e.target.style.display = "none"; }} />
        <h2 style={{ margin: "0 0 8px", fontWeight: 400, fontSize: "24px" }}>{user.name}</h2>
        <span style={{ display: "inline-block", backgroundColor: roleColor, color: "white", padding: "3px 12px", borderRadius: "12px", fontSize: "12px", fontWeight: 600, marginBottom: "28px" }}>
          {user.role}
        </span>
        <div>
          <Row label="ID"     value={user.id} />
          <Row label="Nombre" value={user.name} />
          <Row label="Email"  value={user.email} />
          <Row label="Rol"    value={user.role} />
          <Row label="Creado" value={createdAt} />
        </div>
      </div>
    </div>
  );
}
