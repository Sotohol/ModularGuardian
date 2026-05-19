import { useState, useEffect } from "react";

const CHILDREN = [
  { id: 1, name: "Sofia Ramirez", age: 10, avatar: "SR", color: "#60A5FA", risk: "high", app: "Roblox", lastAlert: "hace 12 min", alerts: 4, screenTime: "3h 42m", flagged: ["no le digas a tus papas", "ven a conocerme"] },
  { id: 2, name: "Mateo Gonzalez", age: 12, avatar: "MG", color: "#34D399", risk: "medium", app: "WhatsApp", lastAlert: "hace 2 hrs", alerts: 1, screenTime: "1h 15m", flagged: ["mandame foto"] },
  { id: 3, name: "Valentina Cruz", age: 9, avatar: "VC", color: "#A78BFA", risk: "safe", app: "Roblox", lastAlert: "—", alerts: 0, screenTime: "45m", flagged: [] },
];

const ALERTS = [
  { id: 1, child: "Sofia Ramirez", childColor: "#60A5FA", app: "Roblox", risk: "high", time: "12:47 PM", text: "ven a conocerme, no le digas nada a tus papas", category: "Grooming", txHash: null },
  { id: 2, child: "Sofia Ramirez", childColor: "#60A5FA", app: "Roblox", risk: "high", time: "12:31 PM", text: "cuantos anos tienes? yo soy mayor", category: "Contacto sospechoso", txHash: null },
  { id: 3, child: "Mateo Gonzalez", childColor: "#34D399", app: "WhatsApp", risk: "medium", time: "10:15 AM", text: "mandame una foto tuya", category: "Solicitud inapropiada", txHash: null },
];

const WEEK = [
  { day: "Lun", val: 60 }, { day: "Mar", val: 80 }, { day: "Mie", val: 55 },
  { day: "Jue", val: 95 }, { day: "Vie", val: 130 }, { day: "Sab", val: 160 }, { day: "Hoy", val: 95 },
];

const RISK = {
  high:   { label: "Alto riesgo", color: "#DC2626", bg: "#FEF2F2", dot: "#F87171" },
  medium: { label: "Atencion",    color: "#D97706", bg: "#FFFBEB", dot: "#FBBF24" },
  safe:   { label: "Seguro",      color: "#16A34A", bg: "#F0FDF4", dot: "#34D399" },
};

const NAV = [
  { id: "dashboard", icon: "🏠", label: "Inicio" },
  { id: "alerts",    icon: "🔔", label: "Alertas" },
  { id: "reports",   icon: "📊", label: "Reportes" },
  { id: "settings",  icon: "⚙️", label: "Ajustes" },
];

