import { useState } from "react";
import { recommendTools } from "../services/recommender.js";
import { analyzeOutcome } from "../services/outcomeAnalyzer.js";
import { buildJustification } from "../services/justificationEngine.js";
import { generateCourseFlow } from "../services/courseFlowGenerator.js";
import { generateTemplate } from "../services/activityTemplateGenerator.js";

const INTERACTION_LABELS = {
  matching: "Eşleştirme",
  comparison: "Karşılaştırma",
  ordering: "Sıralama",
  explanation: "Açıklama",
  decision: "Karar Verme",
  observing: "Gözlem",
  manual: "Manuel",
  "card-flip": "Kart Çevirme",
  answer: "Seçme",
  "drag-drop": "Sürükle ve Bırak",
  click: "Tıklama",
  "text-input": "Yazma",
  "embedded-question": "Yerleştirilmiş Soru",
  "word-entry": "Kelimeleri Girme"
};

const MEDIA_LABELS = {
  image: "Görsel",
  audio: "Ses",
  video: "Video",
  text: "Metin"
};

function formatMediaList(media = []) {
  return media.map((m) => MEDIA_LABELS[m] || m).join(" + ");
}

function formatEvaluationMode(evaluation) {
  switch (evaluation) {
    case "formative":
      return "Biçimlendirici";
    case "graded":
      return "Notlandırılabilir";
    default:
      return "Yok";
  }
}

function formatInteraction(interaction) {
  return INTERACTION_LABELS[interaction] || interaction || "-";
}

