import { useState } from "react";

const info = [
  { icon: "📍", titulo: "Dirección", lineas: ["Carrera 18 # 12-46, El Palmar", "La Ceja, Antioquia, Colombia"] },
  { icon: "📞", titulo: "Teléfono y WhatsApp", lineas: ["+57 324 529 5655", "Lun – Sáb · 8am – 6pm"] },
  { icon: "✉️", titulo: "Correo electrónico", lineas: ["contacto@medichomecs.com", "Respuesta en menos de 24h"] },
  { icon: "🕐", titulo: "Horario de atención", lineas: ["Lunes a Viernes: 8:00am – 6:00pm", "Sábados: 8:00am – 1:00pm"] },
];

const faqs = [
  { q: "¿Necesito cita para ser atendido?", r: "Sí, recomendamos agendar tu cita con anticipación para garantizar disponibilidad. Puedes hacerlo en línea sin necesidad de crear una cuenta." },
  { q: "¿Los suplementos que venden son certificados?", r: "Todos nuestros productos pasan por control de calidad y son asesorados por nuestra química farmacéutica. Solo ofrecemos marcas reconocidas y certificadas." },
  { q: "¿El Dr. Sánchez atiende a domicilio?", r: "Por el momento la atención es presencial en nuestra sede de La Ceja. Estamos evaluando opciones de teleconsulta para el futuro." },
  { q: "¿Tienen convenios con EPS o seguros médicos?", r: "Actualmente somos un centro de medicina alternativa de atención particular. Emitimos facturas para reembolso con seguros complementarios." },
];

