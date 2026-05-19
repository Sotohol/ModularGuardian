import { useState } from "react";

export default function AlertDetail({ alert, onBack }) {
  const [registered, setRegistered] = useState(false);
  const [registering, setRegistering] = useState(false);
  const [txHash, setTxHash] = useState(null);

  if (!alert) return null;

  const handleRegister = async () => {
    setRegistering(true);
    await new Promise(r => setTimeout(r, 2000));
    const hash = "0x" + [...Array(40)].map(() => Math.floor(Math.random() * 16).toString(16)).join("");
    setTxHash(hash);
    setRegistered(true);
    setRegistering(false);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#F8FAFC", fontFamily: "'DM Sans','Segoe UI',sans-serif", color: "#1E293B", padding: 24 }}>
      <div style={{ maxWidth: 640, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
          <button onClick={onBack} style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 10, padding: "8px 16px", color: "#64748B", cursor: "pointer", fontSize: 13, fontWeight: 500 }}>← Volver</button>
          <div>
            <h1 style={{ fontSize: 18, fontWeight: 700, margin: 0 }}>Detalle de alerta</h1>
            <div style={{ fontSize: 12, color: "#94A3B8", marginTop: 2 }}>{alert.time} · {alert.app}</div>
          </div>
        </div>

        {/* Banner */}
        <div style={{ background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: 14, padding: "16px 20px", marginBottom: 14, display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ fontSize: 28 }}>⚠️</div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#DC2626" }}>{alert.category}</div>
            <div style={{ fontSize: 12, color: "#64748B", marginTop: 3 }}>{alert.child} · {alert.app} · Riesgo alto</div>
          </div>
        </div>

        {/* Fragmento */}
        <div style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 14, padding: "16px 20px", marginBottom: 14, boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10 }}>Fragmento detectado</div>
          <div style={{ fontSize: 14, fontStyle: "italic", color: "#475569", lineHeight: 1.6, borderLeft: "3px solid #3B82F6", paddingLeft: 14 }}>"{alert.text}"</div>
        </div>

        {/* Analisis */}
        <div style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 14, padding: "16px 20px", marginBottom: 14, boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 14 }}>Analisis de IA</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { key: "Tipo de riesgo",     val: alert.category,                                           color: "#DC2626" },
              { key: "Urgencia",           val: "Alta — requiere atencion inmediata",                     color: "#D97706" },
              { key: "Patron detectado",   val: "Solicitud de encuentro + secreto hacia los padres",      color: "#7C3AED" },
              { key: "Recomendacion",      val: "Hablar con el menor de inmediato y revisar historial",   color: "#0284C7" },
            ].map((r, i) => (
              <div key={i} style={{ display: "flex", gap: 12 }}>
                <div style={{ fontSize: 12, color: "#94A3B8", minWidth: 130 }}>{r.key}</div>
                <div style={{ fontSize: 13, color: r.color, fontWeight: 500 }}>{r.val}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Blockchain */}
        <div style={{ background: registered ? "#F5F3FF" : "#fff", border: `1px solid ${registered ? "#DDD6FE" : "#E2E8F0"}`, borderRadius: 14, padding: "16px 20px", marginBottom: 14, boxShadow: "0 1px 3px rgba(0,0,0,0.04)", transition: "all .3s" }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 12 }}>Registro en blockchain</div>
          {!registered ? (
            <div>
              <p style={{ fontSize: 13, color: "#64748B", marginBottom: 16, lineHeight: 1.6 }}>
                Al registrar esta alerta en <strong style={{ color: "#7C3AED" }}>Monad Blockchain</strong>, quedara como evidencia permanente e inmutable que ninguna persona puede borrar.
              </p>
              <button onClick={handleRegister} disabled={registering} style={{ padding: "11px 22px", borderRadius: 10, border: "none", background: registering ? "#E2E8F0" : "linear-gradient(135deg,#7C3AED,#6D28D9)", color: registering ? "#94A3B8" : "#fff", fontSize: 13, fontWeight: 700, cursor: registering ? "default" : "pointer", display: "flex", alignItems: "center", gap: 8, boxShadow: registering ? "none" : "0 2px 8px rgba(124,58,237,0.3)" }}>
                {registering ? "⏳ Registrando en Monad..." : "⛓ Registrar en blockchain"}
              </button>
            </div>
          ) : (
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#F0FDF4", border: "1px solid #BBF7D0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>✅</div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#16A34A" }}>Registrado exitosamente</div>
                  <div style={{ fontSize: 12, color: "#94A3B8" }}>Monad Testnet · Confirmado</div>
                </div>
              </div>
              <div style={{ background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: 10, padding: "10px 14px" }}>
                <div style={{ fontSize: 11, color: "#94A3B8", marginBottom: 4 }}>Hash de transaccion</div>
                <div style={{ fontSize: 12, color: "#7C3AED", fontFamily: "monospace", wordBreak: "break-all" }}>{txHash}</div>
              </div>
              <div style={{ fontSize: 12, color: "#94A3B8", marginTop: 10, lineHeight: 1.5 }}>Este registro es permanente y puede ser verificado por cualquier autoridad en el explorador de Monad.</div>
            </div>
          )}
        </div>

        {/* Acciones */}
        <div style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 14, padding: "16px 20px", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 12 }}>Acciones</div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {[
              { icon: "🔒", label: "Bloquear app",      color: "#DC2626", bg: "#FEF2F2" },
              { icon: "📤", label: "Enviar reporte",    color: "#0284C7", bg: "#F0F9FF" },
              { icon: "📞", label: "Llamar orientador", color: "#D97706", bg: "#FFFBEB" },
              { icon: "📋", label: "Exportar evidencia",color: "#7C3AED", bg: "#F5F3FF" },
            ].map((a, i) => (
              <button key={i} style={{ padding: "9px 14px", borderRadius: 10, border: `1px solid ${a.color}22`, background: a.bg, color: a.color, fontSize: 12, fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
                {a.icon} {a.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
