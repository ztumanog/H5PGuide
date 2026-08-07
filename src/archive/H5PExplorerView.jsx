import React, { useState, useEffect } from 'react';

/**
 * H5PExplorerView Bileşeni
 * public/h5p/library-index.json envanterini okuyarak canlı H5P kütüphanelerini listeler.
 */
export default function H5PExplorerView({ onSelectToolForStudio }) {
  const [libraries, setLibraries] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLibModal, setSelectedLibModal] = useState(null);
  const [loading, setLoading] = useState(true);

  // public/h5p/library-index.json envanterini dinamik çeker
  useEffect(() => {
    setLoading(true);
    fetch('/h5p/library-index.json')
      .then((res) => {
        if (!res.ok) throw new Error('Kütüphane indexi bulunamadı.');
        return res.json();
      })
      .then((data) => {
        setLibraries(data.libraries || []);
        setLoading(false);
      })
      .catch((err) => {
        console.warn('Envanter yüklenemedi, fallback verilere geçiliyor:', err);
        // Varsayılan dinamik envanter
        setLibraries([
          {
            id: 'dialog-cards',
            name: 'H5P.Dialogcards-1.9',
            title: 'Dialog Cards',
            icon: '🎴',
            description: 'Kavram ve tanım eşleştirmeleri için çevrilebilir diyalog kartları.',
            bloom: 'Hatırlama / Anlama',
            solo: 'Tek Yönlü (Unistructural)'
          },
          {
            id: 'multiple-choice',
            name: 'H5P.MultiChoice-1.16',
            title: 'Multiple Choice',
            icon: '☑️',
            description: 'Tekli veya çoklu doğru seçeneğe sahip çoktan seçmeli sorular.',
            bloom: 'Uygulama / Analiz',
            solo: 'Çok Yönlü (Multistructural)'
          },
          {
            id: 'interactive-book',
            name: 'H5P.InteractiveBook-1.11',
            title: 'Interactive Book',
            icon: '📚',
            description: 'Tüm H5P etkinliklerini tek bir etkileşimli kitap çatısında toplayan ana modül.',
            bloom: 'Sentez / Yaratma',
            solo: 'İlişkisel (Relational)'
          }
        ]);
        setLoading(false);
      });
  }, []);

  // Arama filtresi
  const filteredLibraries = libraries.filter(
    (lib) =>
      lib.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lib.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 font-sans">
      {/* 📌 1. ÜST ARAMA VE BAŞLIK BARI */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            🔍 H5P Keşfet Kataloğu
          </h1>
          <p className="text-xs text-slate-500 font-medium mt-1">
            <code className="bg-slate-100 px-1.5 py-0.5 rounded text-red-600 font-mono">public/h5p/libraries</code> envanterinden canlı yüklenen gerçek kütüphaneler.
          </p>
        </div>

        {/* Arama Kutusu */}
        <div className="w-full md:w-72">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Kütüphane veya araç ara..."
            className="w-full p-2.5 text-xs border border-slate-300 rounded-xl outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 bg-slate-50"
          />
        </div>
      </div>

      {/* 📌 2. KÜTÜPHANE KARTLARI GRİDİ */}
      {loading ? (
        <div className="p-12 text-center text-slate-500 text-xs font-semibold">
          🔄 H5P Kütüphane Kataloğu Taranıyor...
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredLibraries.map((lib) => (
            <div
              key={lib.name}
              className="bg-white border border-slate-200 hover:border-red-300 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-3xl p-2 bg-slate-50 rounded-xl group-hover:scale-110 transition-transform">
                    {lib.icon || '🧩'}
                  </span>
                  <span className="text-[10px] font-mono font-semibold text-slate-400 bg-slate-100 px-2 py-1 rounded-md">
                    {lib.name}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-slate-800 group-hover:text-red-600 transition">
                    {lib.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                    {lib.description || 'Bu H5P kütüphanesi zengin etkileşimli içerikler oluşturmak için hazır.'}
                  </p>
                </div>
              </div>

              {/* Pedagojik Etiketler ve Buton */}
              <div className="pt-3 border-t border-slate-100 space-y-3">
                <div className="flex flex-wrap gap-1.5 text-[10px] font-semibold">
                  <span className="bg-amber-50 text-amber-700 px-2 py-0.5 rounded-md border border-amber-200">
                    🎯 Bloom: {lib.bloom || 'Genel'}
                  </span>
                  <span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded-md border border-blue-200">
                    🧠 SOLO: {lib.solo || 'Temel'}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedLibModal(lib)}
                    className="flex-1 py-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition cursor-pointer"
                  >
                    ℹ️ Detay Gör
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectToolForStudio && onSelectToolForStudio(lib.id || lib.name)}
                    className="flex-1 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl transition shadow-sm cursor-pointer"
                  >
                    🚀 Düzenle
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 📌 3. KÜTÜPHANE DETAY MODALI */}
      {selectedLibModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in duration-150">
            <div className="flex items-start justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <span className="text-4xl p-2 bg-red-50 rounded-2xl">{selectedLibModal.icon || '🧩'}</span>
                <div>
                  <h2 className="text-lg font-bold text-slate-800">{selectedLibModal.title}</h2>
                  <p className="text-xs font-mono text-slate-400">{selectedLibModal.name}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLibModal(null)}
                className="text-slate-400 hover:text-slate-600 font-bold text-lg p-1"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-600">
              <p className="leading-relaxed">{selectedLibModal.description}</p>
              
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-1.5 font-mono text-[11px]">
                <div className="flex justify-between">
                  <span className="text-slate-400">Kaynak Yolu:</span>
                  <span className="text-slate-700 font-bold">/public/h5p/libraries/{selectedLibModal.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Şema Dosyası:</span>
                  <span className="text-slate-700 font-bold">semantics.json</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <div className="bg-amber-50/60 border border-amber-200 p-2.5 rounded-xl">
                  <span className="font-bold text-amber-800 block mb-0.5">Bloom Seviyesi</span>
                  <span className="text-amber-700 font-semibold">{selectedLibModal.bloom || 'Belirtilmedi'}</span>
                </div>
                <div className="bg-blue-50/60 border border-blue-200 p-2.5 rounded-xl">
                  <span className="font-bold text-blue-800 block mb-0.5">SOLO Yapısı</span>
                  <span className="text-blue-700 font-semibold">{selectedLibModal.solo || 'Belirtilmedi'}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSelectedLibModal(null)}
                className="flex-1 py-2.5 text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition cursor-pointer"
              >
                Kapat
              </button>
              <button
                type="button"
                onClick={() => {
                  const libId = selectedLibModal.id || selectedLibModal.name;
                  setSelectedLibModal(null);
                  if (onSelectToolForStudio) onSelectToolForStudio(libId);
                }}
                className="flex-1 py-2.5 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl transition shadow-sm cursor-pointer"
              >
                🚀 Studio'da Aç ve Düzenle
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}