import { useEffect, useState } from "react";
import { getProviderInfo } from "../utils/claudeApi";

const PROVIDER_COLORS = {
  groq:      "#10b981",
  gemini:    "#3b82f6",
  openai:    "#8b5cf6",
  anthropic: "#f59e0b",
};

function Header() {
  const [provider, setProvider] = useState(null);

  useEffect(() => {
    getProviderInfo().then(setProvider).catch(() => {});
  }, []);

  return (
    <header style={{
      background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
      borderBottom: "1px solid #1e293b", padding: "20px 24px",
    }}>
      <div style={{ maxWidth: 860, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14, flexWrap: "wrap" }}>
        
        {/* Logo + Title */}
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{
            width: 46, height: 46, borderRadius: 12, flexShrink: 0,
            background: "linear-gradient(135deg, #06b6d4, #3b82f6)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22,
          }}>🧬</div>
          <div>
            <h1 style={{
              margin: 0, fontSize: 24, fontFamily: "'DM Serif Display', serif",
              background: "linear-gradient(135deg, #06b6d4, #a78bfa)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>MedAI Agent</h1>
            <p style={{ margin: 0, fontSize: 11, color: "#64748b", marginTop: 1 }}>
              AI-powered medical information assistant
            </p>
          </div>
        </div>

        {/* Active Provider Badge */}
        {provider && (
          <div style={{
            background: "#0f172a", borderRadius: 10, padding: "8px 14px",
            border: `1px solid ${PROVIDER_COLORS[provider.id] || "#334155"}`,
            display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 2,
          }}>
            <div style={{ fontSize: 10, color: "#475569", textTransform: "uppercase", letterSpacing: 1 }}>
              Active AI Provider
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{
                width: 7, height: 7, borderRadius: "50%",
                background: provider.ready ? (PROVIDER_COLORS[provider.id] || "#34d399") : "#ef4444",
                display: "inline-block",
              }} />
              <span style={{ fontSize: 13, fontWeight: 700, color: PROVIDER_COLORS[provider.id] || "#e2e8f0" }}>
                {provider.name}
              </span>
            </div>
            <div style={{ fontSize: 10, color: "#475569" }}>{provider.model}</div>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
