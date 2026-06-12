export default function Drawer({ open, activePage, onNavigate }) {
  if (!open) return null;

  const items = [
    { label: "Product", page: "products", match: ["products", "detail"] },
    { label: "Users",   page: "users",    match: ["users", "udetail"] },
  ];

  return (
    <nav style={{ width: "200px", backgroundColor: "white", borderRight: "1px solid #e0e0e0", flexShrink: 0, paddingTop: "8px" }}>
      {items.map(item => {
        const isActive = item.match.includes(activePage);
        return (
          <button key={item.page} onClick={() => onNavigate(item.page)} style={{
            display: "flex", alignItems: "center", gap: "12px",
            width: "100%", padding: "14px 20px", border: "none",
            background: isActive ? "#e3f2fd" : "transparent",
            color: isActive ? "#1976d2" : "#424242",
            cursor: "pointer", fontSize: "14px", textAlign: "left",
            fontWeight: isActive ? 600 : 400,
          }}>
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}
