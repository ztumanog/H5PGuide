export default function LearningFlowPreview({ flow }) {
  return (
    <div className="bg-white border rounded-2xl p-6" style={{ borderColor: "#E5E7EB" }}>
      <h3 className="font-bold text-lg mb-6">🗺 Öğrenme Akışı</h3>
      <div className="space-y-4">
        {flow.map((step, index) => (
          <div key={step.label} className="flex items-start gap-4 rounded-2xl border p-5 bg-gray-50" style={{ borderColor: "#E5E7EB" }}>
            <div className="flex items-center justify-center rounded-full h-10 w-10 text-white font-bold" style={{ background: "#FF4030" }}>{step.step}</div>
            <div>
              <div className="text-sm font-semibold text-[#111827]">{step.label}</div>
              {index < flow.length - 1 && (
                <div className="mt-2 h-6 border-l-2 border-red-500 ml-0" />
              )}
            </div>
          </div>
        ))}
      </div>
      <button className="mt-6 px-4 py-3 rounded-xl font-semibold" style={{ background: "#FF4030", color: "white" }}>
        Akışı Oluştur
      </button>
    </div>
  );
}
