import { useState } from "react";
export default function LoginPaciente({ onLogin, navigate }) {
  const [form, setForm] = useState({ email: "", pass: "" });
  const [error, setError] = useState(false);
  const ingresar = () => { if (form.email && form.pass.length >= 4) onLogin(); else setError(true); };
  return (
    <div style={{ minHeight: "100vh", background: "#F7F9FC", display: "flex" }}>
      <div style={{ flex: 1, background: "linear-gradient(135deg, #7C3AED 0%, #1A56DB 100%)", display: "flex", flexDirection: "column", justifyContent: "center", padding: "60px 80px", maxWidth: 520 }}>
        <div style={{ marginBottom: 40 }}>
          <div style={{ width: 48, height: 48, borderRadius: 14, background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 32, fontSize: 22 }}>🌿</div>
          <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 40, color: "#fff", lineHeight: 1.1, marginBottom: 12 }}>Portal<br />del Paciente</h1>
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 15, lineHeight: 1.6 }}>Accede a tu historia clínica, citas y más desde un solo lugar.</p>
        </div>
        {[{ icon: "📋", t: "Tu historia clínica" }, { icon: "📅", t: "Mis citas" }, { icon: "⬇️", t: "Descarga tu documentación" }].map(({ icon, t }) => (
          <div key={t} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>{icon}</div>
            <span style={{ color: "rgba(255,255,255,0.85)", fontSize: 14 }}>{t}</span>
          </div>
        ))}
      </div>
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: 60 }}>
        <div style={{ width: "100%", maxWidth: 380 }}>
          <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 28, color: "#0F1624", marginBottom: 6 }}>Iniciar sesión</h2>
          <p style={{ color: "#9AA3B8", fontSize: 14, marginBottom: 32 }}>Ingresa con las credenciales que recibiste por correo</p>
          <div style={{ background: "#F3EFFE", borderRadius: 8, padding: "10px 14px", marginBottom: 24, fontSize: 12, color: "#5A6480" }}>
            Demo · cualquier correo + clave de 4+ caracteres
          </div>
          {[{ key: "email", label: "Correo electrónico", ph: "tu@correo.com", type: "email" }, { key: "pass", label: "Contraseña", ph: "••••••••", type: "password" }].map(({ key, label, ph, type }) => (
            <div key={key} style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 13, fontWeight: 500, color: "#0F1624", display: "block", marginBottom: 6 }}>{label}</label>
              <input type={type} value={form[key]} onChange={e => { setForm(f => ({ ...f, [key]: e.target.value })); setError(false); }} onKeyDown={e => e.key === "Enter" && ingresar()} placeholder={ph}
                style={{ width: "100%", border: `1px solid ${error ? "#DC2626" : "#DDE3ED"}`, borderRadius: 8, padding: "11px 14px", fontSize: 14, color: "#0F1624", outline: "none", background: "#fff" }} />
            </div>
          ))}
          {error && <p style={{ color: "#DC2626", fontSize: 13, marginBottom: 12 }}>Revisa tus credenciales</p>}
          <button onClick={ingresar} style={{ width: "100%", background: "#7C3AED", color: "#fff", border: "none", padding: "13px 0", borderRadius: 9, fontWeight: 600, fontSize: 15, cursor: "pointer", marginTop: 8 }}>Ingresar →</button>
          <button onClick={() => navigate("landing")} style={{ display: "block", width: "100%", textAlign: "center", background: "transparent", border: "none", color: "#9AA3B8", fontSize: 13, cursor: "pointer", marginTop: 16 }}>← Volver al inicio</button>
        </div>
      </div>
    </div>
  );
}
