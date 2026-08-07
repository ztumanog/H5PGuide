export default function ActivityMatch({ matches }) {
  return (
    <div className="bg-white rounded-2xl border p-6" style={{ borderColor: "#E5E7EB" }}>
      <h3 className="font-bold text-lg mb-5" style={{ color: "#111827" }}>💡 Öne Çıkan Etkinlikler</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {matches.map((match) => (
          <div key={match.title} className="rounded-2xl border p-5 bg-gray-50" style={{ borderColor: "#E5E7EB" }}>
            <div className="text-sm text-[#6B7280] mb-3">{match.title}</div>
            <div className="text-3xl font-bold text-[#111827]">%{match.score}</div>
            <div className="mt-4 h-2 rounded-full" style={{ background: "linear-gradient(90deg, #FF4030, #FFC604)", width: `${match.score}%` }} />
          </div>
        ))}
      </div>
    </div>
  );
}
