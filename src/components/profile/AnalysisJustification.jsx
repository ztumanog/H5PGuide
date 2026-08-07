export default function AnalysisJustification({ analysis, onShowRecommendations }) {
  if (!analysis) {
    return null;
  }

  return (
    <div style={{ display: "grid", gap: 24, padding: 28, borderRadius: 24, background: "white", border: "1px solid #e5e7eb" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
        <div>
          <div style={{ fontSize: 13, color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.16em" }}>📖 Analiz Gerekçesi</div>
          <h2 style={{ margin: "10px 0 0", fontSize: 28, color: "#111827" }}>Neden bu pedagojik profile ulaşıldı?</h2>
        </div>
        <button
          type="button"
          onClick={onShowRecommendations}
          style={{ padding: "14px 20px", borderRadius: 14, border: "none", background: "#2563eb", color: "white", cursor: "pointer", fontWeight: 700 }}
        >
          Önerileri Gör
        </button>
      </div>

      <div style={{ display: "grid", gap: 18 }}>
        <section style={{ display: "grid", gap: 12 }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: "#111827" }}>1. Öğrenme Çıktısı Analizi</div>
          <div style={{ padding: 20, borderRadius: 20, background: "#f8fafc", border: "1px solid #e5e7eb" }}>
            <div style={{ fontSize: 14, color: "#6b7280" }}>Girilen Öğrenme Çıktısı</div>
            <div style={{ marginTop: 10, whiteSpace: "pre-wrap", lineHeight: 1.7, color: "#111827" }}>
              {analysis.outcomeText}
            </div>
          </div>
          <div style={{ padding: 20, borderRadius: 20, background: "#ffffff", border: "1px solid #e5e7eb" }}>
            <div style={{ fontSize: 14, color: "#6b7280", marginBottom: 12 }}>Tespit Edilen Öğeler</div>
            <div style={{ display: "grid", gap: 10 }}>
              <div>
                <strong>Özne:</strong> {analysis.parse.subject}
              </div>
              <div>
                <strong>Bilgi Nesnesi:</strong> {analysis.parse.object}
              </div>
              <div>
                <strong>Alan:</strong> {analysis.parse.domain}
              </div>
              <div>
                <strong>Eylem:</strong> {analysis.parse.action}
              </div>
            </div>
          </div>
        </section>

        <section style={{ display: "grid", gap: 12 }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: "#111827" }}>2. Eylem Analizi</div>
          <div style={{ padding: 20, borderRadius: 20, background: "#f8fafc", border: "1px solid #e5e7eb" }}>
            <div style={{ fontSize: 14, color: "#6b7280", marginBottom: 12 }}>🧩 Öğrenci Eylemi</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: "#111827" }}>{analysis.actionAnalysis.action}</div>
            <div style={{ marginTop: 12, color: "#475569", lineHeight: 1.7 }}>{analysis.actionAnalysis.explanation}</div>
          </div>
          <div style={{ padding: 20, borderRadius: 20, background: "#ffffff", border: "1px solid #e5e7eb" }}>
            <div style={{ fontSize: 14, color: "#6b7280", marginBottom: 12 }}>Alternatif eşleşmeler</div>
            <div style={{ display: "grid", gap: 10 }}>
              {analysis.actionAnalysis.alternatives.map((item) => (
                <div key={item.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span>{item.label}</span>
                  <span style={{ color: item.primary ? "#10b981" : "#6b7280", fontWeight: item.primary ? 700 : 500 }}>
                    {item.primary ? "Birincil eylem" : item.role}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section style={{ display: "grid", gap: 12 }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: "#111827" }}>3. Taksonomi Gerekçesi</div>
          <div style={{ padding: 20, borderRadius: 20, background: "#f8fafc", border: "1px solid #e5e7eb" }}>
            <div style={{ fontSize: 14, color: "#6b7280", marginBottom: 12 }}>🧠 Taksonomi Analizi</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: "#111827" }}>{analysis.taxonomyAnalysis.level}</div>
            <div style={{ marginTop: 12, color: "#475569", lineHeight: 1.7 }}>{analysis.taxonomyAnalysis.reason}</div>
          </div>
          <div style={{ padding: 20, borderRadius: 20, background: "#ffffff", border: "1px solid #e5e7eb" }}>
            {analysis.taxonomyAnalysis.ratings.map((rating) => (
              <div key={rating.label} style={{ display: "flex", justifyContent: "space-between", gap: 12, marginBottom: 10 }}>
                <span>{rating.label}</span>
                <span>{rating.icon} {rating.note}</span>
              </div>
            ))}
          </div>
        </section>

        <section style={{ display: "grid", gap: 12 }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: "#111827" }}>4. Medya Gerekçesi</div>
          <div style={{ padding: 20, borderRadius: 20, background: "#f8fafc", border: "1px solid #e5e7eb" }}>
            <div style={{ fontSize: 14, color: "#6b7280", marginBottom: 12 }}>🎨 Medya Analizi</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: "#111827" }}>{analysis.mediaAnalysis.recommended}</div>
            <div style={{ marginTop: 12, color: "#475569", lineHeight: 1.7 }}>{analysis.mediaAnalysis.reason}</div>
          </div>
          <div style={{ padding: 20, borderRadius: 20, background: "#ffffff", border: "1px solid #e5e7eb" }}>
            {analysis.mediaAnalysis.alternatives.map((item) => (
              <div key={item.label} style={{ display: "flex", justifyContent: "space-between", gap: 12, marginBottom: 10 }}>
                <span>{item.label}</span>
                <span>{item.rating}</span>
              </div>
            ))}
          </div>
        </section>

        <section style={{ display: "grid", gap: 12 }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: "#111827" }}>5. Değerlendirme Gerekçesi</div>
          <div style={{ padding: 20, borderRadius: 20, background: "#f8fafc", border: "1px solid #e5e7eb" }}>
            <div style={{ fontSize: 14, color: "#6b7280", marginBottom: 12 }}>📋 Değerlendirme Analizi</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: "#111827" }}>{analysis.evaluationAnalysis.recommended}</div>
            <div style={{ marginTop: 12, color: "#475569", lineHeight: 1.7 }}>{analysis.evaluationAnalysis.reason}</div>
          </div>
          <div style={{ padding: 20, borderRadius: 20, background: "#ffffff", border: "1px solid #e5e7eb" }}>
            {analysis.evaluationAnalysis.alternatives.map((item) => (
              <div key={item.label} style={{ display: "flex", justifyContent: "space-between", gap: 12, marginBottom: 10 }}>
                <span>{item.label}</span>
                <span>{item.score}</span>
              </div>
            ))}
          </div>
        </section>

        <section style={{ padding: 22, borderRadius: 24, background: "#eff6ff", border: "1px solid #dbeafe" }}>
          <div style={{ fontSize: 16, color: "#2563eb", textTransform: "uppercase", letterSpacing: "0.16em", marginBottom: 12 }}>🎯 Sonuç Özeti</div>
          <div style={{ display: "grid", gap: 12 }}>
            <div><strong>Eylem:</strong> {analysis.conclusion.action}</div>
            <div><strong>Taksonomi:</strong> {analysis.conclusion.taxonomy}</div>
            <div><strong>Medya:</strong> {analysis.conclusion.media}</div>
            <div><strong>Değerlendirme:</strong> {analysis.conclusion.evaluation}</div>
          </div>
        </section>

        <section style={{ display: "grid", gap: 18, padding: 22, borderRadius: 24, background: "#ffffff", border: "1px solid #e5e7eb" }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: "#111827" }}>💡 Önerilen Etkinlikler</div>
          <div style={{ display: "grid", gap: 10 }}>
            {analysis.recommendedActivities.map((label) => (
              <div key={label} style={{ padding: 14, borderRadius: 16, background: "#f8fafc", border: "1px solid #e5e7eb" }}>{label}</div>
            ))}
          </div>
          <button
            type="button"
            onClick={onShowRecommendations}
            style={{ padding: "14px 20px", borderRadius: 14, border: "none", background: "#2563eb", color: "white", cursor: "pointer", fontWeight: 700 }}
          >
            Önerileri Gör
          </button>
        </section>
      </div>
    </div>
  );
}
