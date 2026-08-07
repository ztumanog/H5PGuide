import { useMemo, useState } from "react";

export default function JsonPage({ profile, outcome, recommendations, courseFlow }) {
  const [activeTab, setActiveTab] = useState("activity");

  const activityJson = useMemo(() => {
    const firstStep = courseFlow?.[0] || {};
    return {
      activityType: firstStep.activityType || "",
      title: firstStep.title || "",
      objective: firstStep.objective || "",
      pedagogicalContext: {
        outcome,
        taxonomy: profile.taxonomy,
        media: profile.media,
        evaluation: profile.evaluation,
        studentAction: profile.learnerAction
      }
    };
  }, [courseFlow, profile, outcome]);

  const miniCourseJson = useMemo(() => ({
    outcome,
    profile,
    recommendations,
    courseFlow
  }), [outcome, profile, recommendations, courseFlow]);

  const currentJson = activeTab === "activity" ? activityJson : miniCourseJson;
  const jsonString = JSON.stringify(currentJson, null, 2);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(jsonString);
      alert("JSON panoya kopyalandı.");
    } catch (error) {
      alert("Kopyalama başarısız oldu.");
    }
  };

  const handleDownload = () => {
    const blob = new Blob([jsonString], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = activeTab === "activity" ? "activity.json" : "mini-course.json";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ display: "grid", gap: 24, padding: 24, minHeight: "100%" }}>
      <header>
        <div style={{ display: "grid", gap: 10 }}>
          <div style={{ fontSize: 13, color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.14em" }}>📦 JSON</div>
          <h1 style={{ margin: 0, fontSize: 32, color: "#111827" }}>JSON İçe/Dışa Aktarım</h1>
          <div style={{ color: "#475569", fontSize: 16, lineHeight: 1.7 }}>Mini kurs yapısını hem tek etkinlik hem de tüm kurs JSON formatında görüntüle, kopyala veya indir.</div>
        </div>
      </header>

      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <button
          type="button"
          onClick={() => setActiveTab("activity")}
          style={{
            padding: "12px 18px",
            borderRadius: 14,
            border: activeTab === "activity" ? "2px solid #2563eb" : "1px solid #d1d5db",
            background: activeTab === "activity" ? "#eff6ff" : "white",
            cursor: "pointer",
            fontWeight: 700
          }}
        >
          Etkinlik JSON
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("miniCourse")}
          style={{
            padding: "12px 18px",
            borderRadius: 14,
            border: activeTab === "miniCourse" ? "2px solid #2563eb" : "1px solid #d1d5db",
            background: activeTab === "miniCourse" ? "#eff6ff" : "white",
            cursor: "pointer",
            fontWeight: 700
          }}
        >
          Mini Kurs JSON
        </button>
      </div>

      <div style={{ display: "grid", gap: 16 }}>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button
            type="button"
            onClick={handleCopy}
            style={{ padding: "12px 18px", borderRadius: 14, border: "none", background: "#2563eb", color: "white", cursor: "pointer", fontWeight: 700 }}
          >
            JSON Kopyala
          </button>
          <button
            type="button"
            onClick={handleDownload}
            style={{ padding: "12px 18px", borderRadius: 14, border: "1px solid #2563eb", background: "white", color: "#2563eb", cursor: "pointer", fontWeight: 700 }}
          >
            JSON İndir
          </button>
        </div>
        <pre style={{ whiteSpace: "pre-wrap", wordBreak: "break-word", background: "#f8fafc", padding: 18, borderRadius: 18, border: "1px solid #e5e7eb", minHeight: 320, overflowY: "auto" }}>
          {jsonString}
        </pre>
      </div>
    </div>
  );
}
