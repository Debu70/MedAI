const TABS = [
  "💊 Medicine Advisor",
  "🔍 Medicine Info",
  "📄 Prescription Upload",
  "🛒 Find Online",
  "👨‍⚕️ Top Doctors",
];

function TabBar({ activeTab, onTabChange }) {
  return (
    <nav style={{ background: "#0f172a", borderBottom: "1px solid #1e293b", padding: "0 24px", overflowX: "auto" }}>
      <div style={{ maxWidth: 860, margin: "0 auto", display: "flex" }}>
        {TABS.map((tab, i) => (
          <button key={i} onClick={() => onTabChange(i)} style={{
            padding: "14px 16px", border: "none",
            borderBottom: activeTab === i ? "2px solid #06b6d4" : "2px solid transparent",
            background: "transparent",
            color:      activeTab === i ? "#06b6d4" : "#64748b",
            fontWeight: activeTab === i ? 700 : 500,
            fontSize: 13, cursor: "pointer", whiteSpace: "nowrap",
            transition: "color .15s, border-color .15s",
          }}>
            {tab}
          </button>
        ))}
      </div>
    </nav>
  );
}
export default TabBar;
