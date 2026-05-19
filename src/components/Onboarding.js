import { useState } from "react";

const STEPS = ["bienvenida", "padre", "nino", "listo"];

export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState(0);
  const [parentName, setParentName] = useState("");
  const [childName, setChildName] = useState("");
  const [consent, setConsent] = useState(false);

  const input = { width: "100%", background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: 10, padding: "10px 14px", color: "#1E293B", fontSize: 13, outline: "none", boxSizing: "border-box", marginBottom: 12 };
  const btn = (disabled) => ({ width: "100%", padding: "12px", borderRadius: 12, border: "none", background: disabled ? "#E2E8F0" : "linear-gradient(135deg,#3B82F6,#1D4ED8)", color: disabled ? "#94A3B8" : "#fff", fontSize: 14, fontWeight: 700, cursor: disabled ? "default" : "pointer", marginTop: 8, boxShadow: disabled ? "none" : "0 2px 8px rgba(59,130,246,0.3)" });

  const steps = [
    <div key="w">
      <div style={{ fontSize: 44, textAlign: "center", marginBottom: 16 }}>🛡️</div>
      <h2 style={{ fontSize: 20, fontWeight: 700, textAlign: "center", color: "#1E293B", margin: "0 0 10px" }}>Bienvenido a GuardianAI</h2>
      <p style={{ fontSize: 13, color: "#64748B", textAlign: "center", lineHeight: 1.7, margin: "0 0 24px" }}>
        Proteccion inteligente para tus hijos.<br />
        Alertas registradas en <span style={{ color: "#7C3AED", fontWeight: 600 }}>Monad Blockchain</span>.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 24 }}>
        {["Deteccion de riesgo con IA", "Alertas en tiempo real a padres", "Registro inmutable en blockchain", "100% con consentimiento familiar"].map((f, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, color: "#475569" }}>
            <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#F0FDF4", border: "1px solid #BBF7D0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "#16A34A", flexShrink: 0 }}>✓</div>
            {f}
          </div>
        ))}
      </div>
      <button style={btn(false)} onClick={() => setStep(1)}>Comenzar configuracion →</button>
    </div>,

    <div key="p">
      <h2 style={{ fontSize: 17, fontWeight: 700, color: "#1E293B", margin: "0 0 4px" }}>Datos del tutor</h2>
      <p style={{ fontSize: 12, color: "#94A3B8", margin: "0 0 20px" }}>Paso 1 de 2</p>
      <label style={{ fontSize: 12, color: "#64748B", display: "block", marginBottom: 5 }}>Nombre completo</label>
      <input style={input} placeholder="Ej. Patricia Alvarez" value={parentName} onChange={e => setParentName(e.target.value)} />
      <label style={{ fontSize: 12, color: "#64748B", display: "block", marginBottom: 5 }}>Correo electronico</label>
      <input style={input} placeholder="correo@ejemplo.com" />
      <label style={{ fontSize: 12, color: "#64748B", display: "block", marginBottom: 5 }}>Telefono para alertas urgentes</label>
      <input style={input} placeholder="+52 33 0000 0000" />
      <button style={btn(!parentName)} onClick={() => parentName && setStep(2)}>Siguiente →</button>
    </div>,

    <div key="c">
      <h2 style={{ fontSize: 17, fontWeight: 700, color: "#1E293B", margin: "0 0 4px" }}>Perfil del menor</h2>
      <p style={{ fontSize: 12, color: "#94A3B8", margin: "0 0 20px" }}>Paso 2 de 2</p>
      <label style={{ fontSize: 12, color: "#64748B", display: "block", marginBottom: 5 }}>Nombre del menor</label>
      <input style={input} placeholder="Ej. Sofia" value={childName} onChange={e => setChildName(e.target.value)} />
      <label style={{ fontSize: 12, color: "#64748B", display: "block", marginBottom: 5 }}>Edad</label>
      <input style={{ ...input, marginBottom: 14 }} placeholder="Ej. 10" type="number" />
      <label style={{ fontSize: 12, color: "#64748B", display: "block", marginBottom: 8 }}>Apps a monitorear</label>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
        {["Roblox", "WhatsApp", "Discord", "TikTok"].map(app => (
          <div key={app} style={{ padding: "5px 12px", borderRadius: 8, border: "1px solid #BFDBFE", background: "#EFF6FF", fontSize: 12, color: "#3B82F6", cursor: "pointer" }}>{app}</div>
        ))}
      </div>
      <label style={{ display: "flex", alignItems: "flex-start", gap: 10, cursor: "pointer", marginBottom: 18 }}>
        <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} style={{ marginTop: 2, accentColor: "#3B82F6" }} />
        <span style={{ fontSize: 12, color: "#64748B", lineHeight: 1.6 }}>El menor conoce y acepta el monitoreo. Los reportes se registraran en blockchain de forma anonimizada y no podran ser borrados.</span>
      </label>
      <button style={btn(!(childName && consent))} onClick={() => childName && consent && setStep(3)}>Activar proteccion →</button>
    </div>,

    <div key="r" style={{ textAlign: "center" }}>
      <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
      <h2 style={{ fontSize: 20, fontWeight: 700, color: "#1E293B", margin: "0 0 10px" }}>Proteccion activada</h2>
      <p style={{ fontSize: 13, color: "#64748B", lineHeight: 1.7, margin: "0 0 24px" }}>
        GuardianAI esta monitoreando activamente.<br />
        Cada alerta quedara registrada en <span style={{ color: "#7C3AED", fontWeight: 600 }}>Monad Blockchain</span>.
      </p>
      <div style={{ background: "#F5F3FF", border: "1px solid #DDD6FE", borderRadius: 12, padding: "14px 16px", marginBottom: 24, textAlign: "left" }}>
        <div style={{ fontSize: 11, color: "#7C3AED", fontWeight: 600, marginBottom: 6 }}>⛓ Red blockchain activa</div>
        <div style={{ fontSize: 12, color: "#6D28D9" }}>Monad Testnet · Chain ID 10143</div>
      </div>
      <button style={btn(false)} onClick={onComplete}>Ir al dashboard →</button>
    </div>,
  ];

  return (
    <div style={{ height: "100vh", background: "#F8FAFC", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Sans','Segoe UI',sans-serif" }}>
      <div style={{ width: 400, background: "#fff", border: "1px solid #E2E8F0", borderRadius: 20, padding: 36, boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}>
        {/* Progress */}
        <div style={{ display: "flex", justifyContent: "center", gap: 6, marginBottom: 28 }}>
          {STEPS.map((_, i) => (
            <div key={i} style={{ width: i === step ? 20 : 6, height: 6, borderRadius: 3, background: i <= step ? "#3B82F6" : "#E2E8F0", transition: "all .3s" }} />
          ))}
        </div>
        {steps[step]}
      </div>
    </div>
  );
}
