function WarningBox({ message }) {
  if (!message) return null;
  return (
    <div style={{
      background: "#451a03", border: "1px solid #92400e",
      borderRadius: 10, padding: "12px 16px",
      color: "#fcd34d", fontSize: 13, lineHeight: 1.6,
    }}>
      ⚠️ <strong>Warning:</strong> {message}
    </div>
  );
}
export default WarningBox;
