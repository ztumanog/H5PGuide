export default function OutcomePage({ outcome, onOutcomeChange, onAnalyze }) {
  return (
    <div style={{ display: "grid", gap: 16, maxWidth: 680 }}>
      <div>
        <h2>🎯 Öğrenme Çıktısı</h2>
        <textarea
          value={outcome}
          onChange={(e) => onOutcomeChange(e.target.value)}
          rows={5}
          style={{ width: "100%", padding: 14, borderRadius: 12, border: "1px solid #cbd5e1", minHeight: 160 }}
          placeholder="Öğrenci 11-20 arasındaki sayıların Çerkesçe karşılıklarını tanır."
        />
      </div>

      <button
        type="button"
        onClick={onAnalyze}
        style={{ alignSelf: "start", padding: "12px 18px", borderRadius: 12, border: "none", background: "#2563eb", color: "white", cursor: "pointer" }}
      >
        🔍 Analiz Et
      </button>
    </div>
  );
}
