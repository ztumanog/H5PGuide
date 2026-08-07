import { useMemo, useState } from "react";

export default function PreviewPage({ courseFlow }) {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const activeStep = courseFlow[activeStepIndex] || null;

  const progressLabel = useMemo(() => {
    if (!courseFlow.length) return "Mini kurs görünümü boş.";
    return `Mini Kurs • ${activeStepIndex + 1}. ${activeStep?.toolLabel || "-"}`;
  }, [courseFlow, activeStepIndex, activeStep]);

  if (!courseFlow?.length) {
    return (
      <div style={{ padding: 24, borderRadius: 20, background: "white", border: "1px solid #d1d5db" }}>
        <h2>👁 Önizleme</h2>
        <p style={{ marginTop: 14, color: "#475569" }}>Mini kursu oluşturduktan sonra buradan tüm akışı önizleyebilirsin.</p>
      </div>
    );
  }

  return (
    <div style={{ display: "grid", gap: 24, padding: 24, minHeight: "100%" }}>
      <header>
        <div style={{ display: "grid", gap: 12 }}>
          <div style={{ fontSize: 13, color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.14em" }}>👁 Önizleme</div>
          <h1 style={{ margin: 0, fontSize: 32, color: "#111827" }}>Mini Kurs Önizlemesi</h1>
          <div style={{ padding: 16, borderRadius: 18, background: "#f8fafc", border: "1px solid #e5e7eb" }}>{progressLabel}</div>
        </div>
      </header>

      <section style={{ display: "grid", gap: 18 }}>
        <div style={{ display: "grid", gap: 14 }}>
          {courseFlow.map((step, index) => (
            <div key={step.id} style={{ padding: 20, borderRadius: 24, background: index === activeStepIndex ? "#eff6ff" : "#ffffff", border: index === activeStepIndex ? "2px solid #2563eb" : "1px solid #e5e7eb" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                <div>
                  <div style={{ fontSize: 12, color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.14em" }}>Adım {index + 1}</div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: "#111827" }}>{step.title}</div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveStepIndex(index)}
                  style={{ padding: "12px 16px", borderRadius: 14, border: "1px solid #2563eb", background: "white", color: "#2563eb", cursor: "pointer", fontWeight: 700 }}
                >
                  {index === activeStepIndex ? "Şu Anda" : index < activeStepIndex ? "Tamamlandı" : "▶"}
                </button>
              </div>
              <div style={{ marginTop: 12, color: "#475569" }}>{step.objective}</div>
            </div>
          ))}
        </div>

        {activeStep && (
          <div style={{ padding: 24, borderRadius: 24, background: "#ffffff", border: "1px solid #e5e7eb" }}>
            <div style={{ fontSize: 13, color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.14em" }}>Mini Kurs Yolculuğu</div>
            <div style={{ marginTop: 12, fontSize: 24, fontWeight: 700, color: "#111827" }}>{activeStep.toolLabel}</div>
            <div style={{ marginTop: 16, color: "#475569", lineHeight: 1.7 }}>{activeStep.title} aşaması için düzenlenen içerik burada gösterilir.</div>
            <div style={{ marginTop: 20, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button
                type="button"
                onClick={() => setActiveStepIndex((prev) => Math.max(prev - 1, 0))}
                style={{ flex: 1, padding: "14px 16px", borderRadius: 16, border: "1px solid #d1d5db", background: "white", color: "#111827", cursor: "pointer", fontWeight: 700 }}
              >
                Geri
              </button>
              <button
                type="button"
                onClick={() => setActiveStepIndex((prev) => Math.min(prev + 1, courseFlow.length - 1))}
                style={{ flex: 1, padding: "14px 16px", borderRadius: 16, border: "none", background: "#2563eb", color: "white", cursor: "pointer", fontWeight: 700 }}
              >
                {activeStepIndex === courseFlow.length - 1 ? "Kursu Bitir" : "Devam Et"}
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
