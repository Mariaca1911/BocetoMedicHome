export default function Header({ navigate, page }) {
  const nav = [{ label: "Inicio", key: "landing" }, { label: "Servicios", key: "servicios" }, { label: "Nosotros", key: "nosotros" }, { label: "Contacto", key: "contacto" }];
  return (
    <header style={{ background: "#fff", borderBottom: "1px solid #DDE3ED", position: "sticky", top: 0, zIndex: 50, height: 68 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div onClick={() => navigate("landing")} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg, #1A56DB, #0E9488)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
          </div>
          <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: 20, color: "#0F1624", letterSpacing: -0.3 }}>
            Medic<span style={{ color: "#1A56DB" }}>Home</span> <span style={{ fontSize: 11, fontFamily: "'DM Sans', sans-serif", color: "#9AA3B8", fontWeight: 400, letterSpacing: 1 }}>CS</span>
          </span>
        </div>
        <nav style={{ display: "flex", gap: 4 }}>
          {nav.map(({ label, key }) => (
            <span key={key} onClick={() => navigate(key)} style={{ padding: "6px 14px", borderRadius: 8, cursor: "pointer", fontSize: 14, fontWeight: 500, color: page === key ? "#1A56DB" : "#5A6480", background: page === key ? "#EBF0FD" : "transparent", transition: "all 0.15s" }}>{label}</span>
          ))}
        </nav>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <button onClick={() => navigate("tienda")} style={{ background: "transparent", border: "1px solid #DDE3ED", color: "#5A6480", padding: "8px 16px", borderRadius: 8, fontWeight: 500, fontSize: 13, cursor: "pointer" }}>🛒 Tienda</button>
          <button onClick={() => navigate("citas")} style={{ background: "#1A56DB", color: "#fff", border: "none", padding: "8px 20px", borderRadius: 8, fontWeight: 600, fontSize: 13, cursor: "pointer" }}>Agendar cita</button>
          <div style={{ width: 1, height: 20, background: "#DDE3ED", margin: "0 2px" }} />
          <button onClick={() => navigate("loginDoctor")} style={{ background: "transparent", border: "1px solid #DDE3ED", color: "#9AA3B8", padding: "7px 13px", borderRadius: 8, fontSize: 12, cursor: "pointer" }}>Doctor</button>
          <button onClick={() => navigate("loginPaciente")} style={{ background: "transparent", border: "1px solid #DDE3ED", color: "#9AA3B8", padding: "7px 13px", borderRadius: 8, fontSize: 12, cursor: "pointer" }}>Paciente</button>
        </div>
      </div>
    </header>
  );
}
