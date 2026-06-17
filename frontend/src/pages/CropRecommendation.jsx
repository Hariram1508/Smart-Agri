import { useState } from "react";
import api from "../api/client";

const initialForm = {
  nitrogen: "",
  phosphorus: "",
  potassium: "",
  ph: "",
  temperature: "",
  humidity: "",
  rainfall: "",
  soilType: "Loamy",
  region: "",
};

export default function CropRecommendation() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setResult(null);

    const required = ["nitrogen", "phosphorus", "potassium", "ph", "temperature", "humidity", "rainfall"];
    const missing = required.some((field) => !form[field]);
    if (missing) {
      setError("Please fill in all the soil and climate fields. / தயவுசெய்து அனைத்து விவரங்களையும் நிரப்பவும்.");
      return;
    }

    setLoading(true);
    try {
      const res = await api.post("/ai/crop-recommendation", form);
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Could not get crop recommendation. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="panel">
      <div className="panel-head">
        <span className="num">01</span>
        <h2>Crop Recommendation</h2>
        <p className="ta">உங்கள் மண் மற்றும் காலநிலை விவரங்களை உள்ளிடவும். AI சிறந்த பயிரை பரிந்துரைக்கும்.</p>
      </div>

      <div className="field-card">
        <form onSubmit={handleSubmit}>
          <div className="grid-form">
            <div className="form-group">
              <label>
                Nitrogen (N) — kg/ha<span className="ta-sub ta">நைட்ரஜன்</span>
              </label>
              <input type="number" value={form.nitrogen} onChange={(e) => update("nitrogen", e.target.value)} placeholder="e.g. 90" />
            </div>
            <div className="form-group">
              <label>
                Phosphorus (P) — kg/ha<span className="ta-sub ta">பாஸ்பரஸ்</span>
              </label>
              <input type="number" value={form.phosphorus} onChange={(e) => update("phosphorus", e.target.value)} placeholder="e.g. 42" />
            </div>
            <div className="form-group">
              <label>
                Potassium (K) — kg/ha<span className="ta-sub ta">பொட்டாசியம்</span>
              </label>
              <input type="number" value={form.potassium} onChange={(e) => update("potassium", e.target.value)} placeholder="e.g. 43" />
            </div>
            <div className="form-group">
              <label>
                Soil pH<span className="ta-sub ta">மண் pH</span>
              </label>
              <input type="number" step="0.1" value={form.ph} onChange={(e) => update("ph", e.target.value)} placeholder="e.g. 6.5" />
            </div>
            <div className="form-group">
              <label>
                Temperature (°C)<span className="ta-sub ta">வெப்பநிலை</span>
              </label>
              <input type="number" value={form.temperature} onChange={(e) => update("temperature", e.target.value)} placeholder="e.g. 28" />
            </div>
            <div className="form-group">
              <label>
                Humidity (%)<span className="ta-sub ta">ஈரப்பதம்</span>
              </label>
              <input type="number" value={form.humidity} onChange={(e) => update("humidity", e.target.value)} placeholder="e.g. 80" />
            </div>
            <div className="form-group">
              <label>
                Rainfall (mm)<span className="ta-sub ta">மழைப்பொழிவு</span>
              </label>
              <input type="number" value={form.rainfall} onChange={(e) => update("rainfall", e.target.value)} placeholder="e.g. 200" />
            </div>
            <div className="form-group">
              <label>
                Soil Type<span className="ta-sub ta">மண் வகை</span>
              </label>
              <select value={form.soilType} onChange={(e) => update("soilType", e.target.value)}>
                <option value="Loamy">Loamy</option>
                <option value="Clay">Clay</option>
                <option value="Sandy">Sandy</option>
                <option value="Black">Black soil</option>
                <option value="Red">Red soil</option>
                <option value="Alluvial">Alluvial</option>
              </select>
            </div>
            <div className="form-group">
              <label>
                State / Region<span className="ta-sub ta">மாநிலம்</span>
              </label>
              <input type="text" value={form.region} onChange={(e) => update("region", e.target.value)} placeholder="e.g. Tamil Nadu" />
            </div>
          </div>
          <button className="btn btn-primary" type="submit" disabled={loading}>
            🌱 Get Recommendation
          </button>
        </form>

        {loading && (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Analyzing soil & climate data...</p>
            <p className="ta" style={{ fontSize: "0.85rem", marginTop: "4px" }}>
              தரவை பகுப்பாய்வு செய்கிறது...
            </p>
          </div>
        )}

        {error && <div className="error-state">{error}</div>}

        {result && (
          <div style={{ marginTop: "28px" }}>
            <h3 style={{ fontFamily: "'Fraunces',serif", marginBottom: "18px", fontSize: "1.2rem" }}>
              Top Recommended Crops
            </h3>
            <div className="result-grid">
              {result.crops.map((crop, i) => (
                <div key={i} className={`crop-result-card ${i === 0 ? "top" : ""}`}>
                  <div className="crop-rank">{i === 0 ? "★ Best Match" : `Rank ${i + 1}`}</div>
                  <div className="crop-name">{crop.name}</div>
                  <div className="crop-name-ta ta">{crop.name_ta}</div>
                  <div className="crop-match">
                    <div className="match-bar">
                      <div className="match-fill" style={{ width: `${crop.match_percent}%` }}></div>
                    </div>
                    <span className="match-pct">{crop.match_percent}%</span>
                  </div>
                  <div className="crop-note">{crop.reason}</div>
                  <div style={{ marginTop: "10px", fontSize: "0.8rem", color: "var(--soil-dark)", fontWeight: 600 }}>
                    📅 {crop.season}
                  </div>
                </div>
              ))}
            </div>
            <div className="field-card" style={{ background: "var(--cream)", borderLeft: "4px solid var(--leaf)" }}>
              <strong style={{ fontFamily: "'Fraunces',serif", display: "block", marginBottom: "8px" }}>
                Why this recommendation?
              </strong>
              {result.explanation}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
