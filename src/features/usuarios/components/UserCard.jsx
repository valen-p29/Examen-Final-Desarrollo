import { useState } from "react";

export default function UserCard({ user, onClick }) {
  const [hovered, setHovered] = useState(false);
  const roleColor = user.role === "admin" ? "#e53935" : "#43a047";

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        backgroundColor: "white", border: "1px solid #e0e0e0",
        borderRadius: "4px", padding: "16px",
        display: "flex", alignItems: "center", gap: "16px",
        cursor: "pointer",
        boxShadow: hovered ? "0 4px 12px rgba(0,0,0,.15)" : "0 1px 3px rgba(0,0,0,.08)",
        transition: "box-shadow .2s",
      }}
    >
      <img src={user.avatar} alt={user.name}
        style={{ width: "56px", height: "56px", borderRadius: "50%", objectFit: "cover", flexShrink: 0, backgroundColor: "#e0e0e0" }}
        onError={e => { e.target.style.display = "none"; }} />
      <div style={{ overflow: "hidden", minWidth: 0 }}>
        <p style={{ margin: "0 0 4px", fontWeight: 500, fontSize: "15px", color: "#212121" }}>{user.name}</p>
        <p style={{ margin: "0 0 6px", fontSize: "13px", color: "#757575", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {user.email}
        </p>
        <span style={{ display: "inline-block", backgroundColor: roleColor, color: "white", padding: "2px 8px", borderRadius: "10px", fontSize: "11px", fontWeight: 600 }}>
          {user.role}
        </span>
      </div>
    </div>
  );
}
