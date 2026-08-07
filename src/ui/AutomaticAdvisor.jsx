import { useState } from "react";
import { recommend } from "../services/recommender.js";
import { analyzeOutcome } from "../services/outcomeAnalyzer.js";
import { createPedagogicalProfile } from "../models/pedagogicalProfile";

const MEDIA_LABELS = {
  image: "Görsel",
  audio: "Ses",
  video: "Video",
  text: "Metin"
};

function formatMediaList(media = "") {
  if (!media) return "-";
  return MEDIA_LABELS[media] || media;
}

export default function AutomaticAdvisor({
  outcome,
  profile,
  recommendations,
  onOutcomeChange,
  onProfileChange,
  onRecommendationsChange,
  onCourseFlowChange,
  onCreateActivity
}) {
  const [analysis, setAnalysis] = useState(null);

  const handleAnalyze = () => {
    const suggestion = analyzeOutcome(outcome);
    if (!suggestion) {
      setAnalysis(null);
      onProfileChange(createPedagogicalProfile());
      onRecommendationsChange([]);
      onCourseFlowChange([]);
      return;
    }

    setAnalysis(suggestion);
    onProfileChange(suggestion);
    onCourseFlowChange([]);

    const recs = recommend(suggestion);
    onRecommendationsChange(recs);
  };

  const createActivity = (tool) => {
    const template = {
      activityType: tool.id,
      title: tool.title || tool.title_tr || tool.id,
      metadata: { toolId: tool.id, reason: "automatic" },
      content: {},
      pedagogicalContext: analysis
        ? {
            learnerAction: analysis.learnerAction,
            taxonomy: analysis.taxonomy,
            media: analysis.media,
            evaluation: analysis.evaluation
          }
        : {}
    };

    onCreateActivity?.(tool.id, template, template.title);
  };

  return (
    <div style={{ display: "grid", gap: 18 }}>
      <div>
        <label style={{ display: "block", marginBottom: 6 }}>Öğrenme Çıktısı:</label>
        <textarea
          value={outcome}
          onChange={(e) => onOutcomeChange(e.target.value)}
          rows={4}
          style={{ width: "100%", padding: 12, borderRadius: 10, border: "1px solid #cbd5e1" }}
          placeholder="Öğrenci fotosentez sürecini açıklar."
        />
      </div>

      <button
        onClick={handleAnalyze}
        style={{ padding: "12px 18px", borderRadius: 10, border: "none", background: "#2563eb", color: "white", cursor: "pointer" }}
      >
        🔍 Analiz Et
      </button>

      {analysis && (
        <div style={{ padding: 16, background: "#eff6ff", borderRadius: 12, border: "1px solid #bfdbfe" }}>
          <strong>Pedagojik Profil</strong>
          <div style={{ marginTop: 10 }}>Öğrenci Eylemi: {analysis.learnerAction}</div>
          <div>Taksonomi: {analysis.taxonomy}</div>
          <div>Medya: {formatMediaList(analysis.media)}</div>
          <div>Değerlendirme: {analysis.evaluation}</div>
          <div>Güven: {analysis.confidence?.toFixed(2) || 0}</div>
          <div style={{ marginTop: 8, fontSize: 13, color: "#374151" }}>
            Öneriler: {recommendations?.map((item) => item.title).join(" • ") || "Henüz öneri yok"}
          </div>
        </div>
      )}

      {recommendations && recommendations.length > 0 && (
        <div style={{ padding: 16, borderRadius: 12, background: "#ffffff", border: "1px solid #e5e7eb" }}>
          <strong>Önerilen Etkinlikler</strong>
          <ul style={{ marginTop: 10, paddingLeft: 20 }}>
            {recommendations.map((tool) => (
              <li key={tool.id} style={{ marginBottom: 8 }}>
                <div style={{ fontWeight: 700 }}>{tool.title}</div>
                <button
                  onClick={() => createActivity(tool)}
                  style={{ marginTop: 8, padding: "8px 12px", borderRadius: 10, border: "none", background: "#10b981", color: "white", cursor: "pointer" }}
                >
                  Etkinlik Oluştur
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
