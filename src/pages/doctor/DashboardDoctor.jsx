import { useState } from "react";

const pacientesIniciales = [
  { id: 1, nombre: "Andrés Martínez", email: "andres@mail.com", telefono: "300 111 2233", servicio: "Quiropraxia", ultima: "2026-05-10", activo: true },
  { id: 2, nombre: "Laura Pedraza", email: "laura@mail.com", telefono: "311 444 5566", servicio: "Revisión Médica", ultima: "2026-05-12", activo: true },
  { id: 3, nombre: "Camilo Ríos", email: "camilo@mail.com", telefono: "320 777 8899", servicio: "Asesoría Deportiva", ultima: "2026-05-14", activo: true },
];
const citas = [
  { dia: "Hoy", hora: "10:00", paciente: "María López", servicio: "Revisión Médica", estado: "Confirmada" },
  { dia: "Hoy", hora: "14:00", paciente: "Jorge Ruiz", servicio: "Quiropraxia", estado: "Confirmada" },
  { dia: "Mañana", hora: "09:00", paciente: "Sofía Castro", servicio: "Medicina Natural", estado: "Pendiente" },
  { dia: "Mañana", hora: "11:00", paciente: "Andrés Martínez", servicio: "Quiropraxia", estado: "Confirmada" },
];
const historiasBase = {
  1: { peso: "75 kg", talla: "1.78 m", alergias: "Ninguna", diagnostico: "Tensión muscular lumbar", tratamiento: "Ajuste quiropráctico semanal por 4 semanas.", notas: "Paciente responde bien al tratamiento." },
  2: { peso: "62 kg", talla: "1.65 m", alergias: "Penicilina", diagnostico: "Chequeo general", tratamiento: "Vitamina D + Omega 3.", notas: "Niveles de hierro bajo, seguimiento en 1 mes." },
  3: { peso: "82 kg", talla: "1.80 m", alergias: "Ninguna", diagnostico: "Asesoría deportiva", tratamiento: "Creatina + Whey Protein.", notas: "Objetivo: ganar masa muscular." },
};

const TAG = ({ color, bg, children }) => (
  <span style={{ background: bg, color, fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 20 }}>{children}</span>
);

