import React from 'react';

/**
 * Sağ Panel: Pedagojik Metadata & Süre Paneli
 */
export default function MetadataPanel({ source = {}, pedagogy = {} }) {
  return (
    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm space-y-4 font-sans">
      <h3 className="text-xs font-bold text-gray-700 uppercase tracking-wider border-b pb-2 flex items-center gap-1.5">
        <span>🎯</span> Pedagojik Metadatalar
      </h3>

      {/* Bloom Taksonomisi */}
      <div className="p-3 bg-red-50 border border-red-100 rounded-lg space-y-1">
        <span className="text-[10px] font-bold text-red-600 uppercase tracking-wide">🎯 Bloom Taksonomisi</span>
        <div className="text-xs font-bold text-gray-800">{pedagogy.bloom || 'Uygulama'}</div>
      </div>

      {/* SOLO Taksonomisi */}
      <div className="p-3 bg-purple-50 border border-purple-100 rounded-lg space-y-1">
        <span className="text-[10px] font-bold text-purple-600 uppercase tracking-wide">📐 SOLO Yapısı</span>
        <div className="text-xs font-bold text-gray-800">{pedagogy.solo || 'Çok Yapılı'}</div>
      </div>

      {/* Kaynak Kazanım */}
      <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg space-y-1">
        <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wide">📚 Kaynak Kazanım</span>
        <p className="text-xs font-medium text-gray-700 leading-relaxed">
          {source.outcome || 'Öğrenci kavramlar arası ilişkileri açıklar.'}
        </p>
      </div>

      {/* Hedef Süre */}
      <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-lg flex items-center justify-between">
        <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wide">⏱️ Hedef Süre</span>
        <span className="text-xs font-black text-emerald-800 bg-emerald-200/60 px-2 py-0.5 rounded">
          {source.duration || '10 dk'}
        </span>
      </div>
    </div>
  );
}