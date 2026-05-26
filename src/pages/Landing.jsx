import { useState, useRef, useEffect } from "react";

const S = {
  blue: "#1A56DB", blueLt: "#EBF0FD", blueMid: "#3B6FE8",
  teal: "#0E9488", tealLt: "#E6F6F4",
  text: "#0F1624", muted: "#5A6480", subtle: "#9AA3B8",
  border: "#DDE3ED", bg: "#F7F9FC", surface: "#fff",
};

const servicios = [
  { icon: "🩺", color: S.blue, bg: S.blueLt, titulo: "Revisión Médica", desc: "Consulta general y evaluación integral de salud personalizada." },
  { icon: "🦴", color: "#7C3AED", bg: "#F3EFFE", titulo: "Quiropraxia", desc: "Ajustes vertebrales para aliviar dolor de espalda, cuello y articulaciones." },
  { icon: "💊", color: S.teal, bg: S.tealLt, titulo: "Suplementos", desc: "Proteínas, vitaminas y suplementos de alta calidad certificados." },
  { icon: "⚡", color: "#D97706", bg: "#FEF3C7", titulo: "Subroterapia", desc: "Estimulación muscular para recuperación y bienestar físico." },
  { icon: "🌿", color: "#059669", bg: "#ECFDF5", titulo: "Medicina Natural", desc: "Tratamientos alternativos con enfoque en medicina integrativa." },
  { icon: "🏋️", color: "#DC2626", bg: "#FEF2F2", titulo: "Asesoría Deportiva", desc: "Planes personalizados de entrenamiento y nutrición deportiva." },
];

const testimonios = [
  { nombre: "Andrés M.", cargo: "Paciente desde 2024", texto: "El Dr. Carlos me cambió la vida. Llevaba años con dolor de espalda y en 3 sesiones de quiropraxia mejoré muchísimo.", stars: 5 },
  { nombre: "Laura P.", cargo: "Paciente desde 2023", texto: "Excelente atención, muy profesional y humano. Los suplementos que me recomendó son de primera calidad.", stars: 5 },
  { nombre: "Camilo R.", cargo: "Deportista", texto: "La asesoría deportiva fue clave para mi preparación. Resultados increíbles en muy poco tiempo.", stars: 5 },
  { nombre: "Marcela G.", cargo: "Paciente activa", texto: "Me encantó la medicina natural. Un enfoque diferente y muy efectivo, siempre con seguimiento cercano.", stars: 5 },
];

const botRespuestas = {
  quiro: "La quiropraxia con el Dr. Carlos consiste en ajustes vertebrales que alivian dolor de espalda, cuello y articulaciones. Las sesiones duran ~45 min. ¿Te gustaría agendar una?",
  supl: "Contamos con proteínas Whey, Creatina, Omega 3, Colágeno y más. Todo certificado y recomendado según tu objetivo. También los encuentras en nuestra tienda virtual.",
  cita: "Puedes agendar tu cita en la sección 'Agendar cita', sin necesidad de crear cuenta. Elige el día, la hora y el servicio.",
  precio: "Los precios varían según el servicio. Una consulta general parte desde $60.000 COP. Escríbenos al +57 324 529 5655 para un presupuesto personalizado.",
  ubic: "Estamos en La Ceja, Antioquia — Carrera 18 # 12-46, El Palmar. Atendemos de lunes a sábado.",
  hora: "Atendemos lunes a viernes 8am–6pm y sábados 8am–1pm. Puedes agendar en línea 24/7.",
  def: "Gracias por tu mensaje. Para información más detallada escríbenos al +57 324 529 5655 o agenda una cita. ¿En qué más te ayudo?",
};

