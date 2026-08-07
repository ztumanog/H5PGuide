import React from 'react';

/**
 * HomeView - Platform Karar Ekranı (Ana Sayfa)
 * @param {Function} onNavigate - Sekmeler arası geçişi sağlayan yönlendirme fonksiyonu
 */
export default function HomeView({ onNavigate }) {
  return (
    <div className="max-w-4xl mx-auto space-y-8 py-8 font-sans animate-fadeIn">
      {/* BAŞLIK VE AÇIKLAMA */}
      <div className="text-center space-y-3">
        <h1 className="text-3xl font-extrabold text-slate-800">
          🚀 Nasıl Başlamak İstersiniz?
        </h1>
        <p className="text-slate-500 text-sm max-w-lg mx-auto">
          Pedagojik kazanım analizi ile nokta atışı öneriler alın veya 7 boyutlu H5P kataloğunu özgürce keşfedin.
        </p>
      </div>

      {/* 2 ANA GİRİŞ KAPSÜLÜ */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* KAPSÜL 1: KAZANIMDAN BAŞLA */}
        <div
          type="button"
          onClick={() => onNavigate('outcomes')}
          className="bg-white p-8 rounded-2xl border border-slate-200 hover:border-red-500 hover:shadow-xl transition-all duration-300 cursor-pointer group space-y-4 text-left"
        >
          <div className="w-14 h-14 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
            🎯
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-slate-800 group-hover:text-red-600 transition-colors">
              Kazanımdan Başla
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Ders kazanımınızı yazın. Bloom, SOLO ve Ölçme Mimarisi ile analiz edilip en uygun H5P araçları önerilsin.
            </p>
          </div>
          <span className="text-xs font-bold text-red-600 inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
            Analize Başla ➔
          </span>
        </div>

        {/* KAPSÜL 2: H5P KEŞFET */}
        <div
          type="button"
          onClick={() => onNavigate('explorer')}
          className="bg-white p-8 rounded-2xl border border-slate-200 hover:border-blue-500 hover:shadow-xl transition-all duration-300 cursor-pointer group space-y-4 text-left"
        >
          <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
            🔍
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
              H5P Keşfet Kataloğu
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Bloom, SOLO, Medya ve Yapı türüne göre zengin 7 boyutlu filtreleri kullanarak etkileşim araçlarını inceleyin.
            </p>
          </div>
          <span className="text-xs font-bold text-blue-600 inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
            Kataloga Git ➔
          </span>
        </div>

      </div>
    </div>
  );
}