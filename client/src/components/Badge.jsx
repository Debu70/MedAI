const PRESETS = {
  OTC:         { bg: "#064e3b", color: "#34d399" },
  Rx:          { bg: "#4c1d95", color: "#a78bfa" },
  "OTC/Rx":    { bg: "#1e3a5f", color: "#60a5fa" },
  Primary:     { bg: "#064e3b", color: "#34d399" },
  Secondary:   { bg: "#1e3a5f", color: "#60a5fa" },
  "Off-label": { bg: "#3b1f5e", color: "#c084fc" },
};

function Badge({ label, customBg, customColor }) {
  const preset = PRESETS[label] || {};
  return (
    <span style={{
      display: "inline-block", padding: "2px 10px", borderRadius: 999,
      fontSize: 11, fontWeight: 600,
      background: customBg    || preset.bg    || "#1e293b",
      color:      customColor || preset.color || "#94a3b8",
    }}>
      {label}
    </span>
  );
}
export default Badge;
