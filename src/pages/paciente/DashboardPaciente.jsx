import { useState } from "react";

const historia = { peso: "75 kg", talla: "1.78 m", alergias: "Ninguna", diagnostico: "Tensión muscular lumbar", tratamiento: "Ajuste quiropráctico semanal por 4 semanas.", notas: "Paciente responde bien al tratamiento." };
const citas = [
  { fecha: "10/05", hora: "10:00", servicio: "Quiropraxia", estado: "Completada" },
  { fecha: "17/05", hora: "10:00", servicio: "Quiropraxia", estado: "Completada" },
  { fecha: "25/05", hora: "11:00", servicio: "Quiropraxia", estado: "Próxima" },
];

const TAG = ({ color, bg, children }) => (
  <span style={{ background: bg, color, fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 20 }}>{children}</span>
);

export default function DashboardPaciente({ onLogout }) {
  const [tab, setTab] = useState("resumen");
  const [modalHistoria, setModalHistoria] = useState(false);
  const tabs = [{ key: "resumen", label: "Resumen", icon: "🏠" }, { key: "citas", label: "Mis citas", icon: "📅" }, { key: "historia", label: "Historia clínica", icon: "📋" }];

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#F7F9FC" }}>
      <aside style={{ width: 240, background: "#fff", borderRight: "1px solid #DDE3ED", display: "flex", flexDirection: "column", padding: "28px 16px", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 40, paddingLeft: 8 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg, #7C3AED, #1A56DB)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
          </div>
          <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: 17 }}>Medic<span style={{ color: "#7C3AED" }}>Home</span></span>
        </div>
        <p style={{ fontSize: 10, fontWeight: 700, color: "#DDE3ED", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8, paddingLeft: 8 }}>Mi cuenta</p>
        {tabs.map(({ key, label, icon }) => (
          <button key={key} onClick={() => setTab(key)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 9, border: "none", cursor: "pointer", marginBottom: 2, background: tab === key ? "#F3EFFE" : "transparent", color: tab === key ? "#7C3AED" : "#5A6480", fontWeight: tab === key ? 600 : 400, fontSize: 14, textAlign: "left", width: "100%" }}>
            <span style={{ fontSize: 16 }}>{icon}</span>{label}
          </button>
        ))}
        <div style={{ marginTop: "auto", borderTop: "1px solid #EFF3F8", paddingTop: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg, #7C3AED, #1A56DB)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 14 }}>AM</div>
            <div>
              <p style={{ fontSize: 13, fontWeight: 600, color: "#0F1624" }}>Andrés Martínez</p>
              <p style={{ fontSize: 11, color: "#9AA3B8" }}>Paciente activo</p>
            </div>
          </div>
          <button onClick={onLogout} style={{ width: "100%", background: "transparent", border: "1px solid #DDE3ED", color: "#9AA3B8", padding: "9px 0", borderRadius: 8, fontSize: 13, cursor: "pointer" }}>Cerrar sesión</button>
        </div>
      </aside>

      <main style={{ flex: 1, overflowY: "auto" }}>
        <div style={{ padding: "36px 44px" }}>

          {tab === "resumen" && (
            <>
              <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 30, color: "#0F1624", marginBottom: 4 }}>Hola, Andrés 👋</h1>
              <p style={{ color: "#9AA3B8", fontSize: 14, marginBottom: 32 }}>Bienvenido a tu portal de salud personal.</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 28 }}>
                {[{ icon: "📅", label: "Citas realizadas", val: 2, color: "#1A56DB", bg: "#EBF0FD" }, { icon: "⏳", label: "Próxima cita", val: "May 25", color: "#059669", bg: "#ECFDF5" }, { icon: "📋", label: "Historia clínica", val: "Lista", color: "#7C3AED", bg: "#F3EFFE" }].map(({ icon, label, val, color, bg }) => (
                  <div key={label} style={{ background: "#fff", border: "1px solid #DDE3ED", borderRadius: 14, padding: "20px 22px" }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, marginBottom: 14 }}>{icon}</div>
                    <p style={{ fontSize: 22, fontWeight: 700, color, marginBottom: 2 }}>{val}</p>
                    <p style={{ fontSize: 12, color: "#9AA3B8" }}>{label}</p>
                  </div>
                ))}
              </div>
              <div style={{ background: "#fff", border: "1px solid #DDE3ED", borderRadius: 14, padding: "24px 28px", marginBottom: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <p style={{ fontSize: 11, color: "#1A56DB", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 8 }}>Próxima cita</p>
                    <p style={{ fontSize: 18, fontWeight: 600, color: "#0F1624", marginBottom: 4 }}>Quiropraxia</p>
                    <p style={{ color: "#9AA3B8", fontSize: 13 }}>Dr. Carlos Sánchez · MedicHome CS</p>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <p style={{ fontFamily: "'DM Serif Display', serif", fontSize: 28, color: "#1A56DB" }}>25 May</p>
                    <p style={{ fontSize: 14, color: "#9AA3B8" }}>11:00 AM</p>
                  </div>
                </div>
              </div>
              <div style={{ background: "#F3EFFE", border: "1px solid #E9D5FF", borderRadius: 14, padding: "20px 28px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <p style={{ fontWeight: 600, fontSize: 15, color: "#7C3AED", marginBottom: 4 }}>Tu historia clínica está lista</p>
                  <p style={{ color: "#9AA3B8", fontSize: 13 }}>Puedes consultarla o descargarla en cualquier momento.</p>
                </div>
                <button onClick={() => setModalHistoria(true)} style={{ background: "#7C3AED", color: "#fff", border: "none", padding: "10px 20px", borderRadius: 9, fontWeight: 600, fontSize: 13, cursor: "pointer", whiteSpace: "nowrap" }}>Ver historia →</button>
              </div>
            </>
          )}

          {tab === "citas" && (
            <>
              <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 30, color: "#0F1624", marginBottom: 32 }}>Mis citas</h1>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {citas.map((c, i) => (
                  <div key={i} style={{ background: "#fff", border: "1px solid #DDE3ED", borderRadius: 12, padding: "18px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
                      <div style={{ background: "#EBF0FD", borderRadius: 10, padding: "10px 18px", textAlign: "center", minWidth: 72 }}>
                        <p style={{ fontSize: 13, fontWeight: 700, color: "#1A56DB" }}>{c.fecha}</p>
                        <p style={{ fontSize: 14, fontWeight: 600, color: "#0F1624" }}>{c.hora}</p>
                      </div>
                      <div>
                        <p style={{ fontWeight: 600, fontSize: 15, color: "#0F1624", marginBottom: 3 }}>{c.servicio}</p>
                        <p style={{ fontSize: 13, color: "#9AA3B8" }}>Dr. Carlos Sánchez</p>
                      </div>
                    </div>
                    <TAG color={c.estado === "Próxima" ? "#1A56DB" : "#059669"} bg={c.estado === "Próxima" ? "#EBF0FD" : "#ECFDF5"}>{c.estado}</TAG>
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === "historia" && (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
                <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 30, color: "#0F1624" }}>Historia clínica</h1>
                <button style={{ background: "#7C3AED", color: "#fff", border: "none", padding: "10px 20px", borderRadius: 9, fontWeight: 600, fontSize: 13, cursor: "pointer" }}>⬇️ Descargar PDF</button>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
                {[["Peso", historia.peso], ["Talla", historia.talla], ["Alergias", historia.alergias], ["Diagnóstico", historia.diagnostico]].map(([l, v]) => (
                  <div key={l} style={{ background: "#fff", border: "1px solid #DDE3ED", borderRadius: 12, padding: "18px 20px" }}>
                    <p style={{ fontSize: 11, fontWeight: 600, color: "#9AA3B8", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6 }}>{l}</p>
                    <p style={{ fontSize: 15, fontWeight: 600, color: "#0F1624" }}>{v}</p>
                  </div>
                ))}
              </div>
              {[["Tratamiento", historia.tratamiento], ["Notas clínicas", historia.notas]].map(([l, v]) => (
                <div key={l} style={{ background: "#fff", border: "1px solid #DDE3ED", borderRadius: 12, padding: "18px 20px", marginBottom: 12 }}>
                  <p style={{ fontSize: 11, fontWeight: 600, color: "#9AA3B8", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6 }}>{l}</p>
                  <p style={{ fontSize: 14, color: "#5A6480", lineHeight: 1.7 }}>{v}</p>
                </div>
              ))}
              <div style={{ background: "#EBF0FD", borderRadius: 10, padding: "12px 18px" }}>
                <p style={{ fontSize: 12, color: "#5A6480" }}>Última actualización por <strong style={{ color: "#1A56DB" }}>Dr. Carlos Sánchez</strong> · 14 de mayo, 2026</p>
              </div>
            </>
          )}
        </div>
      </main>

      {modalHistoria && (
        <div onClick={() => setModalHistoria(false)} style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(15,22,36,0.4)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24, backdropFilter: "blur(4px)" }}>
          <div onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: 20, padding: "36px 40px", width: "100%", maxWidth: 480, border: "1px solid #DDE3ED", boxShadow: "0 8px 48px rgba(0,0,0,0.12)", position: "relative", maxHeight: "85vh", overflowY: "auto" }}>
            <button onClick={() => setModalHistoria(false)} style={{ position: "absolute", top: 18, right: 18, background: "#F7F9FC", border: "1px solid #DDE3ED", borderRadius: 8, width: 32, height: 32, cursor: "pointer", fontSize: 16, color: "#9AA3B8" }}>✕</button>
            <p style={{ fontSize: 11, color: "#7C3AED", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4 }}>Historia Clínica</p>
            <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 24, color: "#0F1624", marginBottom: 24 }}>Andrés Martínez</h3>
            {Object.entries(historia).map(([k, v]) => (
              <div key={k} style={{ marginBottom: 14 }}>
                <p style={{ fontSize: 11, fontWeight: 600, color: "#9AA3B8", textTransform: "capitalize", letterSpacing: 0.3, marginBottom: 5 }}>{k}</p>
                <p style={{ fontSize: 13, color: "#5A6480", background: "#F7F9FC", padding: "10px 14px", borderRadius: 8 }}>{v}</p>
              </div>
            ))}
            <button style={{ width: "100%", marginTop: 16, background: "#7C3AED", color: "#fff", border: "none", padding: "12px 0", borderRadius: 9, fontWeight: 600, fontSize: 14, cursor: "pointer" }}>⬇️ Descargar PDF</button>
          </div>
        </div>
      )}
    </div>
  );
}
