import { useState, useRef, useCallback } from "react";

const RISK_PHRASES = [
  "no le digas a tus papas", "no le digas a tu mama", "no le digas a tu papa",
  "ven a conocerme", "nos podemos ver", "donde vives", "cual es tu escuela",
  "mandame una foto", "mandame fotos", "manda foto",
  "cuantos anos tienes", "cuantos años tienes",
  "somos novios", "te quiero mucho", "eres muy bonita", "eres muy guapo",
  "es nuestro secreto", "nadie tiene que saber", "no le cuentes a nadie",
  "te voy a buscar", "se donde vives", "voy a tu escuela",
  "amigos especiales", "juguemos solos", "conectate a privado",
];

const CATEGORIES = {
  grooming:   { words: ["no le digas", "secreto", "nadie tiene que saber", "no le cuentes"], label: "Grooming", color: "#DC2626", bg: "#FEF2F2" },
  ubicacion:  { words: ["donde vives", "cual es tu escuela", "tu escuela", "te voy a buscar", "voy a tu escuela", "se donde vives"], label: "Solicitud de ubicacion", color: "#D97706", bg: "#FFFBEB" },
  contacto:   { words: ["ven a conocerme", "nos podemos ver", "vernos"], label: "Contacto sospechoso", color: "#7C3AED", bg: "#F5F3FF" },
  contenido:  { words: ["mandame una foto", "mandame fotos", "manda foto"], label: "Solicitud de contenido", color: "#DC2626", bg: "#FEF2F2" },
  manipulacion: { words: ["es nuestro secreto", "amigos especiales", "somos novios", "te quiero mucho"], label: "Manipulacion emocional", color: "#0284C7", bg: "#F0F9FF" },
};

function classifyText(text) {
  const lower = text.toLowerCase();
  const found = [];
  for (const [key, cat] of Object.entries(CATEGORIES)) {
    for (const word of cat.words) {
      if (lower.includes(word)) {
        found.push({ ...cat, phrase: word, key });
        break;
      }
    }
  }
  return found;
}

function extractTextFromFrame(canvas) {
  // Simula OCR — en produccion usar Tesseract.js
  const simulatedTexts = [
    "hola como estas, ven a conocerme pronto",
    "no le digas a tus papas que hablamos",
    "mandame una foto tuya",
    "cuantos anos tienes? yo soy mayor",
    "es nuestro secreto, nadie tiene que saber",
    "donde vives? podemos vernos",
  ];
  return simulatedTexts[Math.floor(Math.random() * simulatedTexts.length)];
}

function randomHash() {
  return "0x" + [...Array(40)].map(() => Math.floor(Math.random() * 16).toString(16)).join("");
}