export default function DashboardDoctor({ onLogout }) {
  const [tab, setTab] = useState("dashboard");
  const [pacientes, setPacientes] = useState(pacientesIniciales);
  const [historias, setHistorias] = useState(historiasBase);
  const [modalHistoria, setModalHistoria] = useState(null);
  const [editando, setEditando] = useState(false);
  const [hForm, setHForm] = useState({});
  const [modalNuevo, setModalNuevo] = useState(false);
  const [modalEliminar, setModalEliminar] = useState(null);
  const [nuevo, setNuevo] = useState({ nombre: "", email: "", telefono: "", servicio: "" });
  const [banner, setBanner] = useState(null);

  const tabs = [{ key: "dashboard", label: "Dashboard", icon: "📊" }, { key: "citas", label: "Citas", icon: "📅" }, { key: "pacientes", label: "Pacientes", icon: "👥" }];

  const crearPaciente = () => {
    const id = Date.now();
    setPacientes(p => [...p, { ...nuevo, id, ultima: new Date().toISOString().split("T")[0], activo: true }]);
    setBanner(`Cuenta creada para ${nuevo.nombre}. Se envió un correo con sus credenciales de acceso.`);
    setNuevo({ nombre: "", email: "", telefono: "", servicio: "" });
    setModalNuevo(false);
    setTimeout(() => setBanner(null), 5000);
  };

  const Modal = ({ children, onClose, maxW = 520 }) => (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(15,22,36,0.4)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24, backdropFilter: "blur(4px)" }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: 20, padding: "36px 40px", width: "100%", maxWidth: maxW, border: "1px solid #DDE3ED", boxShadow: "0 8px 48px rgba(0,0,0,0.12)", position: "relative", maxHeight: "88vh", overflowY: "auto" }}>
        <button onClick={onClose} style={{ position: "absolute", top: 18, right: 18, background: "#F7F9FC", border: "1px solid #DDE3ED", borderRadius: 8, width: 32, height: 32, cursor: "pointer", fontSize: 16, color: "#9AA3B8" }}>✕</button>
        {children}
      </div>
    </div>
  );

  const Field = ({ label, val, editing, field, form, setForm }) => (
    <div style={{ marginBottom: 16 }}>
      <label style={{ fontSize: 11, fontWeight: 600, color: "#9AA3B8", textTransform: "uppercase", letterSpacing: 0.5, display: "block", marginBottom: 6 }}>{label}</label>
      {editing
        ? <input value={form[field] || ""} onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))} style={{ width: "100%", border: "1px solid #DDE3ED", borderRadius: 8, padding: "10px 12px", fontSize: 14, color: "#0F1624", outline: "none", background: "#F7F9FC" }} />
        : <p style={{ fontSize: 14, color: "#0F1624", background: "#F7F9FC", padding: "10px 14px", borderRadius: 8 }}>{val || "—"}</p>}
    </div>
  );

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#F7F9FC" }}>

      {/* SIDEBAR */}
      <aside style={{ width: 240, background: "#fff", borderRight: "1px solid #DDE3ED", display: "flex", flexDirection: "column", padding: "28px 16px", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 40, paddingLeft: 8 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg, #1A56DB, #0E9488)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
          </div>
          <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: 17 }}>Medic<span style={{ color: "#1A56DB" }}>Home</span></span>
        </div>

        <p style={{ fontSize: 10, fontWeight: 700, color: "#DDE3ED", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8, paddingLeft: 8 }}>Menú</p>
        {tabs.map(({ key, label, icon }) => (
          <button key={key} onClick={() => setTab(key)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 9, border: "none", cursor: "pointer", marginBottom: 2, background: tab === key ? "#EBF0FD" : "transparent", color: tab === key ? "#1A56DB" : "#5A6480", fontWeight: tab === key ? 600 : 400, fontSize: 14, textAlign: "left", width: "100%" }}>
            <span style={{ fontSize: 16 }}>{icon}</span>{label}
          </button>
        ))}

        <div style={{ marginTop: "auto", borderTop: "1px solid #EFF3F8", paddingTop: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg, #1A56DB, #0E9488)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 14 }}>CS</div>
            <div>
              <p style={{ fontSize: 13, fontWeight: 600, color: "#0F1624" }}>Dr. Carlos Sánchez</p>
              <p style={{ fontSize: 11, color: "#9AA3B8" }}>Medicina Alternativa</p>
            </div>
          </div>
          <button onClick={onLogout} style={{ width: "100%", background: "transparent", border: "1px solid #DDE3ED", color: "#9AA3B8", padding: "9px 0", borderRadius: 8, fontSize: 13, cursor: "pointer" }}>Cerrar sesión</button>
        </div>
      </aside>

      {/* MAIN */}
      <main style={{ flex: 1, overflowY: "auto" }}>
        <div style={{ padding: "36px 44px" }}>

          {banner && (
            <div style={{ background: "#ECFDF5", border: "1px solid #BBF7D0", borderRadius: 10, padding: "12px 18px", marginBottom: 24, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <p style={{ fontSize: 13, color: "#059669" }}>✅ {banner}</p>
              <button onClick={() => setBanner(null)} style={{ background: "transparent", border: "none", color: "#9AA3B8", cursor: "pointer", fontSize: 16 }}>✕</button>
            </div>
          )}

          {/* DASHBOARD */}
          {tab === "dashboard" && (
            <>
              <div style={{ marginBottom: 32 }}>
                <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 30, color: "#0F1624", marginBottom: 4 }}>Buenos días, Dr. Sánchez</h1>
                <p style={{ color: "#9AA3B8", fontSize: 14 }}>Aquí está el resumen de hoy — {new Date().toLocaleDateString("es-CO", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 32 }}>
                {[
                  { icon: "👥", label: "Pacientes", val: pacientes.length, color: "#1A56DB", bg: "#EBF0FD" },
                  { icon: "📅", label: "Citas hoy", val: 2, color: "#059669", bg: "#ECFDF5" },
                  { icon: "⏳", label: "Pendientes", val: 1, color: "#D97706", bg: "#FEF3C7" },
                  { icon: "⭐", label: "Calificación", val: "5.0", color: "#7C3AED", bg: "#F3EFFE" },
                ].map(({ icon, label, val, color, bg }) => (
                  <div key={label} style={{ background: "#fff", border: "1px solid #DDE3ED", borderRadius: 14, padding: "20px 22px" }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, marginBottom: 16 }}>{icon}</div>
                    <p style={{ fontSize: 26, fontWeight: 700, color, marginBottom: 2 }}>{val}</p>
                    <p style={{ fontSize: 12, color: "#9AA3B8" }}>{label}</p>
                  </div>
                ))}
              </div>
              <h3 style={{ fontSize: 16, fontWeight: 600, color: "#0F1624", marginBottom: 16 }}>Próximas citas</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {citas.map((c, i) => (
                  <div key={i} style={{ background: "#fff", border: "1px solid #DDE3ED", borderRadius: 12, padding: "18px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <p style={{ fontWeight: 600, fontSize: 14, color: "#0F1624", marginBottom: 3 }}>{c.paciente}</p>
                      <p style={{ fontSize: 12, color: "#9AA3B8" }}>{c.servicio}</p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <TAG color={c.dia === "Hoy" ? "#1A56DB" : "#5A6480"} bg={c.dia === "Hoy" ? "#EBF0FD" : "#F7F9FC"}>{c.dia}</TAG>
                      <p style={{ fontSize: 14, fontWeight: 700, color: "#0F1624", marginTop: 6 }}>{c.hora}</p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* CITAS */}
          {tab === "citas" && (
            <>
              <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 30, color: "#0F1624", marginBottom: 32 }}>Calendario de citas</h1>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {citas.map((c, i) => (
                  <div key={i} style={{ background: "#fff", border: "1px solid #DDE3ED", borderRadius: 12, padding: "18px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
                      <div style={{ background: "#EBF0FD", borderRadius: 10, padding: "10px 18px", textAlign: "center", minWidth: 80 }}>
                        <p style={{ fontSize: 11, color: "#1A56DB", fontWeight: 600 }}>{c.dia}</p>
                        <p style={{ fontSize: 20, fontWeight: 700, color: "#0F1624" }}>{c.hora}</p>
                      </div>
                      <div>
                        <p style={{ fontWeight: 600, fontSize: 15, color: "#0F1624", marginBottom: 3 }}>{c.paciente}</p>
                        <p style={{ fontSize: 13, color: "#9AA3B8" }}>{c.servicio}</p>
                      </div>
                    </div>
                    <TAG color={c.estado === "Confirmada" ? "#059669" : "#D97706"} bg={c.estado === "Confirmada" ? "#ECFDF5" : "#FEF3C7"}>{c.estado}</TAG>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* PACIENTES */}
          {tab === "pacientes" && (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
                <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 30, color: "#0F1624" }}>Pacientes</h1>
                <button onClick={() => setModalNuevo(true)} style={{ background: "#1A56DB", color: "#fff", border: "none", padding: "10px 20px", borderRadius: 9, fontWeight: 600, fontSize: 13, cursor: "pointer" }}>+ Nuevo paciente</button>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {pacientes.map(p => (
                  <div key={p.id} style={{ background: "#fff", border: "1px solid #DDE3ED", borderRadius: 12, padding: "18px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                      <div style={{ width: 42, height: 42, borderRadius: "50%", background: "#EBF0FD", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 15, color: "#1A56DB" }}>{p.nombre[0]}</div>
                      <div>
                        <p style={{ fontWeight: 600, fontSize: 15, color: "#0F1624", marginBottom: 2 }}>{p.nombre}</p>
                        <p style={{ fontSize: 12, color: "#9AA3B8" }}>{p.email} · {p.servicio}</p>
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button onClick={() => { setModalHistoria(p); setHForm(historias[p.id] || {}); setEditando(false); }} style={{ background: "#EBF0FD", border: "none", color: "#1A56DB", padding: "8px 14px", borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Historia clínica</button>
                      <button onClick={() => setModalEliminar(p)} style={{ background: "#FEF2F2", border: "none", color: "#DC2626", padding: "8px 14px", borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Eliminar</button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </main>

      {/* MODAL HISTORIA */}
      {modalHistoria && (
        <Modal onClose={() => setModalHistoria(null)}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
            <div style={{ width: 44, height: 44, borderRadius: "50%", background: "#EBF0FD", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 16, color: "#1A56DB" }}>{modalHistoria.nombre[0]}</div>
            <div>
              <p style={{ fontSize: 11, color: "#1A56DB", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>Historia Clínica</p>
              <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 22, color: "#0F1624" }}>{modalHistoria.nombre}</h3>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {[["peso", "Peso"], ["talla", "Talla"], ["alergias", "Alergias"], ["diagnostico", "Diagnóstico"]].map(([k, l]) => (
              <Field key={k} label={l} field={k} val={historias[modalHistoria.id]?.[k]} editing={editando} form={hForm} setForm={setHForm} />
            ))}
          </div>
          {[["tratamiento", "Tratamiento"], ["notas", "Notas clínicas"]].map(([k, l]) => (
            <Field key={k} label={l} field={k} val={historias[modalHistoria.id]?.[k]} editing={editando} form={hForm} setForm={setHForm} />
          ))}
          <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
            {editando
              ? <button onClick={() => { setHistorias(h => ({ ...h, [modalHistoria.id]: hForm })); setEditando(false); }} style={{ flex: 1, background: "#1A56DB", color: "#fff", border: "none", padding: "11px 0", borderRadius: 9, fontWeight: 600, cursor: "pointer" }}>Guardar cambios</button>
              : <button onClick={() => setEditando(true)} style={{ flex: 1, background: "#EBF0FD", color: "#1A56DB", border: "none", padding: "11px 0", borderRadius: 9, fontWeight: 600, cursor: "pointer" }}>✏️ Editar</button>}
            <button style={{ flex: 1, background: "#F7F9FC", color: "#5A6480", border: "1px solid #DDE3ED", padding: "11px 0", borderRadius: 9, fontWeight: 600, cursor: "pointer" }}>⬇️ Descargar PDF</button>
          </div>
        </Modal>
      )}

      {/* MODAL NUEVO */}
      {modalNuevo && (
        <Modal onClose={() => setModalNuevo(false)} maxW={440}>
          <p style={{ fontSize: 11, color: "#1A56DB", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6 }}>Nuevo paciente</p>
          <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 24, color: "#0F1624", marginBottom: 24 }}>Crear cuenta</h3>
          {[["nombre", "Nombre completo", "Juan Pérez"], ["email", "Correo electrónico", "juan@correo.com"], ["telefono", "Teléfono", "+57 300 000 0000"], ["servicio", "Servicio principal", "Quiropraxia"]].map(([k, l, ph]) => (
            <div key={k} style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 13, fontWeight: 500, color: "#0F1624", display: "block", marginBottom: 6 }}>{l}</label>
              <input value={nuevo[k]} onChange={e => setNuevo(f => ({ ...f, [k]: e.target.value }))} placeholder={ph} style={{ width: "100%", border: "1px solid #DDE3ED", borderRadius: 8, padding: "10px 14px", fontSize: 14, color: "#0F1624", outline: "none", background: "#F7F9FC" }} />
            </div>
          ))}
          <div style={{ background: "#EBF0FD", borderRadius: 8, padding: "10px 14px", marginBottom: 20, fontSize: 12, color: "#1A56DB" }}>
            📧 Se enviará un correo con las credenciales de acceso al paciente.
          </div>
          <button onClick={crearPaciente} style={{ width: "100%", background: "#1A56DB", color: "#fff", border: "none", padding: "12px 0", borderRadius: 9, fontWeight: 600, fontSize: 14, cursor: "pointer" }}>Crear y enviar correo</button>
        </Modal>
      )}

      {/* MODAL ELIMINAR */}
      {modalEliminar && (
        <Modal onClose={() => setModalEliminar(null)} maxW={380}>
          <div style={{ textAlign: "center" }}>
            <div style={{ width: 56, height: 56, borderRadius: "50%", background: "#FEF2F2", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, margin: "0 auto 20px" }}>⚠️</div>
            <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 22, color: "#0F1624", marginBottom: 10 }}>¿Eliminar paciente?</h3>
            <p style={{ color: "#9AA3B8", fontSize: 14, marginBottom: 28 }}>Se eliminará a <strong style={{ color: "#0F1624" }}>{modalEliminar.nombre}</strong> y todos sus datos. Esta acción no se puede deshacer.</p>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => setModalEliminar(null)} style={{ flex: 1, background: "#F7F9FC", border: "1px solid #DDE3ED", color: "#5A6480", padding: "11px 0", borderRadius: 9, fontWeight: 600, cursor: "pointer" }}>Cancelar</button>
              <button onClick={() => { setPacientes(p => p.filter(x => x.id !== modalEliminar.id)); setModalEliminar(null); }} style={{ flex: 1, background: "#DC2626", border: "none", color: "#fff", padding: "11px 0", borderRadius: 9, fontWeight: 600, cursor: "pointer" }}>Eliminar</button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
