import { useState } from "react";
import AutomaticAdvisor from "./AutomaticAdvisor";
import ManualAdvisor from "./ManualAdvisor";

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

  return (
    <div style={{ border: "1px solid #ccc", padding: 20, borderRadius: 16, background: "#fafafa" }}>
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        <button
          onClick={() => setMode("automatic")}
          style={{
            flex: 1,
            padding: "12px 16px",
            borderRadius: 12,
            border: mode === "automatic" ? "2px solid #2563eb" : "1px solid #d1d5db",
            background: mode === "automatic" ? "#eef2ff" : "white",
            color: "#111827",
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
            borderRadius: 12,
            border: mode === "manual" ? "2px solid #2563eb" : "1px solid #d1d5db",
            background: mode === "manual" ? "#eef2ff" : "white",
            color: "#111827",
            cursor: "pointer"
          }}
        >
          Manuel Tasarım
        </button>
      </div>

      {mode === "automatic" ? (
        <AutomaticAdvisor
          outcome={outcome}
          profile={profile}
          recommendations={recommendations}
          onOutcomeChange={onOutcomeChange}
          onProfileChange={onProfileChange}
          onRecommendationsChange={onRecommendationsChange}
          onCourseFlowChange={onCourseFlowChange}
          onCreateActivity={onCreateActivity}
        />
      ) : (
        <ManualAdvisor
          profile={profile}
          recommendations={recommendations}
          onProfileChange={onProfileChange}
          onRecommendationsChange={onRecommendationsChange}
          onCreateActivity={onCreateActivity}
        />
      )}
    </div>
  );
}
