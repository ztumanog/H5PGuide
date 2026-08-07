import React, { useState } from 'react';

export default function App() {
  const [activeTab, setActiveTab] = useState('anasayfa');
  const [kazanim, setKazanim] = useState('');

  const navItems = [
    { id: 'anasayfa', label: 'Ana Sayfa', icon: '🏠' },
    { id: 'kazanim', label: 'Kazanımdan Başla', icon: '🎯' },
    { id: 'kesfet', label: 'H5P Keşfet', icon: '🔍' },
    { id: 'dersakisi', label: 'Ders Akışı', icon: '🗺️' },
    { id: 'studyo', label: 'Stüdyo', icon: '🚀' },
  ];

  const populerAraclar = [
    { name: 'İnteraktif Video', icon: '🎬', tag: 'Medya', desc: 'Videolara test ve sorular ekleyin' },
    { name: 'Sürükle & Bırak', icon: '🧩', tag: 'Uygulama', desc: 'Eşleştirme ve görsel bulmacalar' },
    { name: 'Ders Sunumu', icon: '📊', tag: 'Sunum', desc: 'Etkileşimli slaytlar hazırlayın' },
    { name: 'Soru Seti (Quiz)', icon: '📝', tag: 'Ölçme', desc: 'Çoktan seçmeli test dizisi' },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 flex flex-col justify-between font-sans select-none">
      
      {/* 📌 ÜST NAVİGASYON (HEADER) */}
      <header className="bg-white border-b border-slate-200 px-8 py-3.5 flex items-center justify-between sticky top-0 z-20 shadow-sm">
        
        {/* Sol Taraf: Amblem ve Kurumsal Başlık */}
        <div 
          className="flex items-center gap-3 cursor-pointer" 
          onClick={() => setActiveTab('anasayfa')}
        >
          <img 
            src="/logo.png" 
            alt="Logo" 
            className="w-9 h-9 object-contain rounded-lg"
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />
          <div>
            <h1 className="text-base font-black text-slate-900 leading-tight">
              Açık Mektep
            </h1>
            <p className="text-[11px] text-slate-400 font-medium">
              H5P Pedagojik Tasarım Platformu
            </p>
          </div>
        </div>

        {/* Sağ Taraf: Sekmeler */}
        <nav className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-full border border-slate-200">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-[#FF4030] text-white shadow-md'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      {/* 🚀 İÇERİK ALANI */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-8 flex flex-col justify-center">
        
        {/* 1. ANA SAYFA KARSILAMA EKRANI */}
        {activeTab === 'anasayfa' && (
          <div className="flex flex-col items-center text-center space-y-10 my-auto">
            
            {/* Banner */}
            <div className="space-y-4 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-100 text-[#FF4030] text-xs font-bold">
                <span className="w-2 h-2 rounded-full bg-[#FF4030]"></span>
                <span>Açık Mektep • Dijital Öğrenme Platformu</span>
              </div>

              <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
                Açık Mektep <span className="text-[#FF4030]">H5P Studio</span>
              </h1>

              <p className="text-base text-slate-600 max-w-2xl mx-auto font-medium">
                "Öğrenmenin en 'açık' hâli" — Pedagojik kazanım analizi ile nokta atışı H5P önerileri alın veya etkileşimli içerik kataloğunu özgürce keşfedin.
              </p>

              <div className="flex items-center justify-center gap-3 flex-wrap pt-2">
                <span className="text-xs font-semibold text-slate-500 bg-white border border-slate-200 px-3 py-1 rounded-lg">
                  🧠 Bloom & SOLO Mimarisi
                </span>
                <span className="text-xs font-semibold text-slate-500 bg-white border border-slate-200 px-3 py-1 rounded-lg">
                  📦 50+ Etkileşim Aracı
                </span>
                <span className="text-xs font-semibold text-slate-500 bg-white border border-slate-200 px-3 py-1 rounded-lg">
                  🌐 Türkçe & Çerkesçe (kbd) Desteği
                </span>
              </div>
            </div>

            {/* 🎯 2'LI KARTLAR */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl pt-2">
              
              <div 
                onClick={() => setActiveTab('kazanim')}
                className="group bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl hover:border-[#FF4030]/40 transition-all text-left flex flex-col justify-between cursor-pointer"
              >
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-rose-50 text-[#FF4030] flex items-center justify-center text-2xl">
                    🎯
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-[#FF4030] transition-colors">
                    Kazanımdan Başla
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Ders kazanımınızı yazın. Bloom, SOLO ve Ölçme Mimarisi ile analiz edilip en uygun H5P araçları önerilsin.
                  </p>
                </div>
                <div className="mt-8 pt-4 flex items-center text-xs font-black text-[#FF4030]">
                  Analize Başla ➔
                </div>
              </div>

              <div 
                onClick={() => setActiveTab('kesfet')}
                className="group bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl hover:border-indigo-200 transition-all text-left flex flex-col justify-between cursor-pointer"
              >
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-2xl">
                    🔍
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    H5P Keşfet Kataloğu
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Bloom, SOLO, Medya ve Yapı türüne göre zengin 7 boyutlu filtreleri kullanarak etkileşim araçlarını inceleyin.
                  </p>
                </div>
                <div className="mt-8 pt-4 flex items-center text-xs font-black text-indigo-600">
                  Kataloga Git ➔
                </div>
              </div>

            </div>

            {/* POPÜLER ARAÇLAR */}
            <div className="w-full max-w-4xl pt-4 space-y-3 text-left">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                  🔥 Popüler H5P Araçları ile Hızlı Başlat
                </h4>
                <button 
                  onClick={() => setActiveTab('kesfet')} 
                  className="text-xs font-bold text-[#FF4030] hover:underline"
                >
                  Tümünü Gör &gt;
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {populerAraclar.map((arac, idx) => (
                  <div 
                    key={idx}
                    onClick={() => setActiveTab('studyo')}
                    className="bg-white p-4 rounded-2xl border border-slate-200 hover:border-[#FF4030]/40 hover:shadow-md transition-all cursor-pointer group"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-2xl">{arac.icon}</span>
                      <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md">
                        {arac.tag}
                      </span>
                    </div>
                    <h5 className="text-xs font-bold text-slate-900 group-hover:text-[#FF4030] transition-colors">
                      {arac.name}
                    </h5>
                    <p className="text-[11px] text-slate-400 truncate mt-0.5">
                      {arac.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* 2. KAZANIMDAN BAŞLA */}
        {activeTab === 'kazanim' && (
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-lg font-extrabold text-slate-900">🎯 Pedagojik Kazanım Analiz Motoru</h2>
            <textarea
              value={kazanim}
              onChange={(e) => setKazanim(e.target.value)}
              placeholder="Ders kazanımınızı yazın..."
              className="w-full h-40 p-4 text-sm bg-slate-50 rounded-2xl border border-slate-200 focus:bg-white outline-none resize-none"
            />
            <button className="px-6 py-3 bg-[#FF4030] text-white font-bold text-xs rounded-xl shadow-md">
              Pedagojik Analizi Başlat ➔
            </button>
          </div>
        )}

        {/* 3. H5P KEŞFET */}
        {activeTab === 'kesfet' && (
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm text-center">
            <h2 className="text-lg font-extrabold text-slate-900">🔍 H5P Etkileşim Kataloğu</h2>
          </div>
        )}

        {/* 4. DERS AKIŞI */}
        {activeTab === 'dersakisi' && (
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm text-center">
            <h2 className="text-lg font-extrabold text-slate-900">🗺️ Ders Akışı Tasarımcısı</h2>
          </div>
        )}

        {/* 5. STÜDYO */}
        {activeTab === 'studyo' && (
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm text-center">
            <h2 className="text-lg font-extrabold text-slate-900">🚀 H5P Studio Tuvali</h2>
          </div>
        )}

      </main>

      {/* 📌 ALT BİLGİ (FOOTER) */}
      <footer className="border-t border-slate-200 bg-white py-3.5 text-center text-[11px] text-slate-400 font-medium tracking-wide">
        © Açık Mektep 2026 — Öğrenmenin en 'açık' hâli
      </footer>

    </div>
  );
}