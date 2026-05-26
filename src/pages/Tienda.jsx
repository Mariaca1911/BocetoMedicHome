import { useState } from "react";
const productos = [
  { id: 1, nombre: "Proteína Whey BIPRO", precio: 89900, categoria: "Suplementos", emoji: "🥛", desc: "Proteína aislada de suero de leche, 25g por porción." },
  { id: 2, nombre: "Omega 3 Premium", precio: 45900, categoria: "Vitaminas", emoji: "🐟", desc: "Ácidos grasos esenciales para salud cardiovascular." },
  { id: 3, nombre: "Colágeno Hidrolizado", precio: 52900, categoria: "Suplementos", emoji: "💪", desc: "Para articulaciones, piel y tejidos conectivos." },
  { id: 4, nombre: "Magnesio + B6", precio: 38900, categoria: "Vitaminas", emoji: "🟡", desc: "Reduce el cansancio y mejora la función muscular." },
  { id: 5, nombre: "Creatina Monohidrato", precio: 67900, categoria: "Suplementos", emoji: "⚡", desc: "Aumenta fuerza y rendimiento en entrenamientos." },
  { id: 6, nombre: "Multivitamínico Daily", precio: 41900, categoria: "Vitaminas", emoji: "🌈", desc: "Complejo vitamínico completo para el día a día." },
];
export default function Tienda({ navigate }) {
  const [carrito, setCarrito] = useState([]);
  const [pago, setPago] = useState(false);
  const [filtro, setFiltro] = useState("Todos");
  const agregar = p => setCarrito(c => { const e = c.find(x => x.id === p.id); return e ? c.map(x => x.id === p.id ? { ...x, qty: x.qty + 1 } : x) : [...c, { ...p, qty: 1 }]; });
  const total = carrito.reduce((s, x) => s + x.precio * x.qty, 0);
  const filtrados = filtro === "Todos" ? productos : productos.filter(p => p.categoria === filtro);
  return (
    <div style={{ background: "#F7F9FC", minHeight: "100vh" }}>
      {pago && (
        <div onClick={() => setPago(false)} style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(15,22,36,0.4)", backdropFilter: "blur(4px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <div onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: 20, padding: "36px 40px", width: 400, border: "1px solid #DDE3ED", boxShadow: "0 8px 48px rgba(0,0,0,0.1)", position: "relative" }}>
            <button onClick={() => setPago(false)} style={{ position: "absolute", top: 18, right: 18, background: "#F7F9FC", border: "1px solid #DDE3ED", borderRadius: 8, width: 32, height: 32, cursor: "pointer", fontSize: 16, color: "#9AA3B8" }}>✕</button>
            <div style={{ width: 52, height: 52, borderRadius: 14, background: "#EBF0FD", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, marginBottom: 20 }}>🏦</div>
            <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 24, color: "#0F1624", marginBottom: 4 }}>Pago con PSE</h3>
            <p style={{ color: "#9AA3B8", fontSize: 13, marginBottom: 24 }}>Serás redirigido al portal de tu banco</p>
            <div style={{ background: "#EBF0FD", borderRadius: 10, padding: "16px 18px", marginBottom: 22 }}>
              <p style={{ fontSize: 12, color: "#5A6480", marginBottom: 3 }}>Total a pagar</p>
              <p style={{ fontFamily: "'DM Serif Display', serif", fontSize: 26, color: "#1A56DB" }}>${total.toLocaleString()} COP</p>
            </div>
            {[["Banco", "Selecciona tu banco"], ["Tipo de cuenta", "Ahorros / Corriente"], ["Número de cuenta", "••••••••••"]].map(([l, ph]) => (
              <div key={l} style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 12, fontWeight: 500, color: "#5A6480", display: "block", marginBottom: 5 }}>{l}</label>
                <div style={{ background: "#F7F9FC", border: "1px solid #DDE3ED", borderRadius: 8, padding: "10px 14px", fontSize: 13, color: "#9AA3B8" }}>{ph}</div>
              </div>
            ))}
            <button style={{ width: "100%", marginTop: 8, background: "#1A56DB", color: "#fff", border: "none", padding: "13px 0", borderRadius: 9, fontWeight: 600, fontSize: 14, cursor: "pointer" }}>Confirmar pago →</button>
          </div>
        </div>
      )}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "48px 40px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 40 }}>
          <div>
            <button onClick={() => navigate("landing")} style={{ background: "transparent", border: "none", color: "#9AA3B8", fontSize: 13, cursor: "pointer", marginBottom: 12, padding: 0 }}>← Volver</button>
            <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 38, color: "#0F1624", letterSpacing: -0.5 }}>Tienda Virtual</h1>
            <p style={{ color: "#9AA3B8", fontSize: 15, marginTop: 6 }}>Suplementos y vitaminas recomendados por el Dr. Sánchez</p>
          </div>
          {carrito.length > 0 && (
            <div style={{ background: "#fff", border: "1px solid #DDE3ED", borderRadius: 16, padding: "20px 24px", minWidth: 260 }}>
              <p style={{ fontSize: 14, fontWeight: 600, color: "#0F1624", marginBottom: 14 }}>Carrito ({carrito.reduce((s, x) => s + x.qty, 0)} items)</p>
              {carrito.map(x => (
                <div key={x.id} style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#5A6480", marginBottom: 8 }}>
                  <span>{x.emoji} {x.nombre} ×{x.qty}</span>
                  <span>${(x.precio * x.qty).toLocaleString()}</span>
                </div>
              ))}
              <div style={{ borderTop: "1px solid #EFF3F8", marginTop: 12, paddingTop: 12, display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: 15 }}>
                <span style={{ color: "#0F1624" }}>Total</span><span style={{ color: "#1A56DB" }}>${total.toLocaleString()}</span>
              </div>
              <button onClick={() => setPago(true)} style={{ width: "100%", marginTop: 14, background: "#1A56DB", color: "#fff", border: "none", padding: "11px 0", borderRadius: 9, fontWeight: 600, fontSize: 13, cursor: "pointer" }}>Pagar con PSE →</button>
            </div>
          )}
        </div>
        <div style={{ display: "flex", gap: 8, marginBottom: 28 }}>
          {["Todos", "Suplementos", "Vitaminas"].map(f => (
            <button key={f} onClick={() => setFiltro(f)} style={{ padding: "8px 18px", borderRadius: 8, fontSize: 13, cursor: "pointer", fontWeight: 500, background: filtro === f ? "#1A56DB" : "#fff", border: filtro === f ? "none" : "1px solid #DDE3ED", color: filtro === f ? "#fff" : "#5A6480" }}>{f}</button>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {filtrados.map(p => (
            <div key={p.id} style={{ background: "#fff", border: "1px solid #DDE3ED", borderRadius: 16, padding: "24px 20px", display: "flex", flexDirection: "column", gap: 12 }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 4px 24px rgba(26,86,219,0.08)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}
            >
              <div style={{ height: 80, borderRadius: 12, background: "#F7F9FC", border: "1px solid #EFF3F8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40 }}>{p.emoji}</div>
              <div>
                <span style={{ fontSize: 11, fontWeight: 600, color: "#1A56DB", background: "#EBF0FD", padding: "2px 8px", borderRadius: 5 }}>{p.categoria}</span>
                <h3 style={{ fontSize: 15, fontWeight: 600, color: "#0F1624", marginTop: 8, marginBottom: 4 }}>{p.nombre}</h3>
                <p style={{ fontSize: 13, color: "#9AA3B8", lineHeight: 1.5 }}>{p.desc}</p>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "auto" }}>
                <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: 20, color: "#1A56DB" }}>${p.precio.toLocaleString()}</span>
                <button onClick={() => agregar(p)} style={{ background: "#1A56DB", color: "#fff", border: "none", padding: "8px 16px", borderRadius: 8, fontWeight: 600, fontSize: 12, cursor: "pointer" }}>+ Agregar</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
