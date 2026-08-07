export default function RiskAnalysis({ warnings }) {
  return (
    <div className="rounded-2xl p-6" style={{ background: "#FFF8E1", borderLeft: "4px solid #FFC604" }}>
      <h3 className="font-bold mb-3 text-[#111827]">⚠ Pedagojik Riskler</h3>
      <ul className="list-disc pl-5 space-y-3 text-[#374151]">
        {warnings.map((warning) => (
          <li key={warning}>{warning}</li>
        ))}
      </ul>
    </div>
  );
}
