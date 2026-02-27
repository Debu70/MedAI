import { useState } from "react";
import MedicineCard from "../components/MedicineCard";
import WarningBox   from "../components/WarningBox";
import diseaseData  from "../data/diseaseData";
import { callClaudeJSON } from "../utils/claudeApi";
import { DISEASE_ADVISOR_PROMPT } from "../utils/prompts";

const KNOWN = Object.keys(diseaseData);
const HINTS = ["fever", "diabetes", "hypertension", "cold", "headache", "acidity", "infection"];

function MedicineAdvisor() {
  const [input,   setInput]   = useState("");
  const [result,  setResult]  = useState(null);
  const [aiText,  setAiText]  = useState("");
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");

  const run = async (q) => {
    const query = q ?? input;
    if (!query.trim()) return;
    setLoading(true); setResult(null); setAiText(""); setError("");

    const matched = KNOWN.find((d) => query.toLowerCase().includes(d));
    if (matched) {
      setTimeout(() => { setResult(diseaseData[matched]); setLoading(false); }, 500);
      return;
    }

    try {
      const parsed = await callClaudeJSON(DISEASE_ADVISOR_PROMPT, [
        { role: "user", content: `Disease/Symptoms: ${query}` },
      ]);
      if (parsed?.medicines?.length) setResult(parsed);
      else setAiText(JSON.stringify(parsed, null, 2));
    } catch (e) {
      setError(`Error: ${e.message}. Make sure the backend server is running on port 5000.`);
    }
    setLoading(false);
  };

  return (
    <div>
      <p style={{ fontSize: 13, color: "#94a3b8", marginBottom: 8 }}>
        Type a disease or symptom below. Known diseases load instantly; others use AI.
      </p>

      <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
        <input value={input} onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && run()}
          placeholder="e.g. fever, malaria, arthritis…"
          style={{ flex: 1, padding: "12px 16px", borderRadius: 10, border: "1.5px solid #334155", background: "#0f172a", color: "#e2e8f0", fontSize: 15, outline: "none" }}
        />
        <button onClick={() => run()} disabled={!input.trim() || loading} style={{
          padding: "12px 24px", borderRadius: 10, border: "none",
          background: loading ? "#334155" : "linear-gradient(135deg,#06b6d4,#3b82f6)",
          color: "#fff", fontWeight: 700, fontSize: 15, cursor: "pointer", opacity: !input.trim() ? 0.5 : 1,
        }}>
          {loading ? "Analyzing…" : "Analyze"}
        </button>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
        {HINTS.map((tag) => (
          <button key={tag} onClick={() => { setInput(tag); run(tag); }} style={{
            padding: "4px 12px", borderRadius: 20, border: "1px solid #334155",
            background: "#1e293b", color: "#94a3b8", fontSize: 12, cursor: "pointer",
          }}>{tag}</button>
        ))}
      </div>

      {loading && <p style={{ color: "#64748b", textAlign: "center", padding: 20 }}>💊 Fetching recommendations…</p>}

      {error && (
        <div style={{ background: "#450a0a", border: "1px solid #7f1d1d", borderRadius: 10, padding: 16, color: "#fca5a5", fontSize: 13, marginBottom: 16 }}>
          ❌ {error}
        </div>
      )}

      {aiText && (
        <div style={{ background: "#1e293b", borderRadius: 12, padding: 20, marginBottom: 16 }}>
          <div style={{ color: "#06b6d4", fontWeight: 700, marginBottom: 10 }}>🤖 AI Response</div>
          <pre style={{ whiteSpace: "pre-wrap", fontSize: 13, color: "#cbd5e1", lineHeight: 1.7 }}>{aiText}</pre>
        </div>
      )}

      {result && (
        <div className="fade-in">
          <div style={{ background: "#0f172a", borderRadius: 10, padding: "10px 16px", marginBottom: 16, display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 20 }}>🏆</span>
            <div>
              <div style={{ fontSize: 11, color: "#64748b" }}>Best Recommended</div>
              <div style={{ fontWeight: 700, color: "#06b6d4" }}>{result.best}</div>
            </div>
          </div>
          <div style={{ display: "grid", gap: 12, marginBottom: 16 }}>
            {result.medicines?.map((med, i) => <MedicineCard key={i} medicine={med} index={i} />)}
          </div>
          <WarningBox message={result.warning} />
          <p style={{ marginTop: 12, fontSize: 12, color: "#475569", textAlign: "center" }}>
            ℹ️ Always consult a licensed physician before taking any medication.
          </p>
        </div>
      )}
    </div>
  );
}
export default MedicineAdvisor;
