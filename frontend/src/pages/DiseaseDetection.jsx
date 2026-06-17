import { useState, useRef } from "react";
import api from "../api/client";

export default function DiseaseDetection() {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const inputRef = useRef(null);

  function handleFileSelect(selectedFile) {
    if (!selectedFile || !selectedFile.type.startsWith("image/")) return;
    setFile(selectedFile);
    setPreviewUrl(URL.createObjectURL(selectedFile));
    setResult(null);
    setError("");
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragging(false);
    if (e.dataTransfer.files.length) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  }

  function resetUpload() {
    setFile(null);
    setPreviewUrl(null);
    setResult(null);
    setError("");
    if (inputRef.current) inputRef.current.value = "";
  }

  async function analyze() {
    if (!file) return;
    setLoading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("leaf", file);
      const res = await api.post("/ai/disease-detection", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Could not analyze the image. Please try a clearer photo.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="panel">
      <div className="panel-head">
        <span className="num">02</span>
        <h2>Plant Disease Detection</h2>
        <p className="ta">
          பாதிக்கப்பட்ட இலையின் புகைப்படத்தை பதிவேற்றவும். AI நோயை கண்டறிந்து சிகிச்சை வழிமுறைகளை தரும்.
        </p>
      </div>

      <div className="field-card">
        {!previewUrl ? (
          <div
            className={`upload-zone ${dragging ? "drag" : ""}`}
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
          >
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              onChange={(e) => handleFileSelect(e.target.files[0])}
            />
            <div className="upload-icon">📷</div>
            <h3>Click or drop a leaf photo here</h3>
            <p>JPG or PNG, clear close-up of the affected leaf works best</p>
            <p className="ta-sub ta">இலையின் தெளிவான புகைப்படத்தை பதிவேற்றவும்</p>
          </div>
        ) : (
          <>
            <img src={previewUrl} alt="Uploaded leaf preview" className="leaf-preview" />
            <div style={{ display: "flex", gap: "12px" }}>
              <button className="btn btn-primary" onClick={analyze} disabled={loading}>
                🔬 Analyze Leaf
              </button>
              <button className="btn btn-secondary" onClick={resetUpload} disabled={loading}>
                ↺ Upload Another
              </button>
            </div>
          </>
        )}

        {loading && (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Examining leaf for signs of disease...</p>
            <p className="ta" style={{ fontSize: "0.85rem", marginTop: "4px" }}>
              இலையை பரிசோதிக்கிறது...
            </p>
          </div>
        )}

        {error && <div className="error-state">{error}</div>}

        {result && (
          <div style={{ marginTop: "28px" }}>
            <div className="disease-result">
              <div className="disease-result-head">
                <h3 style={{ fontFamily: "'Fraunces',serif", fontSize: "1.1rem" }}>Analysis Result</h3>
                <span className={`disease-status ${result.is_healthy ? "good" : "bad"}`}>
                  {result.is_healthy ? "✓ Healthy" : "⚠ Disease Detected"}
                </span>
              </div>
              <div className="disease-result-body">
                <h3>{result.disease_name}</h3>
                <div className="ta-line ta">{result.disease_name_ta}</div>
                <p style={{ color: "var(--ink-soft)" }}>{result.description}</p>
                <p style={{ marginTop: "10px", fontSize: "0.85rem", color: "var(--soil-dark)", fontWeight: 600 }}>
                  Confidence: {result.confidence}%
                </p>

                {!result.is_healthy && result.treatment_steps?.length > 0 && (
                  <div className="treatment-block">
                    <h4>Treatment Steps · சிகிச்சை வழிமுறைகள்</h4>
                    <ul>
                      {result.treatment_steps.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {result.prevention_tip && (
                  <div className="treatment-block prevention">
                    <h4>Prevention Tip</h4>
                    <p style={{ color: "var(--ink-soft)", fontSize: "0.94rem" }}>{result.prevention_tip}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
