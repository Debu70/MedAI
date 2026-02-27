import { useState } from "react";
import Badge      from "../components/Badge";
import StarRating from "../components/StarRating";
import WarningBox from "../components/WarningBox";
import { callClaudeJSON } from "../utils/claudeApi";
import { MEDICINE_INFO_PROMPT } from "../utils/prompts";

const POPULAR = ["Paracetamol","Metformin","Amoxicillin","Omeprazole","Cetirizine","Ibuprofen","Azithromycin","Amlodipine","Atorvastatin","Aspirin","Pantoprazole","Dolo 650"];

const ROLE_STYLE = {
  Primary:     { bg: "#064e3b", color: "#34d399" },
  Secondary:   { bg: "#1e3a5f", color: "#60a5fa" },
  "Off-label": { bg: "#3b1f5e", color: "#c084fc" },
};

function MedicineInfo() {
  const [input,   setInput]   = useState("");
  const [result,  setResult]  = useState(null);
  const [error,   setError]   = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  const search = async (name) => {
    const q = name ?? input;
    if (!q.trim()) return;
    setLoading(true); setResult(null); setError("");
    try {
      const data = await callClaudeJSON(MEDICINE_INFO_PROMPT, [
        { role: "user", content: `Medicine: ${q}` },
      ]);
      setResult(data);
      setHistory((prev) => [q, ...prev.filter((h) => h.toLowerCase() !== q.toLowerCase())].slice(0, 6));
    } catch (e) {
      setError(`Error: ${e.message}. Make sure the backend server is running on port 5000.`);
    }
    setLoading(false);
  };

  const card = (children, style = {}) => (
    <div style={{ background: "#1e293b", borderRadius: 12, padding: 16, ...style }}>{children}</div>
  );

  const sectionTitle = (icon, label, color = "#06b6d4") => (
    <div style={{ fontSize: 13, fontWeight: 700, color, marginBottom: 10 }}>{icon} {label}</div>
  );

  return (
    <div>
      <p style={{ fontSize: 13, color: "#94a3b8", marginBottom: 8 }}>Enter any medicine — generic, brand, or Indian trade name.</p>

      <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
        <input value={input} onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && search()}
          placeholder="e.g. Paracetamol, Crocin, Dolo 650…"
          style={{ flex: 1, padding: "12px 16px", borderRadius: 10, border: "1.5px solid #334155", background: "#0f172a", color: "#e2e8f0", fontSize: 15, outline: "none" }}
        />
        <button onClick={() => search()} disabled={!input.trim() || loading} style={{
          padding: "12px 24px", borderRadius: 10, border: "none",
          background: loading ? "#334155" : "linear-gradient(135deg,#8b5cf6,#06b6d4)",
          color: "#fff", fontWeight: 700, fontSize: 15, cursor: "pointer", opacity: !input.trim() ? 0.5 : 1,
        }}>
          {loading ? "Searching…" : "🔍 Search"}
        </button>
      </div>

      <div style={{ marginBottom: 16 }}>
        <p style={{ fontSize: 12, color: "#475569", marginBottom: 8 }}>Popular:</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {POPULAR.map((m) => (
            <button key={m} onClick={() => { setInput(m); search(m); }} style={{
              padding: "5px 14px", borderRadius: 20, border: "1px solid #334155",
              background: "#1e293b", color: "#94a3b8", fontSize: 12, cursor: "pointer",
            }}>{m}</button>
          ))}
        </div>
      </div>

      {history.length > 0 && !result && (
        <div style={{ marginBottom: 16 }}>
          <p style={{ fontSize: 12, color: "#475569", marginBottom: 8 }}>Recent:</p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {history.map((h) => (
              <button key={h} onClick={() => { setInput(h); search(h); }} style={{
                padding: "4px 12px", borderRadius: 20, border: "1px solid #1e40af",
                background: "#1e293b", color: "#60a5fa", fontSize: 12, cursor: "pointer",
              }}>🕐 {h}</button>
            ))}
          </div>
        </div>
      )}

      {loading && <p style={{ color: "#64748b", textAlign: "center", padding: 30, fontSize: 28 }}>💊</p>}

      {error && (
        <div style={{ background: "#450a0a", border: "1px solid #7f1d1d", borderRadius: 10, padding: 16, color: "#fca5a5", fontSize: 13 }}>
          ❌ {error}
        </div>
      )}

      {result && (
        <div className="fade-in">
          {/* Header */}
          <div style={{ background: "linear-gradient(135deg,#1e1b4b,#1e293b)", borderRadius: 16, padding: 24, marginBottom: 16, border: "1px solid #312e81" }}>
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
              <div>
                <h2 style={{ color: "#e2e8f0", fontSize: 22, fontWeight: 800, marginBottom: 4 }}>{result.name}</h2>
                <p style={{ color: "#a78bfa", fontSize: 14 }}>Generic: {result.genericName}</p>
                <p style={{ color: "#64748b", fontSize: 13 }}>Category: {result.category}</p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-end" }}>
                <Badge label={result.type} />
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {result.availableAs?.map((f) => (
                    <span key={f} style={{ background: "#0f172a", color: "#64748b", padding: "2px 10px", borderRadius: 10, fontSize: 11 }}>{f}</span>
                  ))}
                </div>
              </div>
            </div>
            {result.brandNames?.length > 0 && (
              <div style={{ marginTop: 14, paddingTop: 14, borderTop: "1px solid #312e81" }}>
                <p style={{ fontSize: 12, color: "#64748b", marginBottom: 8 }}>Brand Names:</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {result.brandNames.map((b) => (
                    <span key={b} style={{ background: "#0f172a", color: "#c084fc", padding: "3px 12px", borderRadius: 20, fontSize: 12, border: "1px solid #4c1d95" }}>{b}</span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Diseases */}
          {card(
            <>
              {sectionTitle("🦠", "Used For — Which Disease & How")}
              <div style={{ display: "grid", gap: 10 }}>
                {result.diseases?.map((d, i) => {
                  const s = ROLE_STYLE[d.role] ?? ROLE_STYLE["Off-label"];
                  return (
                    <div key={i} style={{ display: "flex", gap: 12, borderLeft: `4px solid ${s.color}`, paddingLeft: 12, paddingTop: 4, paddingBottom: 4 }}>
                      <span style={{ fontSize: 18 }}>{["🎯","💊","🔬"][i] ?? "💊"}</span>
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                          <span style={{ fontWeight: 700, color: "#e2e8f0" }}>{d.disease}</span>
                          <Badge label={d.role} customBg={s.bg} customColor={s.color} />
                        </div>
                        <p style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.5 }}>{d.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div style={{ display: "flex", gap: 16, marginTop: 12, flexWrap: "wrap" }}>
                {Object.entries(ROLE_STYLE).map(([r, s]) => (
                  <span key={r} style={{ fontSize: 11, color: s.color, display: "flex", alignItems: "center", gap: 4 }}>
                    <span style={{ width: 8, height: 8, borderRadius: "50%", background: s.color, display: "inline-block" }} />{r}
                  </span>
                ))}
              </div>
            </>,
            { marginBottom: 16 }
          )}

          {/* How it works */}
          {card(<><div style={{ fontSize: 13, fontWeight: 700, color: "#06b6d4", marginBottom: 8 }}>⚙️ How It Works</div><p style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.7 }}>{result.howItWorks}</p></>, { marginBottom: 16 })}

          {/* Dosage + Pregnancy */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
            {card(<><div style={{ fontSize: 13, fontWeight: 700, color: "#f59e0b", marginBottom: 8 }}>💊 Typical Dosage</div><p style={{ fontSize: 13, color: "#94a3b8" }}>{result.dosage}</p></>)}
            {card(<>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#f472b6", marginBottom: 8 }}>🤰 Pregnancy Safe?</div>
              <p style={{ fontSize: 15, fontWeight: 700, color: result.pregnancySafe === "Yes" ? "#34d399" : result.pregnancySafe === "No" ? "#f87171" : "#fcd34d" }}>{result.pregnancySafe}</p>
            </>)}
          </div>

          {/* Side effects */}
          {card(
            <><div style={{ fontSize: 13, fontWeight: 700, color: "#f87171", marginBottom: 10 }}>⚡ Side Effects</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {result.sideEffects?.map((s) => (<span key={s} style={{ background: "#450a0a", color: "#fca5a5", padding: "4px 12px", borderRadius: 20, fontSize: 12 }}>{s}</span>))}
            </div></>,
            { marginBottom: 16 }
          )}

          {/* Contraindications + Interactions */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
            {card(<>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#fb923c", marginBottom: 10 }}>🚫 Do Not Take If</div>
              {result.contraindications?.map((c, i) => <div key={i} style={{ fontSize: 12, color: "#94a3b8", padding: "4px 0", borderBottom: "1px solid #0f172a" }}>• {c}</div>)}
            </>)}
            {card(<>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#e879f9", marginBottom: 10 }}>⚠️ Drug Interactions</div>
              {result.interactions?.map((c, i) => <div key={i} style={{ fontSize: 12, color: "#94a3b8", padding: "4px 0", borderBottom: "1px solid #0f172a" }}>• {c}</div>)}
            </>)}
          </div>

          <WarningBox message={result.warning} />
          <p style={{ marginTop: 12, fontSize: 12, color: "#475569", textAlign: "center" }}>
            ℹ️ For educational purposes only. Consult a physician or pharmacist before use.
          </p>
        </div>
      )}
    </div>
  );
}
export default MedicineInfo;
