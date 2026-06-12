import { useState } from "react";
import Drawer from "../shared/Drawer";

export default function MainLayout({ activePage, onNavigate, children }) {
  const [drawerOpen, setDrawerOpen] = useState(true);

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", fontFamily: "Roboto, Arial, sans-serif" }}>
      <header style={{ backgroundColor: "#1976d2", color: "white", display: "flex", alignItems: "center", padding: "0 16px", height: "56px", flexShrink: 0 }}>
        <button onClick={() => setDrawerOpen(o => !o)}
          style={{ background: "none", border: "none", color: "white", cursor: "pointer", marginRight: "16px", fontSize: "20px" }}
          aria-label="Abrir menú">
          ☰
        </button>
        <span style={{ fontWeight: 500, fontSize: "18px" }}>03578 - Cristian Afanador</span>
      </header>

      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        <Drawer open={drawerOpen} activePage={activePage} onNavigate={onNavigate} />
        <main style={{ flex: 1, overflow: "auto", backgroundColor: "#f5f5f5" }}>
          {children}
        </main>
      </div>
    </div>
  );
}
