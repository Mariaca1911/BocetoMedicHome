import { useState } from "react";
const horas = ["08:00","09:00","10:00","11:00","14:00","15:00","16:00","17:00"];
const servicios = ["Revisión Médica","Quiropraxia","Asesoría Deportiva","Subroterapia","Medicina Natural","Suplementación"];
const meses = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
function getDias(y, m) { return { first: new Date(y, m, 1).getDay(), total: new Date(y, m + 1, 0).getDate() }; }

export default function Citas({ navigate }) {
  const hoy = new Date();
  const [mes, setMes] = useState(hoy.getMonth());
  const [anio, setAnio] = useState(hoy.getFullYear());
  const [dia, setDia] = useState(null);
  const [hora, setHora] = useState(null);
  const [servicio, setServicio] = useState("");
  const [form, setForm] = useState({ nombre: "", telefono: "", email: "", motivo: "" });
  const [ok, setOk] = useState(false);
  const { first, total } = getDias(anio, mes);
  const confirmar = () => { if (dia && hora && servicio && form.nombre && form.email) setOk(true); };

  if (ok) return (
    <div style={{ minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#F7F9FC" }}>
      <div style={{ textAlign: "center", maxWidth: 440, padding: 40 }}>
        <div style={{ width: 72, height: 72, borderRadius: "50%", background: "#ECFDF5", border: "2px solid #BBF7D0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, margin: "0 auto 24px" }}>✅</div>
        <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 32, color: "#0F1624", marginBottom: 12 }}>¡Cita confirmada!</h2>
        <p style={{ color: "#5A6480", fontSize: 15, lineHeight: 1.7, marginBottom: 8 }}>Tu cita fue agendada para el <strong style={{ color: "#1A56DB" }}>{dia} de {meses[mes]}</strong> a las <strong style={{ color: "#1A56DB" }}>{hora}</strong>.</p>
        <p style={{ color: "#9AA3B8", fontSize: 13, marginBottom: 32 }}>Recibirás una confirmación en <strong>{form.email}</strong>.</p>
        <button onClick={() => navigate("landing")} style={{ background: "#1A56DB", color: "#fff", border: "none", padding: "13px 28px", borderRadius: 10, fontWeight: 600, fontSize: 14, cursor: "pointer" }}>Volver al inicio</button>
      </div>
    </div>
  );

  return (
    <div style={{ background: "#F7F9FC", minHeight: "100vh" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 40px" }}>
        <button onClick={() => navigate("landing")} style={{ background: "transparent", border: "none", color: "#9AA3B8", fontSize: 13, cursor: "pointer", marginBottom: 12, padding: 0 }}>← Volver</button>
        <div style={{ marginBottom: 40 }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: "#1A56DB", letterSpacing: 1, textTransform: "uppercase" }}>Sin registro requerido</span>
          <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 38, color: "#0F1624", marginTop: 8, letterSpacing: -0.5 }}>Agendar cita</h1>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
          <div>
            <div style={{ background: "#fff", border: "1px solid #DDE3ED", borderRadius: 16, padding: 28, marginBottom: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                <button onClick={() => { if (mes === 0) { setMes(11); setAnio(a => a-1); } else setMes(m => m-1); }} style={{ background: "transparent", border: "1px solid #DDE3ED", borderRadius: 8, width: 32, height: 32, cursor: "pointer", fontSize: 16, color: "#5A6480" }}>‹</button>
                <span style={{ fontWeight: 600, fontSize: 15, color: "#0F1624" }}>{meses[mes]} {anio}</span>
                <button onClick={() => { if (mes === 11) { setMes(0); setAnio(a => a+1); } else setMes(m => m+1); }} style={{ background: "transparent", border: "1px solid #DDE3ED", borderRadius: 8, width: 32, height: 32, cursor: "pointer", fontSize: 16, color: "#5A6480" }}>›</button>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", marginBottom: 8 }}>
                {["Do","Lu","Ma","Mi","Ju","Vi","Sa"].map(d => <div key={d} style={{ textAlign: "center", fontSize: 11, fontWeight: 600, color: "#9AA3B8", padding: "4px 0" }}>{d}</div>)}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 3 }}>
                {Array.from({ length: first }).map((_, i) => <div key={`e${i}`} />)}
                {Array.from({ length: total }, (_, i) => i + 1).map(d => {
                  const past = new Date(anio, mes, d) < new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
                  const sel = dia === d;
                  return <button key={d} disabled={past} onClick={() => setDia(d)} style={{ padding: "8px 4px", borderRadius: 8, border: "none", fontSize: 13, cursor: past ? "default" : "pointer", background: sel ? "#1A56DB" : "transparent", color: past ? "#DDE3ED" : sel ? "#fff" : "#0F1624", fontWeight: sel ? 700 : 400 }}>{d}</button>;
                })}
              </div>
            </div>
            {dia && (
              <div style={{ background: "#fff", border: "1px solid #DDE3ED", borderRadius: 16, padding: 24 }}>
                <p style={{ fontSize: 13, fontWeight: 600, color: "#0F1624", marginBottom: 14 }}>Horarios disponibles</p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
                  {horas.map(h => <button key={h} onClick={() => setHora(h)} style={{ padding: "9px 0", borderRadius: 8, fontSize: 13, cursor: "pointer", background: hora === h ? "#1A56DB" : "#F7F9FC", border: hora === h ? "none" : "1px solid #DDE3ED", color: hora === h ? "#fff" : "#0F1624", fontWeight: hora === h ? 600 : 400 }}>{h}</button>)}
                </div>
              </div>
            )}
          </div>
          <div style={{ background: "#fff", border: "1px solid #DDE3ED", borderRadius: 16, padding: 28 }}>
            <h3 style={{ fontSize: 18, fontWeight: 600, color: "#0F1624", marginBottom: 24 }}>Tus datos</h3>
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 12, fontWeight: 500, color: "#5A6480", display: "block", marginBottom: 6 }}>Servicio</label>
              <select value={servicio} onChange={e => setServicio(e.target.value)} style={{ width: "100%", border: "1px solid #DDE3ED", borderRadius: 8, padding: "10px 14px", fontSize: 14, color: servicio ? "#0F1624" : "#9AA3B8", outline: "none", background: "#fff" }}>
                <option value="">Selecciona un servicio</option>
                {servicios.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            {[["nombre", "Nombre completo", "Juan Pérez"], ["telefono", "Teléfono", "+57 300 000 0000"], ["email", "Correo electrónico", "juan@correo.com"]].map(([k, l, ph]) => (
              <div key={k} style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 12, fontWeight: 500, color: "#5A6480", display: "block", marginBottom: 6 }}>{l}</label>
                <input value={form[k]} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} placeholder={ph} style={{ width: "100%", border: "1px solid #DDE3ED", borderRadius: 8, padding: "10px 14px", fontSize: 14, color: "#0F1624", outline: "none", background: "#fff" }} />
              </div>
            ))}
            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 12, fontWeight: 500, color: "#5A6480", display: "block", marginBottom: 6 }}>Motivo de consulta</label>
              <textarea value={form.motivo} onChange={e => setForm(f => ({ ...f, motivo: e.target.value }))} placeholder="Describe brevemente tu motivo…" rows={3} style={{ width: "100%", border: "1px solid #DDE3ED", borderRadius: 8, padding: "10px 14px", fontSize: 14, color: "#0F1624", resize: "none", outline: "none", background: "#fff" }} />
            </div>
            {dia && hora && (
              <div style={{ background: "#EBF0FD", borderRadius: 9, padding: "12px 16px", marginBottom: 16, fontSize: 13, color: "#1A56DB", fontWeight: 500 }}>
                📅 {dia} de {meses[mes]} · {hora}
              </div>
            )}
            <button onClick={confirmar} style={{ width: "100%", background: "#1A56DB", color: "#fff", border: "none", padding: "13px 0", borderRadius: 10, fontWeight: 600, fontSize: 14, cursor: "pointer" }}>Confirmar cita →</button>
            <p style={{ fontSize: 11, color: "#9AA3B8", textAlign: "center", marginTop: 10 }}>Sin registro · La cita se reflejará en el calendario del Dr. Sánchez</p>
          </div>
        </div>
      </div>
    </div>
  );
}