function getReply(msg) {
  const m = msg.toLowerCase();
  if (m.match(/quiropra|espalda|columna|cuello/)) return botRespuestas.quiro;
  if (m.match(/suplemento|proteina|proteína|whey|creatina|vitamina/)) return botRespuestas.supl;
  if (m.match(/cita|agendar|turno|consulta|reserva/)) return botRespuestas.cita;
  if (m.match(/precio|costo|valor|cuánto|cuanto|cobr/)) return botRespuestas.precio;
  if (m.match(/ubica|dónde|donde|dirección|direccion/)) return botRespuestas.ubic;
  if (m.match(/horario|hora|cuando|cuándo|abren/)) return botRespuestas.hora;
  return botRespuestas.def;
}

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([{ from: "bot", text: "¡Hola! Soy el asistente de MedicHome CS. ¿En qué puedo ayudarte hoy?" }]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, typing]);

  const send = () => {
    if (!input.trim()) return;
    const txt = input.trim();
    setMsgs(m => [...m, { from: "user", text: txt }]);
    setInput(""); setTyping(true);
    setTimeout(() => { setTyping(false); setMsgs(m => [...m, { from: "bot", text: getReply(txt) }]); }, 800);
  };

  return (
    <>
      <button onClick={() => setOpen(!open)} style={{
        position: "fixed", bottom: 28, right: 28, zIndex: 300,
        width: 54, height: 54, borderRadius: "50%",
        background: "#1A56DB", border: "none", cursor: "pointer",
        display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: "0 4px 24px rgba(26,86,219,0.35)",
      }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {open ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></> : <><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></>}
        </svg>
      </button>
      {open && (
        <div style={{ position: "fixed", bottom: 94, right: 28, zIndex: 300, width: 340, borderRadius: 16, background: "#fff", border: "1px solid #DDE3ED", boxShadow: "0 8px 48px rgba(0,0,0,0.12)", display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <div style={{ background: "linear-gradient(135deg, #1A56DB, #0E9488)", padding: "16px 18px", display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 38, height: 38, borderRadius: "50%", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
            </div>
            <div>
              <p style={{ fontWeight: 600, fontSize: 14, color: "#fff", margin: 0 }}>MedicHome CS</p>
              <p style={{ fontSize: 11, color: "rgba(255,255,255,0.75)", margin: 0 }}>● En línea ahora</p>
            </div>
          </div>
          <div style={{ flex: 1, overflowY: "auto", padding: "16px 14px", maxHeight: 300, display: "flex", flexDirection: "column", gap: 10 }}>
            {msgs.map((m, i) => (
              <div key={i} style={{ display: "flex", justifyContent: m.from === "user" ? "flex-end" : "flex-start" }}>
                <div style={{ maxWidth: "82%", padding: "10px 14px", borderRadius: m.from === "user" ? "14px 14px 4px 14px" : "14px 14px 14px 4px", background: m.from === "user" ? "#1A56DB" : "#F7F9FC", color: m.from === "user" ? "#fff" : "#0F1624", fontSize: 13, lineHeight: 1.5, border: m.from === "bot" ? "1px solid #DDE3ED" : "none" }}>
                  {m.text}
                </div>
              </div>
            ))}
            {typing && <div style={{ display: "flex" }}><div style={{ padding: "10px 14px", borderRadius: "14px 14px 14px 4px", background: "#F7F9FC", border: "1px solid #DDE3ED", fontSize: 13, color: "#9AA3B8" }}>Escribiendo…</div></div>}
            <div ref={endRef} />
          </div>
          <div style={{ padding: "8px 14px", display: "flex", gap: 6, flexWrap: "wrap", borderTop: "1px solid #F0F4F8" }}>
            {["¿Cómo agendar?", "Precios", "Ubicación"].map(s => (
              <button key={s} onClick={() => setInput(s)} style={{ background: "#EBF0FD", border: "none", color: "#1A56DB", padding: "4px 10px", borderRadius: 6, fontSize: 11, fontWeight: 500, cursor: "pointer" }}>{s}</button>
            ))}
          </div>
          <div style={{ padding: "10px 14px 14px", display: "flex", gap: 8 }}>
            <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} placeholder="Escribe tu pregunta…" style={{ flex: 1, background: "#F7F9FC", border: "1px solid #DDE3ED", borderRadius: 8, padding: "9px 12px", fontSize: 13, color: "#0F1624", outline: "none" }} />
            <button onClick={send} style={{ background: "#1A56DB", border: "none", borderRadius: 8, width: 36, height: 36, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default function Landing({ navigate }) {
  return (
    <div style={{ background: "#F7F9FC" }}>

      {/* HERO */}
      <section style={{ background: "#fff", borderBottom: "1px solid #DDE3ED" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 40px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#EBF0FD", padding: "5px 12px", borderRadius: 20, marginBottom: 24 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#1A56DB" }} />
              <span style={{ fontSize: 12, fontWeight: 600, color: "#1A56DB", letterSpacing: 0.5 }}>La Ceja, Antioquia · Medicina Alternativa</span>
            </div>
            <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 56, lineHeight: 1.08, color: "#0F1624", marginBottom: 20, letterSpacing: -1 }}>
              Tu salud,<br /><em style={{ color: "#1A56DB", fontStyle: "italic" }}>nuestra</em> misión.
            </h1>
            <p style={{ fontSize: 17, color: "#5A6480", lineHeight: 1.75, maxWidth: 440, marginBottom: 36 }}>
              Medicina alternativa, quiropraxia y suplementación de alto rendimiento. Atención personalizada con el Dr. Carlos Sánchez.
            </p>
            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={() => navigate("citas")} style={{ background: "#1A56DB", color: "#fff", border: "none", padding: "14px 28px", borderRadius: 10, fontWeight: 600, fontSize: 15, cursor: "pointer" }}>Agendar cita</button>
              <button onClick={() => navigate("tienda")} style={{ background: "transparent", border: "1px solid #DDE3ED", color: "#5A6480", padding: "14px 24px", borderRadius: 10, fontWeight: 500, fontSize: 15, cursor: "pointer" }}>Ver tienda →</button>
            </div>
            <div style={{ display: "flex", gap: 32, marginTop: 48, paddingTop: 32, borderTop: "1px solid #EFF3F8" }}>
              {[{ val: "+500", lbl: "Pacientes atendidos" }, { val: "6+", lbl: "Especialidades" }, { val: "5★", lbl: "Valoración promedio" }].map(({ val, lbl }) => (
                <div key={lbl}>
                  <p style={{ fontFamily: "'DM Serif Display', serif", fontSize: 28, color: "#1A56DB", lineHeight: 1 }}>{val}</p>
                  <p style={{ fontSize: 12, color: "#9AA3B8", marginTop: 4 }}>{lbl}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Visual right */}
          <div style={{ position: "relative" }}>
            <div style={{ background: "linear-gradient(135deg, #EBF0FD 0%, #E6F6F4 100%)", borderRadius: 24, padding: 32, border: "1px solid #DDE3ED" }}>
              <div style={{ background: "#fff", borderRadius: 16, padding: 24, marginBottom: 16, border: "1px solid #DDE3ED" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: "linear-gradient(135deg, #1A56DB, #0E9488)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                  </div>
                  <div>
                    <p style={{ fontWeight: 600, fontSize: 14, color: "#0F1624" }}>Dr. Carlos Sánchez</p>
                    <p style={{ fontSize: 12, color: "#9AA3B8" }}>Medicina Alternativa · Quiropraxia</p>
                  </div>
                  <div style={{ marginLeft: "auto", background: "#ECFDF5", color: "#059669", fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 20 }}>● Disponible</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {[
                    { icon: "📍", text: "Carrera 18 # 12-46, El Palmar · La Ceja" },
                    { icon: "🕐", text: "Lun – Vie 8am–6pm · Sáb 8am–1pm" },
                    { icon: "📞", text: "+57 324 529 5655" },
                  ].map(({ icon, text }) => (
                    <div key={text} style={{ display: "flex", alignItems: "center", gap: 10, background: "#F7F9FC", borderRadius: 10, padding: "11px 14px", border: "1px solid #EFF3F8" }}>
                      <span style={{ fontSize: 16 }}>{icon}</span>
                      <p style={{ fontSize: 13, color: "#5A6480" }}>{text}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
                {[{ icon: "🩺", label: "Revisión" }, { icon: "🦴", label: "Quiropraxia" }, { icon: "🌿", label: "Natural" }].map(({ icon, label }) => (
                  <div key={label} style={{ background: "#fff", borderRadius: 12, padding: "14px 10px", textAlign: "center", border: "1px solid #DDE3ED" }}>
                    <div style={{ fontSize: 24, marginBottom: 6 }}>{icon}</div>
                    <p style={{ fontSize: 11, color: "#5A6480", fontWeight: 500 }}>{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 40px" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: "#1A56DB", letterSpacing: 1, textTransform: "uppercase" }}>Especialidades</span>
          <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 40, color: "#0F1624", marginTop: 10, letterSpacing: -0.5 }}>Nuestros servicios</h2>
          <p style={{ fontSize: 16, color: "#5A6480", marginTop: 12, maxWidth: 480, margin: "12px auto 0" }}>Atención integral con enfoque en tu bienestar completo.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {servicios.map(({ icon, color, bg, titulo, desc }) => (
            <div key={titulo} style={{ background: "#fff", border: "1px solid #DDE3ED", borderRadius: 16, padding: "28px 24px", cursor: "default", transition: "box-shadow 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 4px 24px rgba(26,86,219,0.08)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}
            >
              <div style={{ width: 48, height: 48, borderRadius: 12, background: bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, marginBottom: 16 }}>{icon}</div>
              <h3 style={{ fontSize: 16, fontWeight: 600, color: "#0F1624", marginBottom: 8 }}>{titulo}</h3>
              <p style={{ fontSize: 13.5, color: "#5A6480", lineHeight: 1.6 }}>{desc}</p>
              <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 4, color, fontSize: 13, fontWeight: 500 }}>Saber más <span style={{ fontSize: 16 }}>→</span></div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIOS */}
      <section style={{ background: "#fff", borderTop: "1px solid #DDE3ED", borderBottom: "1px solid #DDE3ED" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 40px" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: "#1A56DB", letterSpacing: 1, textTransform: "uppercase" }}>Testimonios</span>
            <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 40, color: "#0F1624", marginTop: 10, letterSpacing: -0.5 }}>Lo que dicen nuestros pacientes</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }}>
            {testimonios.map(({ nombre, cargo, texto, stars }) => (
              <div key={nombre} style={{ background: "#F7F9FC", border: "1px solid #DDE3ED", borderRadius: 16, padding: "28px" }}>
                <div style={{ color: "#1A56DB", fontSize: 16, marginBottom: 16, letterSpacing: 2 }}>{"★".repeat(stars)}</div>
                <p style={{ fontSize: 15, color: "#0F1624", lineHeight: 1.7, marginBottom: 20, fontStyle: "italic" }}>"{texto}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#EBF0FD", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 14, color: "#1A56DB" }}>{nombre[0]}</div>
                  <div>
                    <p style={{ fontWeight: 600, fontSize: 14, color: "#0F1624" }}>{nombre}</p>
                    <p style={{ fontSize: 12, color: "#9AA3B8" }}>{cargo}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 40px" }}>
        <div style={{ background: "linear-gradient(135deg, #1A56DB, #0E9488)", borderRadius: 24, padding: "64px 72px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 36, color: "#fff", marginBottom: 10, letterSpacing: -0.5 }}>¿Listo para mejorar tu salud?</h2>
            <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 16 }}>Agenda tu cita hoy — sin registro, sin complicaciones.</p>
          </div>
          <div style={{ display: "flex", gap: 12, flexShrink: 0 }}>
            <button onClick={() => navigate("citas")} style={{ background: "#fff", color: "#1A56DB", border: "none", padding: "14px 28px", borderRadius: 10, fontWeight: 700, fontSize: 15, cursor: "pointer" }}>Agendar ahora</button>
            <button onClick={() => navigate("tienda")} style={{ background: "rgba(255,255,255,0.15)", color: "#fff", border: "1px solid rgba(255,255,255,0.3)", padding: "14px 24px", borderRadius: 10, fontWeight: 500, fontSize: 15, cursor: "pointer" }}>Ver tienda</button>
          </div>
        </div>
      </section>

      <Chatbot />
    </div>
  );
}
