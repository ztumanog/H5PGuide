import React from 'react';

/**
 * PedagogicalIdentityCard
 * Konum: src/components/studio/PedagogicalIdentityCard.jsx
 * Güvenli veri dönüşümü içeren pedagojik kimlik kartı
 */
export default function PedagogicalIdentityCard({
  currentTool = {},
  sourceInfo = {},
  pedagogicalMeta = {}
}) {
  // Gelen verinin dizi olmasını garanti eden yardımcı fonksiyon
  const toArray = (val) => {
    if (!val) return [];
    if (Array.isArray(val)) return val;
    return [val];
  };

  const bloomList = toArray(pedagogicalMeta.bloom || currentTool.bloom);
  const soloList = toArray(pedagogicalMeta.solo || currentTool.solo);
  const roleList = toArray(pedagogicalMeta.role || currentTool.role);
  const difficulty = pedagogicalMeta.difficulty || currentTool.difficulty || 'Orta';

  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-4 font-sans">
      <div className="border-b border-slate-100 pb-2 flex items-center justify-between">
        <h3 className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
          🎯 PEDAGOJİK KİMLİK KARTI
        </h3>
        <span className="text-[10px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded-md font-bold">
          {sourceInfo.type || 'H5P Modülü'}
        </span>
      </div>

      <div className="space-y-3">
        {/* ARAÇ BİLGİSİ */}
        <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/80">
          <span className="text-[10px] text-slate-400 font-bold uppercase block mb-0.5">
            Etkinlik Modülü
          </span>
          <div className="flex items-center gap-2">
            <span className="text-xl">{currentTool.icon || '⚙️'}</span>
            <div>
              <h4 className="text-xs font-bold text-slate-800">
                {currentTool.titleTR || currentTool.title || 'Belirtilmedi'}
              </h4>
              <span className="text-[10px] font-mono text-slate-400">
                {currentTool.library || 'H5P.Component 1.0'}
              </span>
            </div>
          </div>
        </div>

        {/* BLOOM TAKSONOMİSİ */}
        <div className="bg-purple-50/60 p-3 rounded-xl border border-purple-100 space-y-1">
          <span className="text-[10px] font-bold text-purple-700 uppercase tracking-wide block">
            Bloom Taksonomisi
          </span>
          <div className="flex flex-wrap gap-1">
            {bloomList.map((item, idx) => (
              <span
                key={idx}
                className="text-xs font-bold bg-white text-purple-800 px-2 py-0.5 rounded-md border border-purple-200"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* SOLO TAKSONOMİSİ */}
        <div className="bg-amber-50/60 p-3 rounded-xl border border-amber-100 space-y-1">
          <span className="text-[10px] font-bold text-amber-700 uppercase tracking-wide block">
            SOLO Derinliği
          </span>
          <div className="flex flex-wrap gap-1">
            {soloList.map((item, idx) => (
              <span
                key={idx}
                className="text-xs font-bold bg-white text-amber-800 px-2 py-0.5 rounded-md border border-amber-200"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* PEDAGOJİK ROL */}
        <div className="bg-emerald-50/60 p-3 rounded-xl border border-emerald-100 space-y-1">
          <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wide block">
            Pedagojik Rol
          </span>
          <div className="flex flex-wrap gap-1">
            {roleList.map((item, idx) => (
              <span
                key={idx}
                className="text-xs font-bold bg-white text-emerald-800 px-2 py-0.5 rounded-md border border-emerald-200"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* ZORLUK SEVİYESİ */}
        <div className="bg-blue-50/60 p-3 rounded-xl border border-blue-100 flex items-center justify-between">
          <span className="text-[10px] font-bold text-blue-700 uppercase tracking-wide">
            Zorluk Seviyesi
          </span>
          <span className="text-xs font-bold text-blue-900 bg-white px-2 py-0.5 rounded-md border border-blue-200">
            {difficulty}
          </span>
        </div>
      </div>
    </div>
  );
}