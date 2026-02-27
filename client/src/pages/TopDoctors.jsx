import { useState } from "react";
import StarRating from "../components/StarRating";
import topDoctors from "../data/doctorsData";

const ALL_CITIES = ["All", ...new Set(topDoctors.map((d) => d.city))];

function TopDoctors() {
  const [city, setCity] = useState("All");
  const filtered = city === "All" ? topDoctors : topDoctors.filter((d) => d.city === city);

  return (
    <div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
        {ALL_CITIES.map((c) => (
          <button key={c} onClick={() => setCity(c)} style={{
            padding: "6px 16px", borderRadius: 20, border: "1.5px solid",
            borderColor: city === c ? "#06b6d4" : "#334155",
            background:  city === c ? "#06b6d420" : "transparent",
            color:       city === c ? "#06b6d4"   : "#94a3b8",
            fontWeight: city === c ? 700 : 500, fontSize: 13, cursor: "pointer",
          }}>{c}</button>
        ))}
      </div>
      <div style={{ display: "grid", gap: 12 }}>
        {filtered.map((doc, i) => {
          const initials = doc.name.split(" ").filter((w) => w !== "Dr.").map((w) => w[0]).slice(0,2).join("");
          return (
            <div key={doc.name} style={{ background: "#1e293b", borderRadius: 14, padding: 18, display: "flex", gap: 16, alignItems: "center" }}>
              <div style={{ width: 54, height: 54, borderRadius: "50%", flexShrink: 0, background: `hsl(${i*43},55%,32%)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 700, color: "#fff" }}>{initials}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, color: "#e2e8f0", fontSize: 16 }}>{doc.name}</div>
                <div style={{ color: "#06b6d4", fontSize: 13 }}>{doc.specialty}</div>
                <div style={{ color: "#64748b", fontSize: 12 }}>{doc.hospital}</div>
              </div>
              <div style={{ textAlign: "right", flexShrink: 0 }}>
                <StarRating rating={doc.rating} />
                <div style={{ fontSize: 12, color: "#64748b", marginTop: 4 }}>{doc.exp}</div>
                <div style={{ marginTop: 6, fontSize: 11, background: "#0f172a", color: "#94a3b8", padding: "2px 10px", borderRadius: 10, display: "inline-block" }}>📍 {doc.city}</div>
              </div>
            </div>
          );
        })}
      </div>
      <p style={{ marginTop: 16, fontSize: 12, color: "#475569", textAlign: "center" }}>Book appointments via 1mg, Practo, or Apollo 24/7.</p>
    </div>
  );
}
export default TopDoctors;