export default function H5PAdvisor({
  outcome,
  profile,
  recommendations,
  courseFlow,
  onOutcomeChange,
  onProfileChange,
  onRecommendationsChange,
  onCourseFlowChange,
  onCreateActivity
}) {
  const [mode, setMode] = useState("automatic");
  const [analysis, setAnalysis] = useState(null);

  const handleAnalyze = () => {
    const suggestion = analyzeOutcome(outcome);
    const evaluationValue = suggestion.evaluation || (suggestion.assessment ? "graded" : "none");
    onProfileChange({
      taxonomy: suggestion.bloom,
      media: suggestion.suggestedMedia[0] || "image",
      evaluation: evaluationValue,
      studentAction: suggestion.studentAction || ""
    });
    setAnalysis({
      ...suggestion,
      taxonomy: suggestion.bloom,
      evaluation: evaluationValue,
      studentAction: suggestion.studentAction || ""
    });
    onCourseFlowChange(null);

    const recs = recommendTools({
      taxonomy: suggestion.bloom,
      media: suggestion.suggestedMedia,
      interaction: suggestion.interaction,
      evaluation: evaluationValue
    });
    onRecommendationsChange(recs);
  };

  const handleRecommend = () => {
    const recs = recommendTools({
      taxonomy: profile.taxonomy,
      media: [profile.media],
      interaction: analysis?.interaction,
      evaluation: profile.evaluation
    });
    onRecommendationsChange(recs);
    setAnalysis((prev) => ({
      ...prev,
      taxonomy: profile.taxonomy,
      bloom: profile.taxonomy,
      suggestedMedia: analysis?.suggestedMedia || [profile.media],
      evaluation: profile.evaluation,
      assessment: profile.evaluation !== "none",
      interaction: analysis?.interaction || "manual",
      studentAction: profile.studentAction || prev?.studentAction || ""
    }));
  };

  const handleDesignCourse = () => {
    if (!analysis) {
      return;
    }

    const flow = generateCourseFlow(analysis, outcome);
    onCourseFlowChange(flow);
  };

  const createActivityForTool = (tool) => {
    const pedagogicalContext = analysis
      ? {
          bloomLevel: analysis.bloom,
          studentAction: analysis.interaction,
          mediaType: Array.isArray(analysis.suggestedMedia)
            ? analysis.suggestedMedia.join(" + ")
            : analysis.suggestedMedia,
          evaluation: analysis.evaluation || (analysis.assessment ? "graded" : "none")
        }
      : {};

    const template = generateTemplate(tool.id, {
      title: tool.title_tr,
      metadata: { toolId: tool.id },
      pedagogicalContext
    });

    onCreateActivity?.(tool.id, template, tool.title_tr);
  };

  const createActivityForStep = (step) => {
    const template = generateTemplate({
      activityType: step.activityType,
      step
    });

    onCreateActivity?.(step.activityType, template, step.title);
  }; 

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "20px",
        marginTop: "20px",
        borderRadius: 12,
        background: "#fafafa"
      }}
    >
      <h2>🎓 H5P Danışmanı</h2>

      <div style={{ display: "grid", gap: 14, maxWidth: 580 }}>
        <div style={{ padding: 18, borderRadius: 14, background: "#ffffff", border: "1px solid #d1d5db" }}>
          <h3 style={{ margin: 0, marginBottom: 10 }}>Öğrenme Çıktısı</h3>
          <textarea
            value={outcome}
            onChange={(e) => setOutcome(e.target.value)}
            rows={4}
            style={{ width: "100%", padding: 14, borderRadius: 10, border: "1px solid #cbd5e1" }}
            placeholder="Öğrenci 11-20 arasındaki sayıların Çerkesçe karşılıklarını tanır."
          />
          {outcome && (
            <div style={{ marginTop: 14, padding: 14, borderRadius: 10, background: "#f8fafc", border: "1px solid #c7d2fe" }}>
              <strong style={{ display: "block", marginBottom: 6 }}>Tanımlı Çıktı</strong>
              <p style={{ margin: 0, whiteSpace: "pre-wrap", lineHeight: 1.5 }}>{outcome}</p>
            </div>
          )}
        </div>

        <div style={{ display: "flex", gap: 8 }} className="advisor-mode">
          <button
            onClick={() => setMode("automatic")}
            style={{
              flex: 1,
              padding: "12px 16px",
              borderRadius: 10,
              border: mode === "automatic" ? "2px solid #2563eb" : "1px solid #d1d5db",
              background: mode === "automatic" ? "#eff6ff" : "white",
              cursor: "pointer"
            }}
          >
            Otomatik Öner
          </button>
          <button
            onClick={() => setMode("manual")}
            style={{
              flex: 1,
              padding: "12px 16px",
              borderRadius: 10,
              border: mode === "manual" ? "2px solid #2563eb" : "1px solid #d1d5db",
              background: mode === "manual" ? "#eff6ff" : "white",
              cursor: "pointer"
            }}
          >
            Manuel Tasarım
          </button>
        </div>

        {mode === "automatic" && (
          <>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button
                onClick={handleAnalyze}
                style={{
                  flex: "1 1 200px",
                  padding: "10px 14px",
                  background: "#059669",
                  color: "white",
                  border: "none",
                  borderRadius: 8,
                  cursor: "pointer"
                }}
              >
                🔍 Analiz Et
              </button>
              <button
                onClick={handleDesignCourse}
                style={{
                  flex: "1 1 200px",
                  padding: "10px 14px",
                  background: "#8b5cf6",
                  color: "white",
                  border: "none",
                  borderRadius: 8,
                  cursor: "pointer"
                }}
              >
                📚 Mini Kurs Tasarla
              </button>
            </div>

          </>
        )}

        {mode === "manual" && (
          <>
            <div className="pedagogical-profile" style={{ maxWidth: 520 }}>
              <div>
                <label>
                  Taksonomi:
                  <select
                    value={profile.taxonomy}
                    onChange={(e) => setProfile((prev) => ({ ...prev, taxonomy: e.target.value }))}
                    style={{ width: "100%", marginTop: 6, padding: 8 }}
                  >
                    <option value="">Seçiniz</option>
                    <option>Hatirlama</option>
                    <option>Anlama</option>
                    <option>Uygulama</option>
                    <option>Analiz</option>
                    <option>Degerlendirme</option>
                    <option>Olusturma</option>
                  </select>
                </label>
              </div>

              <div>
                <label>
                  Medya:
                  <select
                    value={profile.media}
                    onChange={(e) => onProfileChange({ ...profile, media: e.target.value })}
                    style={{ width: "100%", marginTop: 6, padding: 8 }}
                  >
                    <option value="">Seçiniz</option>
                    <option value="text">Metin</option>
                    <option value="image">Görsel</option>
                    <option value="video">Video</option>
                    <option value="interactive">Etkileşimli</option>
                  </select>
                </label>
              </div>

              <div>
                <label>
                  Değerlendirme:
                  <select
                    value={profile.evaluation}
                    onChange={(e) => onProfileChange({ ...profile, evaluation: e.target.value })}
                    style={{ width: "100%", marginTop: 6, padding: 8 }}
                  >
                    <option value="none">Yok</option>
                    <option value="formative">Biçimlendirici</option>
                    <option value="graded">Notlandırılabilir</option>
                  </select>
                </label>
              </div>

              <div>
                <label>
                  Öğrenci Eylemi:
                  <select
                    value={profile.studentAction || ""}
                    onChange={(e) => onProfileChange({ ...profile, studentAction: e.target.value })}
                    style={{ width: "100%", marginTop: 6, padding: 8 }}
                  >
                    <option value="">Seçiniz</option>
                    <option value="recognize">Tanır</option>
                    <option value="explain">Açıklar</option>
                    <option value="compare">Karşılaştırır</option>
                    <option value="analyze">Analiz eder</option>
                  </select>
                </label>
              </div>
            </div>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button
                onClick={handleRecommend}
                style={{
                  flex: "1 1 200px",
                  padding: "10px 14px",
                  background: "#2563eb",
                  color: "white",
                  border: "none",
                  borderRadius: 8,
                  cursor: "pointer"
                }}
              >
                🎯 Öner
              </button>
            </div>
          </>
        )}
      </div>

      <div style={{ display: "grid", gap: 14, marginTop: 14, maxWidth: 580 }}>
        <div style={{ padding: 14, background: "#ffffff", borderRadius: 12, border: "1px solid #d1d5db" }}>
          <strong>📘 Pedagojik Profil</strong>
          {analysis ? (
            <div style={{ display: "grid", gap: 14, marginTop: 14 }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 14 }}>
                <div style={{ padding: 18, background: "#f8fafc", borderRadius: 14, border: "1px solid #c7d2fe" }}>
                  <div style={{ fontSize: 13, color: "#6b7280", marginBottom: 8 }}>Taksonomi</div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: "#111827" }}>{analysis.taxonomy || analysis.bloom}</div>
                </div>
                <div style={{ padding: 18, background: "#f8fafc", borderRadius: 14, border: "1px solid #c7d2fe" }}>
                  <div style={{ fontSize: 13, color: "#6b7280", marginBottom: 8 }}>Medya</div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: "#111827" }}>{formatMediaList(analysis.suggestedMedia)}</div>
                </div>
                <div style={{ padding: 18, background: "#f8fafc", borderRadius: 14, border: "1px solid #c7d2fe" }}>
                  <div style={{ fontSize: 13, color: "#6b7280", marginBottom: 8 }}>Değerlendirme</div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: "#111827" }}>{formatEvaluationMode(analysis.evaluation || (analysis.assessment ? "graded" : "none"))}</div>
                </div>
              </div>
            </div>
            <div style={{ marginTop: 14, padding: 18, background: "#f8fafc", borderRadius: 14, border: "1px solid #c7d2fe" }}>
              <div style={{ fontSize: 13, color: "#6b7280", marginBottom: 8 }}>Öğrenci Eylemi</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: "#111827" }}>{formatInteraction(analysis.studentAction)}</div>
            </div>
          ) : (
            <div style={{ marginTop: 14, padding: 14, background: "#f8fafc", borderRadius: 10, border: "1px solid #c7d2fe" }}>
              <p style={{ margin: 0 }}>Öğrenme çıktısını analiz ettikten sonra pedagojik profili buradan görebilirsiniz.</p>
            </div>
          )}
        </div>
      </div>

      {courseFlow?.steps?.length > 0 && (
        <div style={{ marginTop: 20, padding: 14, background: "#f8fafc", borderRadius: 10, border: "1px solid #c7d2fe" }}>
          <strong>📚 Önerilen Mini Kurs Tasarımı</strong>
          <ol style={{ marginTop: 10, paddingLeft: 18, color: "#1f2937" }}>
            {courseFlow.steps.map((step, index) => (
              <li key={step.id || index} style={{ marginBottom: 10 }}>
                <div className="course-flow-step">
                  <h4>{step.title}</h4>
                  <p>{step.objective}</p>
                  <div style={{ fontSize: 13, color: "#374151", marginTop: 6 }}>
                    Taksonomi: {step.bloomLevel} • Eylem: {step.studentAction}
                  </div>
                  {step.createable && (
                    <button
                      onClick={() => createActivityForStep(step)}
                      style={{ marginTop: 10 }}
                    >
                      Oluştur
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}

      <div>
        {results.length === 0 ? (
          <p>Henüz öneri yok. Analiz sonrası Öner’e basın veya manuel filtreleyin.</p>
        ) : (
          <div>
            <h3>Önerilen Etkinlikler</h3>
            {results.map((tool, index) => (
              <div
                key={tool.title_en}
                style={{
                  padding: 14,
                  border: "1px solid #ddd",
                  borderRadius: 10,
                  marginBottom: 12,
                  background: "white"
                }}
              >
                <strong>{index + 1}. {tool.title_tr}</strong>
                <div style={{ fontSize: 13, color: "#555", marginTop: 6 }}>
                  Taksonomi: {tool.taxonomy?.join(", ") || tool.bloom.join(", ")} • Medya: {tool.media.join(", ")} • Değerlendirme: {formatEvaluationMode(tool.evaluation || (tool.assessment ? "graded" : "none"))}
                </div>
                <div style={{ fontSize: 12, color: "#777", marginTop: 6 }}>
                  Puan: {tool.score} • Zorluk: {tool.difficulty}
                </div>
                <div style={{ fontSize: 12, color: "#444", marginTop: 8 }}>
                  Gerekçe: {tool.reasons?.slice(0, 3).join(" • ")}
                </div>
                <div style={{ fontSize: 12, color: "#444", marginTop: 6 }}>
                  Neden önerildi: {buildJustification(tool, analysis).join(" • ")}
                </div>
                <button
                  onClick={() => createActivityForTool(tool)}
                  style={{
                    marginTop: 10,
                    padding: "10px 18px",
                    background: "linear-gradient(135deg, #f97316, #ec4899)",
                    color: "white",
                    border: "none",
                    borderRadius: 14,
                    boxShadow: "0 12px 24px rgba(249, 115, 22, 0.18)",
                    cursor: "pointer",
                    fontWeight: 700,
                    transition: "transform 150ms ease, box-shadow 150ms ease"
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-1px)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
                >
                  🧩 Etkinlik Oluştur
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}