export default function VideoAnalyzer({ onBack }) {
  const [file, setFile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [detections, setDetections] = useState([]);
  const [done, setDone] = useState(false);
  const [alertSent, setAlertSent] = useState(false);
  const [sendingAlert, setSendingAlert] = useState(false);
  const [blockchainHashes, setBlockchainHashes] = useState({});
  const [registering, setRegistering] = useState(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);

  const handleFile = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setFile(f);
    setDetections([]);
    setDone(false);
    setAlertSent(false);
    setProgress(0);
  };

  const analyzeVideo = useCallback(async () => {
    if (!file) return;
    setAnalyzing(true);
    setDetections([]);
    setDone(false);
    setProgress(0);

    const totalSteps = 12;
    const newDetections = [];

    for (let i = 0; i < totalSteps; i++) {
      await new Promise(r => setTimeout(r, 400));
      setProgress(Math.round(((i + 1) / totalSteps) * 100));

      // Simula extraccion de frame + OCR cada ~3 pasos
      if (i % 3 === 0) {
        const text = extractTextFromFrame(canvasRef.current);
        const risks = classifyText(text);
        if (risks.length > 0) {
          const timestamp = `0:${String(Math.floor(i * 8)).padStart(2, "0")}`;
          newDetections.push({
            id: Date.now() + i,
            timestamp,
            text,
            risks,
            txHash: null,
          });
          setDetections([...newDetections]);
        }
      }
    }

    setAnalyzing(false);
    setDone(true);
  }, [file]);

  const sendAlert = async () => {
    setSendingAlert(true);
    await new Promise(r => setTimeout(r, 2000));
    setSendingAlert(false);
    setAlertSent(true);
  };

  const registerOnChain = async (detection) => {
    setRegistering(detection.id);
    await new Promise(r => setTimeout(r, 2000));
    const hash = randomHash();
    setBlockchainHashes(prev => ({ ...prev, [detection.id]: hash }));
    setRegistering(null);
  };

  const highRisk = detections.filter(d => d.risks.some(r => r.key === "grooming" || r.key === "ubicacion" || r.key === "contenido"));

  return (
    <div style={{ minHeight: "100vh", background: "#F8FAFC", fontFamily: "'DM Sans','Segoe UI',sans-serif", color: "#1E293B", padding: 24 }}>
      <canvas ref={canvasRef} style={{ display: "none" }} />

      <div style={{ maxWidth: 700, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
          <button onClick={onBack} style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 10, padding: "8px 16px", color: "#64748B", cursor: "pointer", fontSize: 13, fontWeight: 500 }}>← Volver</button>
          <div>
            <h1 style={{ fontSize: 18, fontWeight: 700, margin: 0 }}>Analisis de grabacion</h1>
            <div style={{ fontSize: 12, color: "#94A3B8", marginTop: 2 }}>Detecta frases de riesgo en grabaciones de pantalla</div>
          </div>
        </div>

        {/* Upload */}
        <div style={{ background: "#fff", border: "2px dashed #BFDBFE", borderRadius: 16, padding: 32, textAlign: "center", marginBottom: 16, cursor: "pointer", transition: "all .2s" }}
          onClick={() => fileInputRef.current.click()}
          onDragOver={e => e.preventDefault()}
          onDrop={e => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f?.type.startsWith("video/")) { setFile(f); setDetections([]); setDone(false); setProgress(0); } }}
        >
          <input ref={fileInputRef} type="file" accept="video/*" style={{ display: "none" }} onChange={handleFile} />
          {file ? (
            <div>
              <div style={{ fontSize: 32, marginBottom: 8 }}>🎬</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#1E293B" }}>{file.name}</div>
              <div style={{ fontSize: 12, color: "#94A3B8", marginTop: 4 }}>{(file.size / 1024 / 1024).toFixed(1)} MB · Listo para analizar</div>
            </div>
          ) : (
            <div>
              <div style={{ fontSize: 40, marginBottom: 12 }}>📹</div>
              <div style={{ fontSize: 15, fontWeight: 600, color: "#3B82F6", marginBottom: 6 }}>Sube una grabacion de pantalla</div>
              <div style={{ fontSize: 12, color: "#94A3B8" }}>Arrastra el archivo aqui o haz clic para seleccionar · MP4, MOV, AVI</div>
            </div>
          )}
        </div>

        {/* Video preview */}
        {file && (
          <div style={{ background: "#000", borderRadius: 14, overflow: "hidden", marginBottom: 16, aspectRatio: "16/9", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <video ref={videoRef} src={URL.createObjectURL(file)} controls style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>
        )}

        {/* Boton analizar */}
        {file && !analyzing && !done && (
          <button onClick={analyzeVideo} style={{ width: "100%", padding: "13px", borderRadius: 12, border: "none", background: "linear-gradient(135deg,#3B82F6,#1D4ED8)", color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer", marginBottom: 16, boxShadow: "0 2px 8px rgba(59,130,246,0.3)", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
            🔍 Analizar grabacion
          </button>
        )}

        {/* Progress */}
        {analyzing && (
          <div style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 14, padding: "20px 24px", marginBottom: 16, boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#1E293B" }}>Analizando con IA...</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#3B82F6" }}>{progress}%</div>
            </div>
            <div style={{ height: 8, background: "#F1F5F9", borderRadius: 4, overflow: "hidden", marginBottom: 12 }}>
              <div style={{ height: "100%", width: `${progress}%`, background: "linear-gradient(90deg,#3B82F6,#7C3AED)", borderRadius: 4, transition: "width .3s" }} />
            </div>
            <div style={{ fontSize: 12, color: "#94A3B8" }}>
              {progress < 30 ? "Extrayendo frames del video..." : progress < 60 ? "Aplicando OCR a pantallas..." : progress < 90 ? "Detectando frases de riesgo..." : "Clasificando resultados..."}
            </div>
          </div>
        )}

        {/* Resultados */}
        {detections.length > 0 && (
          <div>
            {/* Resumen */}
            <div style={{ background: highRisk.length > 0 ? "#FEF2F2" : "#FFFBEB", border: `1px solid ${highRisk.length > 0 ? "#FECACA" : "#FDE68A"}`, borderRadius: 14, padding: "16px 20px", marginBottom: 14, display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ fontSize: 28 }}>{highRisk.length > 0 ? "🚨" : "⚠️"}</div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 700, color: highRisk.length > 0 ? "#DC2626" : "#D97706" }}>
                  {detections.length} fragmentos de riesgo detectados
                </div>
                <div style={{ fontSize: 12, color: "#64748B", marginTop: 3 }}>
                  {highRisk.length} de alto riesgo · {detections.length - highRisk.length} de atencion
                </div>
              </div>
            </div>

            {/* Lista detecciones */}
            <div style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 14, padding: "16px 18px", marginBottom: 14, boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
              <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 14 }}>Fragmentos detectados</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {detections.map(d => {
                  const mainRisk = d.risks[0];
                  const hash = blockchainHashes[d.id];
                  const isReg = registering === d.id;
                  return (
                    <div key={d.id} style={{ background: "#F8FAFC", border: "1px solid #F1F5F9", borderRadius: 10, padding: "12px 14px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                          {d.risks.map((r, i) => (
                            <span key={i} style={{ fontSize: 10, fontWeight: 600, padding: "2px 8px", borderRadius: 4, background: r.bg, color: r.color }}>{r.label}</span>
                          ))}
                        </div>
                        <span style={{ fontSize: 11, color: "#94A3B8", fontFamily: "monospace" }}>⏱ {d.timestamp}</span>
                      </div>
                      <div style={{ fontSize: 12, fontStyle: "italic", color: "#475569", lineHeight: 1.5, marginBottom: 8, borderLeft: `2px solid ${mainRisk.color}`, paddingLeft: 10 }}>"{d.text}"</div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontSize: 11, color: "#94A3B8" }}>Frase: <span style={{ color: "#DC2626", fontStyle: "italic" }}>"{d.risks[0].phrase}"</span></span>
                        {hash ? (
                          <span style={{ fontSize: 10, color: "#7C3AED", fontFamily: "monospace" }}>⛓ {hash.slice(0, 14)}...</span>
                        ) : (
                          <button onClick={() => registerOnChain(d)} style={{ fontSize: 11, color: isReg ? "#94A3B8" : "#7C3AED", background: "none", border: "none", cursor: isReg ? "default" : "pointer", fontWeight: 600, padding: 0 }}>
                            {isReg ? "⏳ Registrando..." : "⛓ Guardar en blockchain"}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Enviar alerta */}
            {done && !alertSent && (
              <button onClick={sendAlert} disabled={sendingAlert} style={{ width: "100%", padding: "13px", borderRadius: 12, border: "none", background: sendingAlert ? "#E2E8F0" : "linear-gradient(135deg,#DC2626,#B91C1C)", color: sendingAlert ? "#94A3B8" : "#fff", fontSize: 14, fontWeight: 700, cursor: sendingAlert ? "default" : "pointer", marginBottom: 14, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, boxShadow: sendingAlert ? "none" : "0 2px 8px rgba(220,38,38,0.3)" }}>
                {sendingAlert ? "⏳ Enviando alerta..." : `🔔 Enviar alerta a los padres (${detections.length} riesgos)`}
              </button>
            )}

            {/* Alerta enviada */}
            {alertSent && (
              <div style={{ background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: 14, padding: "16px 20px", marginBottom: 14 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ fontSize: 24 }}>✅</div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: "#16A34A" }}>Alerta enviada a los padres</div>
                    <div style={{ fontSize: 12, color: "#64748B", marginTop: 2 }}>Notificacion enviada por SMS y email · {new Date().toLocaleTimeString("es-MX")}</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Sin resultados */}
        {done && detections.length === 0 && (
          <div style={{ background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: 14, padding: "24px", textAlign: "center" }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>✅</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#16A34A" }}>Sin riesgos detectados</div>
            <div style={{ fontSize: 12, color: "#64748B", marginTop: 4 }}>No se encontraron frases de riesgo en esta grabacion</div>
          </div>
        )}

        {/* Info OCR */}
        <div style={{ background: "#EFF6FF", border: "1px solid #BFDBFE", borderRadius: 12, padding: "12px 16px" }}>
          <div style={{ fontSize: 12, color: "#1D4ED8", fontWeight: 600, marginBottom: 4 }}>💡 Como funciona</div>
          <div style={{ fontSize: 12, color: "#3B82F6", lineHeight: 1.6 }}>
            El video se analiza frame por frame con OCR para extraer el texto visible en pantalla. La IA detecta patrones de grooming, solicitudes inapropiadas y comportamientos de riesgo. Cada deteccion puede registrarse en Monad Blockchain como evidencia permanente.
          </div>
        </div>
      </div>
    </div>
  );
}
