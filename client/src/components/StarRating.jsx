function StarRating({ rating, max = 5 }) {
  return (
    <span style={{ color: "#f1c40f", fontSize: 14, letterSpacing: 1 }}>
      {"★".repeat(Math.round(rating))}
      <span style={{ color: "#334155" }}>{"☆".repeat(max - Math.round(rating))}</span>
    </span>
  );
}
export default StarRating;
