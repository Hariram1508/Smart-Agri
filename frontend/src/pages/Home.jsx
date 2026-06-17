import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const navigate = useNavigate();
  const { user } = useAuth();

  function goTo(path) {
    if (user) {
      navigate(path);
    } else {
      navigate("/login");
    }
  }

  return (
    <div>
      <div className="hero">
        <div>
          <div className="hero-eyebrow">AI-Based Smart Agriculture</div>
          <h2>
            Grow smarter with
            <br />
            <em>data, not guesswork.</em>
          </h2>
          <p className="hero-tamil ta">
            மண், காலநிலை மற்றும் பயிர் தேவைகளுக்கு ஏற்ப AI பரிந்துரைகள் பெறுங்கள்.
          </p>
          <p className="hero-desc">
            Enter your soil and weather conditions to get AI-powered crop recommendations, or upload a leaf photo to
            instantly detect plant diseases and get treatment advice — built for real farm decisions.
          </p>
          <div className="hero-cta">
            <button className="btn btn-primary" onClick={() => goTo("/crop")}>
              🌱 Crop Recommendation
            </button>
            <button className="btn btn-secondary" onClick={() => goTo("/disease")}>
              🔬 Detect Disease
            </button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-card hc1">
            <div className="hc-label">Recommended Crop</div>
            <div className="hc-value">Paddy</div>
            <div className="hc-sub">92% match · Kharif season</div>
          </div>
          <div className="hero-card hc2">
            <div className="hc-label" style={{ color: "var(--gold-light)" }}>
              Leaf Health
            </div>
            <div className="hc-value">Healthy</div>
            <div className="hc-sub">No disease detected</div>
          </div>
        </div>
      </div>

      <section className="panel">
        <div className="panel-head">
          <span className="num">What it does</span>
          <h2>Two tools, one goal — better harvests</h2>
        </div>
        <div className="result-grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
          <div className="field-card">
            <div style={{ fontSize: "2rem", marginBottom: "12px" }}>🌱</div>
            <h3 style={{ fontFamily: "'Fraunces',serif", fontSize: "1.3rem", marginBottom: "8px" }}>
              Crop Recommendation
            </h3>
            <p className="ta" style={{ color: "var(--soil)", fontSize: "0.92rem", marginBottom: "10px" }}>
              மண் வகை மற்றும் காலநிலையின் அடிப்படையில் சிறந்த பயிர் பரிந்துரை
            </p>
            <p style={{ color: "var(--ink-soft)", fontSize: "0.94rem" }}>
              Tell us your soil nutrients (N-P-K), pH, rainfall, and temperature. Our AI suggests the top 3 crops
              best suited for your land right now.
            </p>
          </div>
          <div className="field-card">
            <div style={{ fontSize: "2rem", marginBottom: "12px" }}>🔬</div>
            <h3 style={{ fontFamily: "'Fraunces',serif", fontSize: "1.3rem", marginBottom: "8px" }}>
              Disease Detection
            </h3>
            <p className="ta" style={{ color: "var(--soil)", fontSize: "0.92rem", marginBottom: "10px" }}>
              இலை புகைப்படத்தை பதிவேற்றி நோயை கண்டறியவும்
            </p>
            <p style={{ color: "var(--ink-soft)", fontSize: "0.94rem" }}>
              Upload a photo of an affected leaf. Our AI identifies the disease and gives clear, practical
              treatment steps in plain language.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
