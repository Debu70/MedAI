import StarRating from "./StarRating";
import Badge from "./Badge";

const BORDER_COLORS = ["#06b6d4", "#3b82f6", "#64748b"];

function MedicineCard({ medicine, index }) {
  const { name, type, rating, note } = medicine;
  return (
    <div style={{
      background: "#1e293b", borderRadius: 12, padding: 16,
      borderLeft: `4px solid ${BORDER_COLORS[index] ?? "#64748b"}`,
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
        <div>
          <div style={{ fontWeight: 700, color: "#e2e8f0", fontSize: 16, marginBottom: 4 }}>{name}</div>
          <Badge label={type} />
        </div>
        <StarRating rating={rating} />
      </div>
      {note && <p style={{ marginTop: 8, color: "#94a3b8", fontSize: 13, lineHeight: 1.5 }}>{note}</p>}
    </div>
  );
}
export default MedicineCard;