export default function Dashboard({ onLiveDemo }) {
  const [active, setActive] = useState("dashboard");
  const [selected, setSelected] = useState(null);
  const [pulse, setPulse] = useState(true);
  const [notif, setNotif] = useState(true);
  const [alerts, setAlerts] = useState(ALERTS);
  const [registering, setRegistering] = useState(null);

  useEffect(() => { const t = setInterval(() => setPulse(p => !p), 900); return () => clearInterval(t); }, []);
  useEffect(() => { const t = setTimeout(() => setNotif(false), 5000); return () => clearTimeout(t); }, []);

  const maxBar = Math.max(...WEEK.map(d => d.val));
  const totalAlerts = CHILDREN.reduce((s, c) => s + c.alerts, 0);

  const handleRegister = async (alert) => {
    setRegistering(alert.id);
    await new Promise(r => setTimeout(r, 2000));
    const hash = "0x" + [...Array(40)].map(() => Math.floor(Math.random() * 16).toString(16)).join("");
    setAlerts(prev => prev.map(a => a.id === alert.id ? { ...a, txHash: hash } : a));
    setRegistering(null);
  };

  return (
    <div style={{ display: "flex", height: "100vh", background: "#F8FAFC", fontFamily: "'DM Sans','Segoe UI',sans-serif", color: "#1E293B", overflow: "hidden" }}>

      {/* Toast */}
      <div style={{ position: "fixed", top: 16, right: 16, zIndex: 100, background: "#fff", border: "1px solid #FECACA", borderRadius: 12, padding: "12px 16px", display: "flex", alignItems: "center", gap: 10, boxShadow: "0 4px 16px rgba(0,0,0,0.08)", transform: notif ? "translateY(0)" : "translateY(-80px)", opacity: notif ? 1 : 0, transition: "all .4s ease" }}>
        <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#F87171", flexShrink: 0 }} />
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, color: "#DC2626" }}>Nueva alerta detectada</div>
          <div style={{ fontSize: 11, color: "#94A3B8", marginTop: 1 }}>Sofia · Roblox · Grooming</div>
        </div>
      </div>

      {/* Sidebar */}
      <div style={{ width: 200, background: "#fff", borderRight: "1px solid #E2E8F0", display: "flex", flexDirection: "column", padding: "20px 0", flexShrink: 0 }}>
        <div style={{ padding: "0 16px 24px", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 34, height: 34, borderRadius: 10, background: "linear-gradient(135deg,#3B82F6,#1D4ED8)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🛡️</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14 }}>GuardianAI</div>
            <div style={{ fontSize: 10, color: "#94A3B8" }}>Proteccion familiar</div>
          </div>
        </div>
        <nav style={{ flex: 1, padding: "0 10px" }}>
          {NAV.map(n => (
            <button key={n.id} onClick={() => setActive(n.id)} style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "9px 12px", borderRadius: 9, border: "none", cursor: "pointer", marginBottom: 2, background: active === n.id ? "#EFF6FF" : "transparent", color: active === n.id ? "#3B82F6" : "#64748B", fontWeight: active === n.id ? 600 : 400, fontSize: 13 }}>
              <span>{n.icon}</span>{n.label}
              {n.id === "alerts" && totalAlerts > 0 && <span style={{ marginLeft: "auto", background: "#FEE2E2", color: "#DC2626", fontSize: 10, fontWeight: 700, padding: "1px 6px", borderRadius: 10 }}>{totalAlerts}</span>}
            </button>
          ))}
        </nav>
        <div style={{ padding: "14px 16px", borderTop: "1px solid #F1F5F9", display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 30, height: 30, borderRadius: "50%", background: "linear-gradient(135deg,#60A5FA,#3B82F6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "#fff" }}>PA</div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600 }}>Patricia A.</div>
            <div style={{ fontSize: 10, color: "#94A3B8" }}>Cuenta familiar</div>
          </div>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, overflow: "auto", padding: 24 }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <div>
            <h1 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>Panel de monitoreo</h1>
            <div style={{ fontSize: 12, color: "#94A3B8", marginTop: 3 }}>Actualizado hace 30 segundos</div>
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <button onClick={onLiveDemo} style={{ padding: "8px 16px", background: "linear-gradient(135deg,#3B82F6,#1D4ED8)", border: "none", borderRadius: 10, color: "#fff", fontSize: 12, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, boxShadow: "0 2px 8px rgba(59,130,246,0.3)" }}>
              🎬 Demo en vivo
            </button>
            <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 14px", background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: 10, fontSize: 12, color: "#16A34A", fontWeight: 500 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#22C55E", boxShadow: pulse ? "0 0 6px #22C55E" : "none", transition: "box-shadow .3s" }} />
              Activo
            </div>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 20 }}>
          {[
            { label: "Ninos monitoreados", value: 3,            icon: "👧", color: "#2563EB", bg: "#EFF6FF" },
            { label: "Alertas hoy",         value: totalAlerts,  icon: "⚠️", color: "#DC2626", bg: "#FEF2F2" },
            { label: "Tiempo en pantalla",  value: "5h 42m",     icon: "⏱️", color: "#D97706", bg: "#FFFBEB" },
            { label: "En blockchain",        value: alerts.filter(a => a.txHash).length, icon: "⛓️", color: "#7C3AED", bg: "#F5F3FF" },
          ].map((s, i) => (
            <div key={i} style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 12, padding: "14px 16px", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <div style={{ fontSize: 11, color: "#94A3B8", fontWeight: 500 }}>{s.label}</div>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: s.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}>{s.icon}</div>
              </div>
              <div style={{ fontSize: 24, fontWeight: 700, color: s.color }}>{s.value}</div>
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 16 }}>
          {/* Izquierda */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {/* Perfiles */}
            <div style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 14, padding: "16px 18px", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
              <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 14 }}>Perfiles monitoreados</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {CHILDREN.map(child => {
                  const rc = RISK[child.risk];
                  const isOpen = selected === child.id;
                  return (
                    <div key={child.id} onClick={() => setSelected(isOpen ? null : child.id)} style={{ background: isOpen ? "#F8FAFC" : "transparent", border: `1px solid ${isOpen ? "#E2E8F0" : "transparent"}`, borderRadius: 10, padding: "10px 12px", cursor: "pointer", transition: "all .2s" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{ position: "relative", flexShrink: 0 }}>
                          <div style={{ width: 38, height: 38, borderRadius: 10, background: child.color + "18", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: child.color }}>{child.avatar}</div>
                          <div style={{ position: "absolute", bottom: -1, right: -1, width: 10, height: 10, borderRadius: "50%", background: rc.dot, border: "2px solid #fff", boxShadow: child.risk === "high" && pulse ? `0 0 5px ${rc.dot}` : "none", transition: "box-shadow .3s" }} />
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 13, fontWeight: 600 }}>{child.name}</div>
                          <div style={{ fontSize: 11, color: "#94A3B8", marginTop: 1 }}>📱 {child.app} · ⏱ {child.screenTime}</div>
                        </div>
                        <span style={{ fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 20, background: rc.bg, color: rc.color }}>{rc.label}</span>
                      </div>
                      {isOpen && child.flagged.length > 0 && (
                        <div style={{ marginTop: 10, paddingTop: 10, borderTop: "1px solid #F1F5F9" }}>
                          <div style={{ fontSize: 11, color: "#94A3B8", marginBottom: 6 }}>Frases detectadas</div>
                          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                            {child.flagged.map((f, i) => (
                              <span key={i} style={{ background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: 6, padding: "3px 10px", fontSize: 11, color: "#DC2626" }}>"{f}"</span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Grafica */}
            <div style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 14, padding: "16px 18px", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
              <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 16 }}>Actividad semanal</div>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 70 }}>
                {WEEK.map((d, i) => (
                  <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                    <div style={{ width: "100%", height: (d.val / maxBar) * 70, background: i === 6 ? "#3B82F6" : "#BFDBFE", borderRadius: "4px 4px 0 0", minHeight: 4 }} />
                    <div style={{ fontSize: 10, color: i === 6 ? "#3B82F6" : "#94A3B8", fontWeight: i === 6 ? 700 : 400 }}>{d.day}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Derecha */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {/* Alertas */}
            <div style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 14, padding: "16px 18px", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
              <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 14 }}>Alertas recientes</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {alerts.map(a => {
                  const rc = RISK[a.risk];
                  const isReg = registering === a.id;
                  return (
                    <div key={a.id} style={{ background: "#F8FAFC", border: "1px solid #F1F5F9", borderRadius: 10, padding: "10px 12px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                          <div style={{ width: 5, height: 5, borderRadius: "50%", background: rc.dot }} />
                          <span style={{ fontSize: 12, fontWeight: 600 }}>{a.child.split(" ")[0]}</span>
                          <span style={{ fontSize: 11, color: "#94A3B8" }}>· {a.app}</span>
                        </div>
                        <span style={{ fontSize: 10, color: "#CBD5E1" }}>{a.time}</span>
                      </div>
                      <div style={{ fontSize: 11, color: "#475569", fontStyle: "italic", marginBottom: 8, lineHeight: 1.4 }}>"{a.text}"</div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontSize: 10, fontWeight: 600, padding: "2px 7px", borderRadius: 4, background: rc.bg, color: rc.color }}>{a.category}</span>
                        {a.txHash ? (
                          <span style={{ fontSize: 10, color: "#7C3AED", fontFamily: "monospace" }}>⛓ {a.txHash.slice(0, 10)}...</span>
                        ) : (
                          <button onClick={() => handleRegister(a)} style={{ fontSize: 11, color: isReg ? "#94A3B8" : "#7C3AED", background: "none", border: "none", cursor: isReg ? "default" : "pointer", fontWeight: 600, padding: 0 }}>
                            {isReg ? "⏳ Registrando..." : "⛓ Blockchain"}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Acciones */}
            <div style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 14, padding: "16px 18px", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
              <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12 }}>Acciones rapidas</div>
              {[
                { icon: "🔒", label: "Bloquear Roblox a Sofia", color: "#DC2626", bg: "#FEF2F2" },
                { icon: "📤", label: "Enviar reporte al tutor",  color: "#0284C7", bg: "#F0F9FF" },
                { icon: "📞", label: "Contactar orientador",     color: "#D97706", bg: "#FFFBEB" },
              ].map((a, i) => (
                <button key={i} style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "9px 12px", borderRadius: 9, border: `1px solid ${a.color}22`, background: a.bg, cursor: "pointer", marginBottom: 6, color: a.color, fontSize: 12, fontWeight: 500, textAlign: "left" }}>
                  {a.icon} {a.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
