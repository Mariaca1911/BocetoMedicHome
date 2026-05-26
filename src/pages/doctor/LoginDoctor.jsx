import { useState } from "react";
export default function LoginDoctor({ onLogin, navigate }) {
  const [form, setForm] = useState({ user: "", pass: "" });
  const [error, setError] = useState(false);
  const ingresar = () => { if (form.user === "doctor" && form.pass === "1234") onLogin(); else setError(true); };
  return (
    <div style={{ minHeight: "100vh", background: "#F7F9FC", display: "flex" }}>
      <div style={{ flex: 1, background: "linear-gradient(135deg, #1A56DB 0%, #0E9488 100%)", display: "flex", flexDirection: "column", justifyContent: "center", padding: "60px 80px", maxWidth: 520 }}>
        <div style={{ marginBottom: 40 }}>
          <div style={{ width: 48, height: 48, borderRadius: 14, background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 32 }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
          </div>
          <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 40, color: "#fff", lineHeight: 1.1, marginBottom: 12 }}>Portal<br />Médico</h1>
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 15, lineHeight: 1.6 }}>Accede a tu dashboard para gestionar pacientes, citas e historias clínicas.</p>
        </div>
        {[{ icon: "👥", t: "Gestión de pacientes" }, { icon: "📅", t: "Calendario de citas" }, { icon: "📋", t: "Historias clínicas" }].map(({ icon, t }) => (
          <div key={t} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>{icon}</div>
            <span style={{ color: "rgba(255,255,255,0.85)", fontSize: 14 }}>{t}</span>
          </div>
        ))}
      </div>
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: 60 }}>
        <div style={{ width: "100%", maxWidth: 380 }}>
          <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 28, color: "#0F1624", marginBottom: 6 }}>Iniciar sesión</h2>
          <p style={{ color: "#9AA3B8", fontSize: 14, marginBottom: 32 }}>Acceso exclusivo para el Dr. Carlos Sánchez</p>
          <div style={{ background: "#EBF0FD", borderRadius: 8, padding: "10px 14px", marginBottom: 24, fontSize: 12, color: "#5A6480" }}>
            Demo · usuario: <strong style={{ color: "#1A56DB" }}>doctor</strong> · clave: <strong style={{ color: "#1A56DB" }}>1234</strong>
          </div>
          {[{ key: "user", label: "Usuario", ph: "doctor", type: "text" }, { key: "pass", label: "Contraseña", ph: "••••••••", type: "password" }].map(({ key, label, ph, type }) => (
            <div key={key} style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 13, fontWeight: 500, color: "#0F1624", display: "block", marginBottom: 6 }}>{label}</label>
              <input type={type} value={form[key]} onChange={e => { setForm(f => ({ ...f, [key]: e.target.value })); setError(false); }} onKeyDown={e => e.key === "Enter" && ingresar()} placeholder={ph}
                style={{ width: "100%", border: `1px solid ${error ? "#DC2626" : "#DDE3ED"}`, borderRadius: 8, padding: "11px 14px", fontSize: 14, color: "#0F1624", outline: "none", background: "#fff" }} />
            </div>
          ))}
          {error && <p style={{ color: "#DC2626", fontSize: 13, marginBottom: 12 }}>Credenciales incorrectas</p>}
          <button onClick={ingresar} style={{ width: "100%", background: "#1A56DB", color: "#fff", border: "none", padding: "13px 0", borderRadius: 9, fontWeight: 600, fontSize: 15, cursor: "pointer", marginTop: 8 }}>Ingresar →</button>
          <button onClick={() => navigate("landing")} style={{ display: "block", width: "100%", textAlign: "center", background: "transparent", border: "none", color: "#9AA3B8", fontSize: 13, cursor: "pointer", marginTop: 16 }}>← Volver al inicio</button>
        </div>
      </div>
    </div>
  );
}
