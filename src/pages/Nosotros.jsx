const equipo = [
  {
    nombre: "Dr. Carlos Sánchez",
    cargo: "Médico General · Director Clínico",
    color: "#1A56DB", bg: "#EBF0FD", inicial: "CS",
    foto: null,
    desc: "Médico general con especialización en medicina alternativa, quiropraxia y subroterapia. Más de 8 años de experiencia en atención integral al paciente. Fundador de MedicHome CS.",
    datos: ["Médico General — Universidad de Antioquia", "Especialista en Quiropraxia — Instituto Colombiano de Quiropraxia", "Certificado en Medicina Alternativa y Natural", "Miembro activo de la Asociación Colombiana de Medicina Natural"],
  },
  {
    nombre: "Valentina Ríos",
    cargo: "Química Farmacéutica · Jefe de Farmacia",
    color: "#0E9488", bg: "#E6F6F4", inicial: "VR",
    foto: null,
    desc: "Química farmacéutica con 5 años de experiencia en dispensación y asesoría nutricional. Especialista en suplementación deportiva y terapéutica. Garantiza la calidad y autenticidad de todos los productos.",
    datos: ["Química Farmacéutica — Universidad Nacional", "Diplomado en Nutrición Deportiva", "Certificada en Buenas Prácticas de Manufactura (BPM)", "Asesora en suplementación clínica"],
  },
  {
    nombre: "Isabela Montoya",
    cargo: "Recepcionista · Coordinadora de Citas",
    color: "#7C3AED", bg: "#F3EFFE", inicial: "IM",
    foto: null,
    desc: "Tecnóloga en gestión de servicios de salud. Garantiza una experiencia cálida y eficiente desde el primer contacto. Coordina la agenda del Dr. Sánchez y el seguimiento de pacientes.",
    datos: ["Tecnóloga en Gestión de Servicios de Salud — SENA", "Curso en Atención al Cliente en Salud", "Manejo de historias clínicas electrónicas", "Más de 3 años en el sector salud"],
  },
];

const valores = [
  { icon: "❤️", titulo: "Humanidad", desc: "Tratamos a cada paciente como una persona única, con respeto y empatía." },
  { icon: "🔬", titulo: "Rigor científico", desc: "Combinamos medicina tradicional y alternativa con evidencia y criterio." },
  { icon: "🤝", titulo: "Confianza", desc: "Construimos relaciones de largo plazo basadas en resultados reales." },
  { icon: "🌱", titulo: "Bienestar integral", desc: "Atendemos cuerpo, mente y hábitos de vida para una salud duradera." },
];

