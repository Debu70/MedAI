import { useState } from "react";
import ecommerceLinks from "../data/pharmacyData";

function FindMedicineOnline() {
  const [search, setSearch] = useState("");
  return (
    <div>
      <p style={{ fontSize: 13, color: "#94a3b8", marginBottom: 8 }}>Type a medicine name to search across all platforms.</p>
      <input value={search} onChange={(e) => setSearch(e.target.value)}
        placeholder="e.g. Crocin, Metformin, Vitamin D3…"
        style={{ width: "100%", boxSizing: "border-box", padding: "12px 16px", borderRadius: 10, border: "1.5px solid #334155", background: "#0f172a", color: "#e2e8f0", fontSize: 15, outline: "none", marginBottom: 20 }}
      />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(230px,1fr))", gap: 16 }}>
        {ecommerceLinks.map((site) => (
          <a key={site.name} href={search.trim() ? `${site.url}${site.searchPath}${encodeURIComponent(search)}` : site.url}
            target="_blank" rel="noreferrer"
            style={{ display: "block", textDecoration: "none", background: "#1e293b", borderRadius: 14, padding: 20, borderTop: `3px solid ${site.color}`, transition: "transform .2s" }}
            onMouseOver={(e) => e.currentTarget.style.transform = "translateY(-4px)"}
            onMouseOut={(e)  => e.currentTarget.style.transform = "translateY(0)"}
          >
            <div style={{ fontSize: 32, marginBottom: 8 }}>{site.icon}</div>
            <div style={{ fontWeight: 700, color: site.color, fontSize: 18 }}>{site.name}</div>
            <div style={{ fontSize: 13, color: "#94a3b8", marginTop: 4 }}>{site.desc}</div>
            {search.trim() && (
              <div style={{ marginTop: 12, fontSize: 12, background: site.color + "22", color: site.color, padding: "4px 12px", borderRadius: 20, display: "inline-block" }}>
                Search "{search}" →
              </div>
            )}
          </a>
        ))}
      </div>
    </div>
  );
}
export default FindMedicineOnline;
