function ScoreBar({ label, score }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between mb-1 text-sm text-[#374151]">
        <span>{label}</span>
        <span className="font-bold">{score}%</span>
      </div>
      <div className="h-2 bg-gray-200 rounded overflow-hidden">
        <div
          className="h-2 rounded"
          style={{ width: `${score}%`, background: "linear-gradient(90deg, #FF4030, #FFC604)" }}
        />
      </div>
    </div>
  );
}

export default function AlternativeAnalysis({ profile }) {
  return (
    <div className="bg-white rounded-2xl border p-6" style={{ borderColor: "#E5E7EB" }}>
      <h3 className="font-bold text-lg mb-6">📊 Alternatif Analizler</h3>
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <div className="text-sm font-semibold text-[#374151] mb-4">Taksonomi Olasılıkları</div>
          {profile.alternatives.taxonomy.map((item) => (
            <ScoreBar key={item.name} label={item.name} score={item.score} />
          ))}
        </div>
        <div>
          <div className="text-sm font-semibold text-[#374151] mb-4">Medya Olasılıkları</div>
          {profile.alternatives.media.map((item) => (
            <ScoreBar key={item.name} label={item.name} score={item.score} />
          ))}
        </div>
      </div>
    </div>
  );
}