export default function Contacto() {
  const [form, setForm] = useState({ nombre: "", email: "", telefono: "", asunto: "", mensaje: "" });
  const [enviado, setEnviado] = useState(false);
  const [faqOpen, setFaqOpen] = useState(null);

  const enviar = () => {
    if (form.nombre && form.email && form.mensaje) setEnviado(true);
  };

  return (
    <div style={{ background: "#F7F9FC", minHeight: "100vh" }}>

      {/* HERO */}
      <section style={{ background: "#fff", borderBottom: "1px solid #DDE3ED", padding: "64px 40px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: "#1A56DB", letterSpacing: 1, textTransform: "uppercase" }}>Contáctanos</span>
          <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 48, color: "#0F1624", marginTop: 10, marginBottom: 16, letterSpacing: -0.5 }}>Estamos para ayudarte</h1>
          <p style={{ fontSize: 17, color: "#5A6480", maxWidth: 520, lineHeight: 1.7 }}>
            Escríbenos, llámanos o visítanos. Nuestro equipo responde con gusto cualquier inquietud sobre nuestros servicios.
          </p>
        </div>
      </section>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "64px 40px" }}>

        {/* INFO + FORMULARIO */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 32, marginBottom: 64 }}>

          {/* Info */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {info.map(({ icon, titulo, lineas }) => (
              <div key={titulo} style={{ background: "#fff", border: "1px solid #DDE3ED", borderRadius: 16, padding: "22px 24px", display: "flex", gap: 16, alignItems: "flex-start" }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: "#EBF0FD", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{icon}</div>
                <div>
                  <p style={{ fontWeight: 600, fontSize: 14, color: "#0F1624", marginBottom: 4 }}>{titulo}</p>
                  {lineas.map(l => <p key={l} style={{ fontSize: 13, color: "#5A6480", lineHeight: 1.6 }}>{l}</p>)}
                </div>
              </div>
            ))}

            {/* Mapa placeholder */}
            <div style={{ background: "#EBF0FD", border: "1px solid #DDE3ED", borderRadius: 16, height: 160, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8 }}>
              <span style={{ fontSize: 32 }}>🗺️</span>
              <p style={{ fontSize: 13, color: "#1A56DB", fontWeight: 600 }}>Ver en Google Maps</p>
              <p style={{ fontSize: 11, color: "#9AA3B8" }}>Carrera 18 # 12-46, La Ceja</p>
            </div>
          </div>

          {/* Formulario */}
          <div style={{ background: "#fff", border: "1px solid #DDE3ED", borderRadius: 20, padding: "36px 40px" }}>
            {enviado ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{ width: 64, height: 64, borderRadius: "50%", background: "#ECFDF5", border: "2px solid #BBF7D0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, margin: "0 auto 20px" }}>✅</div>
                <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 26, color: "#0F1624", marginBottom: 10 }}>¡Mensaje enviado!</h3>
                <p style={{ color: "#5A6480", fontSize: 15, lineHeight: 1.6 }}>Gracias por contactarnos, <strong>{form.nombre}</strong>. Te responderemos en menos de 24 horas al correo <strong style={{ color: "#1A56DB" }}>{form.email}</strong>.</p>
                <button onClick={() => { setEnviado(false); setForm({ nombre: "", email: "", telefono: "", asunto: "", mensaje: "" }); }} style={{ marginTop: 24, background: "transparent", border: "1px solid #DDE3ED", color: "#5A6480", padding: "10px 20px", borderRadius: 8, fontSize: 13, cursor: "pointer" }}>Enviar otro mensaje</button>
              </div>
            ) : (
              <>
                <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 26, color: "#0F1624", marginBottom: 24 }}>Envíanos un mensaje</h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
                  {[["nombre", "Nombre completo", "Juan Pérez"], ["telefono", "Teléfono (opcional)", "+57 300 000 0000"]].map(([k, l, ph]) => (
                    <div key={k}>
                      <label style={{ fontSize: 12, fontWeight: 500, color: "#5A6480", display: "block", marginBottom: 6 }}>{l}</label>
                      <input value={form[k]} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} placeholder={ph} style={{ width: "100%", border: "1px solid #DDE3ED", borderRadius: 8, padding: "10px 14px", fontSize: 14, color: "#0F1624", outline: "none", background: "#fff" }} />
                    </div>
                  ))}
                </div>
                {[["email", "Correo electrónico", "juan@correo.com"], ["asunto", "Asunto", "Información sobre quiropraxia"]].map(([k, l, ph]) => (
                  <div key={k} style={{ marginBottom: 14 }}>
                    <label style={{ fontSize: 12, fontWeight: 500, color: "#5A6480", display: "block", marginBottom: 6 }}>{l}</label>
                    <input value={form[k]} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} placeholder={ph} style={{ width: "100%", border: "1px solid #DDE3ED", borderRadius: 8, padding: "10px 14px", fontSize: 14, color: "#0F1624", outline: "none", background: "#fff" }} />
                  </div>
                ))}
                <div style={{ marginBottom: 22 }}>
                  <label style={{ fontSize: 12, fontWeight: 500, color: "#5A6480", display: "block", marginBottom: 6 }}>Mensaje</label>
                  <textarea value={form.mensaje} onChange={e => setForm(f => ({ ...f, mensaje: e.target.value }))} placeholder="Cuéntanos en qué podemos ayudarte…" rows={5} style={{ width: "100%", border: "1px solid #DDE3ED", borderRadius: 8, padding: "10px 14px", fontSize: 14, color: "#0F1624", resize: "none", outline: "none", background: "#fff" }} />
                </div>
                <button onClick={enviar} style={{ width: "100%", background: "#1A56DB", color: "#fff", border: "none", padding: "13px 0", borderRadius: 10, fontWeight: 600, fontSize: 14, cursor: "pointer" }}>Enviar mensaje →</button>
                <p style={{ fontSize: 11, color: "#9AA3B8", textAlign: "center", marginTop: 10 }}>También puedes escribirnos directamente a contacto@medichomecs.com</p>
              </>
            )}
          </div>
        </div>

        {/* FAQS */}
        <div>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: "#1A56DB", letterSpacing: 1, textTransform: "uppercase" }}>Preguntas frecuentes</span>
            <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 36, color: "#0F1624", marginTop: 10, letterSpacing: -0.5 }}>¿Tienes dudas?</h2>
          </div>
          <div style={{ maxWidth: 760, margin: "0 auto", display: "flex", flexDirection: "column", gap: 10 }}>
            {faqs.map(({ q, r }, i) => (
              <div key={i} style={{ background: "#fff", border: "1px solid #DDE3ED", borderRadius: 14, overflow: "hidden" }}>
                <button onClick={() => setFaqOpen(faqOpen === i ? null : i)} style={{ width: "100%", background: "transparent", border: "none", padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", textAlign: "left" }}>
                  <span style={{ fontSize: 15, fontWeight: 600, color: "#0F1624" }}>{q}</span>
                  <span style={{ fontSize: 20, color: "#9AA3B8", transform: faqOpen === i ? "rotate(45deg)" : "none", transition: "transform 0.2s", flexShrink: 0, marginLeft: 16 }}>+</span>
                </button>
                {faqOpen === i && (
                  <div style={{ padding: "0 24px 20px", borderTop: "1px solid #EFF3F8" }}>
                    <p style={{ fontSize: 14, color: "#5A6480", lineHeight: 1.7, paddingTop: 16 }}>{r}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
