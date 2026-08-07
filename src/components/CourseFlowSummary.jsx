import React from 'react';

/**
 * CourseFlowSummary - Öğrenme Akışı Genel Özet Paneli
 */
export default function CourseFlowSummary({
  totalSteps = 3,
  totalDuration = '25 dk',
  bloomLevel = 'Anlama',
  soloLevel = 'Çok Yapılı',
  recommendedContainer = 'Interactive Book (İnteraktif Kitap)',
  onBuildFullCourse
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 space-y-4 max-w-2xl mx-auto">
      {/* BAŞLIK */}
      <div className="border-b border-gray-100 pb-3 flex justify-between items-center">
        <h3 className="font-bold text-base text-gray-800 flex items-center gap-2">
          📊 Öğrenme Akışı Özeti (Course Flow Summary)
        </h3>
        <span className="text-xs bg-blue-50 text-blue-700 font-bold px-2.5 py-1 rounded-full border border-blue-100">
          Ders Rotası
        </span>
      </div>

      {/* PEDAGOJİK BİLGİ KARTLARI (2x2 IZGARA) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {/* BLOOM */}
        <div className="bg-purple-50/70 border border-purple-200 p-3 rounded-lg">
          <span className="text-[10px] font-extrabold text-purple-600 uppercase tracking-wider block">
            🎯 Bloom Düzeyi
          </span>
          <span className="text-sm font-bold text-purple-900 mt-0.5 block">
            {bloomLevel}
          </span>
        </div>

        {/* SOLO */}
        <div className="bg-amber-50/70 border border-amber-200 p-3 rounded-lg">
          <span className="text-[10px] font-extrabold text-amber-700 uppercase tracking-wider block">
            📐 SOLO Derinliği
          </span>
          <span className="text-sm font-bold text-amber-900 mt-0.5 block">
            {soloLevel}
          </span>
        </div>

        {/* TOPLAM SÜRE */}
        <div className="bg-slate-50 border border-slate-200 p-3 rounded-lg">
          <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider block">
            ⏱ Tahmini Süre
          </span>
          <span className="text-sm font-bold text-slate-800 mt-0.5 block">
            {totalDuration}
          </span>
        </div>

        {/* TOPLAM ADIM */}
        <div className="bg-slate-50 border border-slate-200 p-3 rounded-lg">
          <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider block">
            🔢 Toplam Adım
          </span>
          <span className="text-sm font-bold text-slate-800 mt-0.5 block">
            {totalSteps} Etkinlik
          </span>
        </div>
      </div>

      {/* KAPSAYICI (CONTAINER) ÖNERİSİ KUTUSU */}
      <div className="bg-indigo-50/70 border border-indigo-200 p-3.5 rounded-xl flex items-center justify-between gap-3">
        <div>
          <span className="text-[10px] font-extrabold text-indigo-600 uppercase tracking-wider block">
            📦 ÖNERİLEN KAPSAYICI MODÜL (CONTAINER)
          </span>
          <h4 className="text-sm font-bold text-indigo-950 mt-0.5">
            {recommendedContainer}
          </h4>
          <p className="text-[11px] text-indigo-800 mt-0.5">
            Bu akıştaki tüm adımları tek bir dijital ders modülünde birleştirir.
          </p>
        </div>
        <span className="text-2xl shrink-0">📖</span>
      </div>

      {/* ANA EYLEM BUTONU */}
      <button
        onClick={onBuildFullCourse}
        className="w-full py-3 bg-green-600 hover:bg-green-700 text-white font-bold text-sm rounded-xl transition shadow-md flex items-center justify-center gap-2 cursor-pointer active:scale-98"
      >
        <span>🚀 Bu Akışı Stüdyoda Oluştur</span>
      </button>
    </div>
  );
}