export default function PedagogicalComment({ comment }) {
  return (
    <div className="rounded-2xl p-6" style={{ background: "#FFF3EE", borderLeft: "4px solid #FF4030" }}>
      <h3 className="font-bold mb-3 text-[#111827]">💬 Pedagojik Yorum</h3>
      <p className="text-[#374151] leading-7">{comment}</p>
    </div>
  );
}
