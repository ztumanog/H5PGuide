export default function AnalysisReasoning({ profile }) {
  return (
    <div className="bg-white rounded-2xl border p-6">
      <h3 className="font-bold text-lg mb-4">📖 Analiz Gerekçesi</h3>
      <div className="space-y-4 text-gray-700">
        <div>Öğrenme Çıktısı</div>
        <div className="text-center text-xl font-bold">↓</div>
        <div className="font-semibold">Eylem: {profile.learnerAction}</div>
        <div className="text-center text-xl font-bold">↓</div>
        <div className="font-semibold">Taksonomi: {profile.taxonomy}</div>
        <div className="text-center text-xl font-bold">↓</div>
        <div className="font-semibold">Medya: {profile.media}</div>
      </div>
      <div className="mt-6">
        <div className="text-sm text-gray-500 mb-3">Çıkarılan Gerekçeler</div>
        <ul className="list-disc ml-5 space-y-2 text-gray-700">
          {profile.reasoning.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
