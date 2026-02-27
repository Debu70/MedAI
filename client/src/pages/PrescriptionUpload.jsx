import { useState, useRef } from "react";
import { callClaude } from "../utils/claudeApi";
import { PRESCRIPTION_READER_PROMPT } from "../utils/prompts";

function PrescriptionUpload() {
  const [file,    setFile]    = useState(null);
  const [preview, setPreview] = useState(null);
  const [result,  setResult]  = useState("");
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");
  const fileRef = useRef();

  const handleFile = (f) => {
    setFile(f); setResult(""); setError("");
    if (f.type.startsWith("image/")) {
      const r = new FileReader();
      r.onload = (e) => setPreview(e.target.result);
      r.readAsDataURL(f);
    } else { setPreview(null); }
  };

  const analyze = async () => {
    if (!file) return;
    setLoading(true); setResult(""); setError("");
    try {
      const base64 = await new Promise((res, rej) => {
        const r = new FileReader();
        r.onload  = (e) => res(e.target.result.split(",")[1]);
        r.onerror = () => rej(new Error("File read failed"));
        r.readAsDataURL(file);
      });

      const isImage = file.type.startsWith("image/");
      const content = isImage
        ? [{ type: "image", source: { type: "base64", media_type: file.type, data: base64 } }, { type: "text", text: "Read this prescription." }]
        : [{ type: "document", source: { type: "base64", media_type: "application/pdf", data: base64 } }, { type: "text", text: "Read this prescription." }];

      const text = await callClaude(PRESCRIPTION_READER_PROMPT, [{ role: "user", content }]);
      setResult(text);
    } catch (e) {
      setError(`Error: ${e.message}. Make sure the backend server is running on port 5000.`);
    }
    setLoading(false);
  };

  return (
    <div>
      <div onClick={() => fileRef.current.click()} onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => { e.preventDefault(); handleFile(e.dataTransfer.files[0]); }}
        style={{ border: "2px dashed #334155", borderRadius: 16, padding: "36px 24px", textAlign: "center", cursor: "pointer", background: file ? "#1e293b" : "transparent" }}>
        <div style={{ fontSize: 44, marginBottom: 10 }}>{file ? "📄" : "⬆️"}</div>
        <p style={{ color: "#94a3b8" }}>{file ? file.name : "Drag & drop or click to upload prescription"}</p>
        <p style={{ color: "#475569", fontSize: 12, marginTop: 6 }}>Supports JPG, PNG, PDF</p>
        <input ref={fileRef} type="file" accept=".jpg,.jpeg,.png,.pdf" style={{ display: "none" }}
          onChange={(e) => handleFile(e.target.files[0])} />
      </div>

      {preview && <img src={preview} alt="Preview" style={{ maxHeight: 200, borderRadius: 10, marginTop: 14, maxWidth: "100%", display: "block" }} />}

      {file && (
        <button onClick={analyze} disabled={loading} style={{
          width: "100%", marginTop: 14, padding: 14, borderRadius: 10, border: "none",
          background: "linear-gradient(135deg,#06b6d4,#3b82f6)", color: "#fff", fontWeight: 700, fontSize: 16, cursor: "pointer",
        }}>
          {loading ? "🔍 Reading Prescription…" : "📋 Analyze Prescription"}
        </button>
      )}

      {error && <div style={{ marginTop: 14, background: "#450a0a", border: "1px solid #7f1d1d", borderRadius: 10, padding: 14, color: "#fca5a5", fontSize: 13 }}>❌ {error}</div>}

      {result && (
        <div className="fade-in" style={{ marginTop: 16, background: "#1e293b", borderRadius: 12, padding: 20 }}>
          <div style={{ color: "#06b6d4", fontWeight: 700, marginBottom: 14 }}>📋 Prescription Analysis</div>
          {result.split("\n").map((line, i) => {
            const isH = /^#{1,3} /.test(line) || /^[A-Z][^a-z]{3,}:/.test(line);
            const clean = line.replace(/^#{1,3} /, "");
            if (!clean.trim()) return <div key={i} style={{ height: 6 }} />;
            return <div key={i} style={{ fontSize: isH ? 14 : 13, fontWeight: isH ? 700 : 400, color: isH ? "#38bdf8" : "#cbd5e1", lineHeight: 1.7, marginTop: isH ? 10 : 0 }}>{clean}</div>;
          })}
          <p style={{ marginTop: 16, fontSize: 12, color: "#475569" }}>⚠️ AI reading may not be 100% accurate. Verify with your pharmacist.</p>
        </div>
      )}
    </div>
  );
}
export default PrescriptionUpload;
