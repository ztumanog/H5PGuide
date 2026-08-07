export default function ProfileCard({ title, value }) {
  return (
    <div className="bg-white rounded-2xl border shadow-sm p-5 text-center" style={{ borderColor: "#e5e7eb" }}>
      <div className="text-sm text-gray-500 mb-2" style={{ color: "#6b7280", marginBottom: 12 }}>
        {title}
      </div>
      <div className="text-xl font-bold" style={{ fontSize: 20, fontWeight: 700 }}>
        {value}
      </div>
    </div>
  );
}
