const servicios = [
  {
    icon: "🩺", color: "#1A56DB", bg: "#EBF0FD",
    titulo: "Revisión Médica General",
    subtitulo: "Consulta integral · 45 min",
    precio: "Desde $60.000 COP",
    desc: "Evaluación completa del estado de salud del paciente. Incluye anamnesis, examen físico, revisión de signos vitales y orientación diagnóstica personalizada.",
    incluye: ["Historial clínico detallado", "Examen físico completo", "Medición de signos vitales", "Orientación y diagnóstico", "Formulación si aplica", "Remisión a especialista si requiere"],
  },
  {
    icon: "🦴", color: "#7C3AED", bg: "#F3EFFE",
    titulo: "Quiropraxia",
    subtitulo: "Ajuste vertebral · 45–60 min",
    precio: "Desde $80.000 COP",
    desc: "Tratamiento manual del sistema musculoesquelético mediante ajustes vertebrales precisos. Alivia dolor de espalda, cuello, migraña y tensión muscular crónica.",
    incluye: ["Evaluación postural inicial", "Ajuste vertebral manual", "Manipulación de articulaciones", "Técnicas de liberación miofascial", "Plan de sesiones personalizado", "Ejercicios de mantenimiento"],
  },
  {
    icon: "💊", color: "#0E9488", bg: "#E6F6F4",
    titulo: "Suplementación y Farmacia",
    subtitulo: "Asesoría nutricional · 30 min",
    precio: "Desde $40.000 COP",
    desc: "Asesoría especializada en suplementación deportiva y terapéutica. Contamos con farmacia propia con productos certificados de alta calidad.",
    incluye: ["Evaluación de objetivos físicos", "Protocolo de suplementación", "Proteínas, creatina, omega 3 y más", "Vitaminas y minerales certificados", "Seguimiento mensual", "Descuentos en compras recurrentes"],
  },
  {
    icon: "⚡", color: "#D97706", bg: "#FEF3C7",
    titulo: "Subroterapia",
    subtitulo: "Terapia de estimulación · 30–45 min",
    precio: "Desde $70.000 COP",
    desc: "Técnica terapéutica que utiliza estimulación controlada para acelerar la recuperación muscular, mejorar la circulación y reducir el dolor inflamatorio.",
    incluye: ["Evaluación de zona afectada", "Aplicación de corrientes terapéuticas", "Estimulación muscular profunda", "Control de inflamación", "Sesiones progresivas", "Seguimiento de evolución"],
  },
  {
    icon: "🌿", color: "#059669", bg: "#ECFDF5",
    titulo: "Medicina Natural y Alternativa",
    subtitulo: "Consulta integrativa · 60 min",
    precio: "Desde $65.000 COP",
    desc: "Enfoque holístico que combina fitoterapia, homeopatía y nutrición funcional para tratar la raíz del problema, no solo los síntomas.",
    incluye: ["Diagnóstico holístico", "Fitoterapia personalizada", "Homeopatía", "Nutrición funcional", "Manejo del estrés", "Plan de vida saludable"],
  },
  {
    icon: "🏋️", color: "#DC2626", bg: "#FEF2F2",
    titulo: "Asesoría Deportiva",
    subtitulo: "Plan de rendimiento · 60 min",
    precio: "Desde $75.000 COP",
    desc: "Diseño de planes de entrenamiento y nutrición para deportistas y personas con objetivos de rendimiento físico, pérdida de peso o ganancia muscular.",
    incluye: ["Evaluación de composición corporal", "Plan de entrenamiento semanal", "Protocolo de nutrición deportiva", "Suplementación recomendada", "Control mensual de progreso", "Ajuste de plan según resultados"],
  },
];

export default function Servicios({ navigate }) {
  return (
    <div style={{ background: "#F7F9FC", minHeight: "100vh" }}>
      {/* HERO */}
      <section style={{ background: "#fff", borderBottom: "1px solid #DDE3ED", padding: "64px 40px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: "#1A56DB", letterSpacing: 1, textTransform: "uppercase" }}>Especialidades</span>
          <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 48, color: "#0F1624", marginTop: 10, marginBottom: 16, letterSpacing: -0.5 }}>Nuestros servicios</h1>
          <p style={{ fontSize: 17, color: "#5A6480", maxWidth: 560, lineHeight: 1.7 }}>
            Atención integral con enfoque en tu bienestar completo. Cada servicio es diseñado y supervisado por el Dr. Carlos Sánchez.
          </p>
        </div>
      </section>

      {/* SERVICIOS */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "64px 40px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {servicios.map(({ icon, color, bg, titulo, subtitulo, precio, desc, incluye }, idx) => (
            <div key={titulo} style={{ background: "#fff", border: "1px solid #DDE3ED", borderRadius: 20, padding: "36px 40px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start" }}>
              {/* Info */}
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
                  <div style={{ width: 56, height: 56, borderRadius: 16, background: bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26 }}>{icon}</div>
                  <div>
                    <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 24, color: "#0F1624", marginBottom: 2 }}>{titulo}</h2>
                    <p style={{ fontSize: 12, color: "#9AA3B8" }}>{subtitulo}</p>
                  </div>
                </div>
                <p style={{ fontSize: 15, color: "#5A6480", lineHeight: 1.75, marginBottom: 24 }}>{desc}</p>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: bg, padding: "8px 16px", borderRadius: 8 }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color }}>{precio}</span>
                </div>
              </div>
              {/* Incluye */}
              <div>
                <p style={{ fontSize: 11, fontWeight: 700, color: "#9AA3B8", textTransform: "uppercase", letterSpacing: 1, marginBottom: 14 }}>¿Qué incluye?</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {incluye.map(item => (
                    <div key={item} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 20, height: 20, borderRadius: "50%", background: bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </div>
                      <span style={{ fontSize: 14, color: "#5A6480" }}>{item}</span>
                    </div>
                  ))}
                </div>
                <button onClick={() => navigate("citas")} style={{ marginTop: 24, background: color, color: "#fff", border: "none", padding: "10px 22px", borderRadius: 9, fontWeight: 600, fontSize: 13, cursor: "pointer" }}>
                  Agendar este servicio →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
