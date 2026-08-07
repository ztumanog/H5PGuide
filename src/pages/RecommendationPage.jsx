import React from "react";
import { recommendH5PTools } from "../services/recommender.js";

export default function RecommendationPage({ designPreferences, onGoToFlow, onBack }) {
  // Öneri Motorunu Çağırıyoruz
  const recommendations = recommendH5PTools(designPreferences);

  return (
    <div style={{ maxWidth: 850, margin: "0 auto", padding: 24 }}>
      {onBack && (
        <button onClick={onBack} style={backBtnStyle}>
          ← Tasarım Tercihlerine Dön
        </button>
      )}

      <div style={{ marginBottom: 24 }}>
        <h2 style={{ margin: "0 0 8px 0", color: "#111827", fontSize: 24 }}>
          💡 Çok Ölçütlü H5P Önerileri
        </h2>
        <p style={{ margin: 0, color: "#6B7280", fontSize: 14 }}>
          Tasarım tercihlerinize göre hesaplanan uyumluluk yüzdeleri ve önerilen araçlar:
        </p>
      </div>

      {/* ÖNERİ LİSTESİ */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {recommendations.map((item) => (
          <div key={item.id} style={cardStyle}>
            {/* Sol: Yüzde Rozeti */}
            <div style={scoreBadgeStyle(item.matchScore)}>
              <span style={{ fontSize: 18, fontWeight: 800 }}>%{item.matchScore}</span>
              <span style={{ fontSize: 10, fontWeight: 600 }}>Uyum</span>
            </div>

            {/* Orta: İçerik Bilgileri */}
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <h3 style={{ margin: 0, fontSize: 18, color: "#111827" }}>{item.name}</h3>
                <span style={typeTagStyle}>{item.structure}</span>
              </div>
              <p style={{ margin: "0 0 8px 0", fontSize: 13, color: "#4B5563" }}>
                {item.description}
              </p>

              {/* Eşleşme Nedenleri İpuçları */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {item.matchReasons.map((reason, idx) => (
                  <span key={idx} style={reasonChipStyle}>
                    ✓ {reason}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* KURS AKIŞINA İLERLEME BUTONU */}
      <div style={{ marginTop: 32, textAlign: "right" }}>
        <button onClick={onGoToFlow} style={primaryActionBtnStyle}>
          🗺️ Kurs Akışını Oluştur (Sprint 3) ➔
        </button>
      </div>
    </div>
  );
}

// Dinamik Skor Rengine Göre Badge Stili
const scoreBadgeStyle = (score) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  minWidth: 64,
  height: 64,
  borderRadius: 12,
  background: score >= 80 ? "#ECFDF5" : score >= 50 ? "#FFFBEB" : "#FEF2F2",
  color: score >= 80 ? "#059669" : score >= 50 ? "#D97706" : "#DC2626",
  border: `1px solid ${score >= 80 ? "#A7F3D0" : score >= 50 ? "#FDE68A" : "#FECACA"}`
});

const backBtnStyle = {
  background: "transparent",
  border: "none",
  color: "#2563EB",
  cursor: "pointer",
  fontWeight: 600,
  fontSize: 14,
  marginBottom: 16
};

const cardStyle = {
  display: "flex",
  alignItems: "center",
  gap: 16,
  padding: 16,
  background: "#FFFFFF",
  border: "1px solid #E5E7EB",
  borderRadius: 12,
  boxShadow: "0 1px 3px rgba(0,0,0,0.05)"
};

const typeTagStyle = {
  background: "#F3F4F6",
  color: "#374151",
  padding: "2px 8px",
  borderRadius: 4,
  fontSize: 11,
  fontWeight: 600
};

const reasonChipStyle = {
  background: "#EFF6FF",
  color: "#1E40AF",
  padding: "2px 8px",
  borderRadius: 12,
  fontSize: 11,
  fontWeight: 500
};

const primaryActionBtnStyle = {
  padding: "12px 24px",
  background: "#10B981",
  color: "#FFFFFF",
  border: "none",
  borderRadius: 8,
  fontSize: 15,
  fontWeight: 700,
  cursor: "pointer"
};