export default function Nosotros({ navigate }) {
  return (
    <div style={{ background: "#F7F9FC", minHeight: "100vh" }}>

      {/* HERO */}
      <section style={{ background: "#fff", borderBottom: "1px solid #DDE3ED", padding: "64px 40px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
          <div>
            <span style={{ fontSize: 12, fontWeight: 600, color: "#1A56DB", letterSpacing: 1, textTransform: "uppercase" }}>Quiénes somos</span>
            <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 48, color: "#0F1624", marginTop: 10, marginBottom: 16, letterSpacing: -0.5 }}>Un equipo que<br /><em style={{ color: "#1A56DB" }}>cuida de ti</em></h1>
            <p style={{ fontSize: 16, color: "#5A6480", lineHeight: 1.75, marginBottom: 24 }}>
              MedicHome CS nació en La Ceja, Antioquia con una misión clara: hacer que la medicina alternativa de alta calidad sea accesible, cercana y efectiva para todos.
            </p>
            <p style={{ fontSize: 16, color: "#5A6480", lineHeight: 1.75 }}>
              Somos un equipo multidisciplinario comprometido con tu bienestar. Desde la consulta médica hasta la asesoría en suplementación, cada paso está respaldado por profesionales apasionados por la salud.
            </p>
          </div>
          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {[
              { val: "2017", lbl: "Año de fundación", color: "#1A56DB", bg: "#EBF0FD" },
              { val: "+500", lbl: "Pacientes atendidos", color: "#0E9488", bg: "#E6F6F4" },
              { val: "3", lbl: "Profesionales de salud", color: "#7C3AED", bg: "#F3EFFE" },
              { val: "6+", lbl: "Especialidades ofrecidas", color: "#D97706", bg: "#FEF3C7" },
            ].map(({ val, lbl, color, bg }) => (
              <div key={lbl} style={{ background: bg, borderRadius: 16, padding: "24px 22px" }}>
                <p style={{ fontFamily: "'DM Serif Display', serif", fontSize: 32, color, marginBottom: 4 }}>{val}</p>
                <p style={{ fontSize: 13, color: "#5A6480" }}>{lbl}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EQUIPO */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "72px 40px" }}>
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: "#1A56DB", letterSpacing: 1, textTransform: "uppercase" }}>El equipo</span>
          <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 40, color: "#0F1624", marginTop: 10, letterSpacing: -0.5 }}>Nuestro personal</h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {equipo.map(({ nombre, cargo, color, bg, inicial, desc, datos }, idx) => (
            <div key={nombre} style={{ background: "#fff", border: "1px solid #DDE3ED", borderRadius: 20, padding: "36px 40px", display: "grid", gridTemplateColumns: "280px 1fr", gap: 48, alignItems: "start" }}>
              {/* Foto / Avatar */}
              <div>
                <div style={{ width: "100%", aspectRatio: "1", borderRadius: 20, background: `linear-gradient(135deg, ${bg} 0%, ${bg} 60%, ${color}22 100%)`, border: `1px solid ${color}22`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                  <div style={{ width: 96, height: 96, borderRadius: "50%", background: color, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Serif Display', serif", fontSize: 36, color: "#fff", letterSpacing: -1 }}>
                    {inicial}
                  </div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <p style={{ fontWeight: 700, fontSize: 16, color: "#0F1624", marginBottom: 4 }}>{nombre}</p>
                  <p style={{ fontSize: 12, color: "#9AA3B8", lineHeight: 1.5 }}>{cargo}</p>
                </div>
              </div>

              {/* Info */}
              <div>
                <p style={{ fontSize: 15, color: "#5A6480", lineHeight: 1.75, marginBottom: 24 }}>{desc}</p>
                <p style={{ fontSize: 11, fontWeight: 700, color: "#9AA3B8", textTransform: "uppercase", letterSpacing: 1, marginBottom: 14 }}>Formación y credenciales</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {datos.map(d => (
                    <div key={d} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                      <div style={{ width: 20, height: 20, borderRadius: "50%", background: bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                        <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </div>
                      <span style={{ fontSize: 14, color: "#5A6480", lineHeight: 1.5 }}>{d}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* VALORES */}
      <section style={{ background: "#fff", borderTop: "1px solid #DDE3ED", borderBottom: "1px solid #DDE3ED" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "72px 40px" }}>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: "#1A56DB", letterSpacing: 1, textTransform: "uppercase" }}>Lo que nos mueve</span>
            <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 40, color: "#0F1624", marginTop: 10, letterSpacing: -0.5 }}>Nuestros valores</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
            {valores.map(({ icon, titulo, desc }) => (
              <div key={titulo} style={{ background: "#F7F9FC", border: "1px solid #DDE3ED", borderRadius: 16, padding: "28px 22px", textAlign: "center" }}>
                <div style={{ fontSize: 36, marginBottom: 14 }}>{icon}</div>
                <h3 style={{ fontSize: 16, fontWeight: 600, color: "#0F1624", marginBottom: 8 }}>{titulo}</h3>
                <p style={{ fontSize: 13.5, color: "#5A6480", lineHeight: 1.6 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "72px 40px" }}>
        <div style={{ background: "linear-gradient(135deg, #1A56DB, #0E9488)", borderRadius: 24, padding: "56px 64px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 32, color: "#fff", marginBottom: 8 }}>¿Listo para conocernos?</h2>
            <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 15 }}>Agenda tu cita hoy y experimenta la diferencia.</p>
          </div>
          <button onClick={() => navigate("citas")} style={{ background: "#fff", color: "#1A56DB", border: "none", padding: "14px 28px", borderRadius: 10, fontWeight: 700, fontSize: 15, cursor: "pointer", flexShrink: 0 }}>Agendar cita</button>
        </div>
      </section>
    </div>
  );
}
