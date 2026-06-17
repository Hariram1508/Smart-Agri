import { useState, useEffect } from "react";
import api from "../api/client";

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

function summarize(item) {
  if (item.type === "crop_recommendation") {
    const top = item.result?.crops?.[0];
    return top ? `Top suggestion: ${top.name} (${top.match_percent}% match)` : "Crop recommendation";
  }
  if (item.type === "disease_detection") {
    return item.result?.disease_name || "Disease detection";
  }
  return "Result";
}

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError("");
      try {
        const params = filter !== "all" ? { type: filter } : {};
        const res = await api.get("/ai/history", { params });
        setHistory(res.data.history);
      } catch (err) {
        setError("Could not load history. Please try again.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [filter]);

  return (
    <section className="panel">
      <div className="panel-head">
        <span className="num">03</span>
        <h2>Your History</h2>
        <p className="ta">உங்கள் முந்தைய பயிர் பரிந்துரைகள் மற்றும் நோய் கண்டறிதல்களைப் பார்க்கவும்.</p>
      </div>

      <div style={{ display: "flex", gap: "12px", marginBottom: "24px" }}>
        <button
          className={filter === "all" ? "btn btn-primary" : "btn btn-secondary"}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          className={filter === "crop_recommendation" ? "btn btn-primary" : "btn btn-secondary"}
          onClick={() => setFilter("crop_recommendation")}
        >
          🌱 Crops
        </button>
        <button
          className={filter === "disease_detection" ? "btn btn-primary" : "btn btn-secondary"}
          onClick={() => setFilter("disease_detection")}
        >
          🔬 Disease
        </button>
      </div>

      {loading && (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading history...</p>
        </div>
      )}

      {error && <div className="error-state">{error}</div>}

      {!loading && history.length === 0 && (
        <div className="field-card" style={{ textAlign: "center", color: "var(--ink-soft)" }}>
          <p>No history yet. Try a crop recommendation or disease detection first.</p>
        </div>
      )}

      {!loading &&
        history.map((item) => (
          <div className="history-item" key={item._id}>
            <div>
              <span className="htype">{item.type === "crop_recommendation" ? "Crop" : "Disease"}</span>
              <div className="hsummary">{summarize(item)}</div>
            </div>
            <div className="hdate">{formatDate(item.createdAt)}</div>
          </div>
        ))}
    </section>
  );
}
