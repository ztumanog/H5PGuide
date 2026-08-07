import React from 'react';

/**
 * MetadataPanel Bileşeni
 * Sağ tarafta Bloom, SOLO ve Kazanım verilerini gösterir.
 */
export default function MetadataPanel({ source = {}, pedagogy = {} }) {
  return (
    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm space-y-4 font-sans">
      <h3 className="font-bold text-gray-800 text-sm pb-2 border-b border-gray-100 flex items-center gap-2">
        <span>🎓</span> Pedagojik Metadata
      </h3>

      {/* Bloom Taksonomisi */}
      <div className="bg-amber-50 border border-amber-200 p-3 rounded-lg space-y-1">
        <div className="font-bold text-xs text-amber-900 flex items-center gap-1.5">
          <span>🎯</span> Bloom Seviyesi
        </div>
        <div className="text-xs text-amber-800 font-medium">
          {pedagogy?.bloom || source?.bloom?.join(', ') || 'Belirtilmedi'}
        </div>
      </div>

      {/* SOLO Taksonomisi */}
      <div className="bg-purple-50 border border-purple-200 p-3 rounded-lg space-y-1">
        <div className="font-bold text-xs text-purple-900 flex items-center gap-1.5">
          <span>📐</span> SOLO Yapısı
        </div>
        <div className="text-xs text-purple-800 font-medium">
          {pedagogy?.solo || source?.solo?.join(', ') || 'Belirtilmedi'}
        </div>
      </div>

      {/* Hedef Kazanım */}
      <div className="bg-blue-50 border border-blue-200 p-3 rounded-lg space-y-1">
        <div className="font-bold text-xs text-blue-900 flex items-center gap-1.5">
          <span>📌</span> Hedef Kazanım
        </div>
        <p className="text-xs text-blue-800 leading-relaxed">
          {pedagogy?.outcome || source?.outcome || 'Kazanım bilgisi tanımlanmadı.'}
        </p>
      </div>
    </div>
  );
}