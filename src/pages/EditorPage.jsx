import { useEffect, useState } from "react";

export default function EditorPage({ profile, courseFlow, onOpenPreview }) {
  const [selectedStepId, setSelectedStepId] = useState(courseFlow?.[0]?.id || null);
  const selectedStep = courseFlow.find((step) => step.id === selectedStepId) || courseFlow[0] || null;

  useEffect(() => {
    if (courseFlow?.length) {
      setSelectedStepId(courseFlow[0].id);
    }
  }, [courseFlow]);

  const currentIndex = courseFlow.findIndex((step) => step.id === selectedStepId);
  const nextStep = courseFlow[currentIndex + 1] || null;

  const handleNextStep = () => {
    if (nextStep) {
      setSelectedStepId(nextStep.id);
      return;
    }
    onOpenPreview?.();
  };

  return (
    <div style={{ display: "grid", gap: 24, padding: 24, minHeight: "100%" }}>
      <header>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
          <div>
            <div style={{ fontSize: 13, color: "#4b5563", textTransform: "uppercase", letterSpacing: "0.16em" }}>✏ İçerik Düzenleyici</div>
            <h1 style={{ margin: "10px 0 0", fontSize: 32, color: "#111827" }}>Mini Kurs Düzenleyicisi</h1>
          </div>
          <div style={{ display: "grid", gap: 6, minWidth: 220, padding: 18, borderRadius: 20, background: "#ffffff", border: "1px solid #e5e7eb" }}>
            <div style={{ fontSize: 13, color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.14em" }}>Pedagojik Bağlam</div>
            <div style={{ display: "grid", gap: 8 }}>
              <div style={{ fontSize: 13, color: "#6b7280" }}>Taksonomi</div>
              <div style={{ fontWeight: 700, color: "#111827" }}>{profile.taxonomy || "-"}</div>
              <div style={{ fontSize: 13, color: "#6b7280" }}>Medya</div>
              <div style={{ fontWeight: 700, color: "#111827" }}>{profile.media || "-"}</div>
              <div style={{ fontSize: 13, color: "#6b7280" }}>Değerlendirme</div>
              <div style={{ fontWeight: 700, color: "#111827" }}>{profile.evaluation || "-"}</div>
            </div>
          </div>
        </div>
      </header>

      <section style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 24 }}>
        <div style={{ display: "grid", gap: 20 }}>
          <div style={{ padding: 22, borderRadius: 24, background: "#ffffff", border: "1px solid #e5e7eb" }}>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
              {courseFlow.map((step) => (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setSelectedStepId(step.id)}
                  style={{
                    padding: "12px 16px",
                    borderRadius: 14,
                    border: selectedStepId === step.id ? "2px solid #2563eb" : "1px solid #d1d5db",
                    background: selectedStepId === step.id ? "#eff6ff" : "white",
                    fontWeight: selectedStepId === step.id ? 700 : 500,
                    color: "#111827",
                    cursor: "pointer"
                  }}
                >
                  {step.toolLabel}
                </button>
              ))}
            </div>
          </div>

          {selectedStep ? (
            <div style={{ display: "grid", gap: 18 }}>
              <div style={{ padding: 24, borderRadius: 24, background: "#ffffff", border: "1px solid #e5e7eb" }}>
                <div style={{ fontSize: 14, color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.14em" }}>✏ {selectedStep.toolLabel}</div>
                <div style={{ marginTop: 12, fontSize: 24, fontWeight: 700, color: "#111827" }}>{selectedStep.title}</div>
                <div style={{ marginTop: 18, display: "grid", gap: 16 }}>
                  <div style={{ display: "grid", gap: 8 }}>
                    <div style={{ color: "#6b7280", fontSize: 13 }}>Başlık</div>
                    <div style={{ padding: 14, borderRadius: 16, background: "#f8fafc", border: "1px solid #e5e7eb" }}>Temel Sayılar</div>
                  </div>
                  <div style={{ padding: 16, borderRadius: 18, background: "#f8fafc", border: "1px solid #e5e7eb" }}>
                    <div style={{ fontWeight: 700, color: "#111827" }}>Kart 1</div>
                    <div style={{ marginTop: 12, display: "grid", gap: 10 }}>
                      <div>
                        <div style={{ fontSize: 13, color: "#6b7280" }}>Ön Yüz</div>
                        <div style={{ marginTop: 6, padding: 12, borderRadius: 14, background: "white", border: "1px solid #d1d5db" }}>On Bir</div>
                      </div>
                      <div>
                        <div style={{ fontSize: 13, color: "#6b7280" }}>Arka Yüz</div>
                        <div style={{ marginTop: 6, padding: 12, borderRadius: 14, background: "white", border: "1px solid #d1d5db" }}>Пщыкӏу</div>
                      </div>
                    </div>
                  </div>
                  <div style={{ padding: 16, borderRadius: 18, background: "#f8fafc", border: "1px solid #e5e7eb" }}>
                    <div style={{ fontWeight: 700, color: "#111827" }}>Kart 2</div>
                    <div style={{ marginTop: 12, display: "grid", gap: 10 }}>
                      <div>
                        <div style={{ fontSize: 13, color: "#6b7280" }}>Ön Yüz</div>
                        <div style={{ marginTop: 6, padding: 12, borderRadius: 14, background: "white", border: "1px solid #d1d5db" }}>On İki</div>
                      </div>
                      <div>
                        <div style={{ fontSize: 13, color: "#6b7280" }}>Arka Yüz</div>
                        <div style={{ marginTop: 6, padding: 12, borderRadius: 14, background: "white", border: "1px solid #d1d5db" }}>Тӏокӏу</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <button
                  type="button"
                  style={{ flex: 1, padding: "16px 18px", borderRadius: 16, border: "none", background: "#2563eb", color: "white", cursor: "pointer", fontWeight: 700 }}
                >
                  Kaydet
                </button>
                <button
                  type="button"
                  onClick={onOpenPreview}
                  style={{ flex: 1, padding: "16px 18px", borderRadius: 16, border: "1px solid #2563eb", background: "white", color: "#2563eb", cursor: "pointer", fontWeight: 700 }}
                >
                  Önizle
                </button>
                <button
                  type="button"
                  onClick={handleNextStep}
                  style={{ flex: 1, padding: "16px 18px", borderRadius: 16, border: "none", background: "#10b981", color: "white", cursor: "pointer", fontWeight: 700 }}
                >
                  {nextStep ? "Sonraki Adım" : "Mini Kursu Bitir"}
                </button>
              </div>
            </div>
          ) : (
            <div style={{ padding: 24, borderRadius: 20, background: "#ffffff", border: "1px solid #e5e7eb" }}>
              <p style={{ margin: 0, color: "#475569" }}>Sağ panelde bir adım seçerek düzenlemeye başlayın.</p>
            </div>
          )}
        </div>

        <aside style={{ display: "grid", gap: 18 }}>
          <div style={{ padding: 24, borderRadius: 24, background: "#ffffff", border: "1px solid #e5e7eb" }}>
            <div style={{ fontSize: 14, color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.14em" }}>📚 İçerikler</div>
            <div style={{ display: "grid", gap: 12 }}>
              {courseFlow.map((step) => (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setSelectedStepId(step.id)}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    padding: "14px 16px",
                    borderRadius: 16,
                    border: selectedStepId === step.id ? "2px solid #2563eb" : "1px solid #d1d5db",
                    background: selectedStepId === step.id ? "#eff6ff" : "white",
                    color: "#111827",
                    cursor: "pointer"
                  }}
                >
                  <div style={{ fontSize: 14, fontWeight: 700 }}>{step.step}. {step.toolLabel}</div>
                  <div style={{ marginTop: 4, color: "#6b7280", fontSize: 13 }}>{step.title}</div>
                </button>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}
