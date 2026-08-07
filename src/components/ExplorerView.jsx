import React, { useState, useMemo } from 'react';
// H5P Kataloğumuzu içe aktarıyoruz
import { H5P_CATALOG } from '../data/h5pCatalog';

// -----------------------------------------------------------------------------
// STANDARTLAŞTIRILMIŞ MEDYA TÜRÜ İKON HARİTASI
// -----------------------------------------------------------------------------
const MEDIA_ICONS = {
  'Metin': '📝',
  'Görsel': '🖼️',
  'Video': '🎥',
  'Ses': '🔊'
};

/**
 * Ham Araç ID'lerini Katalogdan Okuyarak İnsan Odaklı Türkçe İsimlere Dönüştüren Yardımcı Fonksiyon
 * Örn: ['flash-cards'] -> "Bilgi Kartları (Flash Cards)"
 */
const formatToolTitles = (toolIds) => {
  if (!toolIds || !Array.isArray(toolIds) || toolIds.length === 0) return null;

  return toolIds
    .map((id) => {
      const found = H5P_CATALOG.find((item) => item.id === id);
      return found ? `${found.titleTR || found.title} (${found.title})` : id;
    })
    .join(', ');
};

/**
 * ExplorerView - H5P Universal Studio Keşif Modülü (V4 Nihai Tam Sürüm)
 * @param {Function} onSelectTool - Stüdyoda Oluştur butonuna basıldığında tetiklenecek fonksiyon
 */
const ExplorerView = ({ onSelectTool }) => {
  // ---------------------------------------------------------------------------
  // REACT STATE TANIMLAMALARI (7 Ana Filtre)
  // ---------------------------------------------------------------------------
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedContentType, setSelectedContentType] = useState('HEPSİ');
  const [selectedMediaType, setSelectedMediaType] = useState('HEPSİ');
  const [selectedStructure, setSelectedStructure] = useState('HEPSİ');
  const [selectedBloom, setSelectedBloom] = useState('HEPSİ');
  const [selectedSolo, setSelectedSolo] = useState('HEPSİ');
  const [selectedDifficulty, setSelectedDifficulty] = useState('HEPSİ');

  // ---------------------------------------------------------------------------
  // FİLTRELEME MOTORU (V4 Core Engine)
  // ---------------------------------------------------------------------------
  const filteredCatalog = useMemo(() => {
    return H5P_CATALOG.filter((item) => {
      const matchesSearch =
        item.titleTR?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.title?.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesContentType =
        selectedContentType === 'HEPSİ' ||
        (item.contentType && item.contentType.includes(selectedContentType));

      const matchesMediaType =
        selectedMediaType === 'HEPSİ' ||
        (item.mediaType && item.mediaType.includes(selectedMediaType));

      const matchesStructure =
        selectedStructure === 'HEPSİ' ||
        item.structureType === selectedStructure;

      const matchesBloom =
        selectedBloom === 'HEPSİ' ||
        (item.bloom && item.bloom.includes(selectedBloom));

      const matchesSolo =
        selectedSolo === 'HEPSİ' ||
        (item.solo && item.solo.includes(selectedSolo));

      const matchesDifficulty =
        selectedDifficulty === 'HEPSİ' ||
        item.difficulty === selectedDifficulty;

      return (
        matchesSearch &&
        matchesContentType &&
        matchesMediaType &&
        matchesStructure &&
        matchesBloom &&
        matchesSolo &&
        matchesDifficulty
      );
    });
  }, [
    searchTerm,
    selectedContentType,
    selectedMediaType,
    selectedStructure,
    selectedBloom,
    selectedSolo,
    selectedDifficulty
  ]);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 font-sans">
      {/* --------------------------------------------------------------------- */}
      {/* 7 BOYUTLU DONDURULMUŞ FİLTRE PANELİ                                   */}
      {/* --------------------------------------------------------------------- */}
      <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            🔍 H5P Pedagojik Keşif Kataloğu
          </h2>
          <span className="text-xs bg-blue-50 text-blue-700 px-3 py-1 rounded-full font-semibold border border-blue-100">
            Bulunan: {filteredCatalog.length} / {H5P_CATALOG.length} Araç
          </span>
        </div>

        {/* SATIR 1: Arama, İçerik Türü, Medya Türü, Yapı Türü */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <input
            type="text"
            placeholder="🔎 Araç adı veya kelime ara..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
          />
          <select
            value={selectedContentType}
            onChange={(e) => setSelectedContentType(e.target.value)}
            className="p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm bg-white"
          >
            <option value="HEPSİ">📚 Tüm İçerik Türleri</option>
            <option value="İçerik Sunumu">İçerik Sunumu</option>
            <option value="Soru Tipi İçerik">Soru Tipi İçerik</option>
            <option value="Ölçme ve Değerlendirme">Ölçme ve Değerlendirme</option>
            <option value="Oyunlaştırma">Oyunlaştırma</option>
            <option value="Dokümantasyon & Portfolyo">Dokümantasyon & Portfolyo</option>
            <option value="Ses ve Konuşma">Ses ve Konuşma</option>
          </select>
          <select
            value={selectedMediaType}
            onChange={(e) => setSelectedMediaType(e.target.value)}
            className="p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm bg-white"
          >
            <option value="HEPSİ">🎬 Tüm Medya Türleri</option>
            <option value="Metin">Metin</option>
            <option value="Görsel">Görsel</option>
            <option value="Video">Video</option>
            <option value="Ses">Ses</option>
          </select>
          <select
            value={selectedStructure}
            onChange={(e) => setSelectedStructure(e.target.value)}
            className="p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm bg-white"
          >
            <option value="HEPSİ">📦 Tüm Yapı Türleri</option>
            <option value="Tek Etkinlik">Tek Etkinlik</option>
            <option value="Çoklu Etkinlik (Container)">Çoklu Etkinlik (Container)</option>
          </select>
        </div>

        {/* SATIR 2: Bloom, SOLO, Zorluk */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 border-t pt-3 border-gray-100">
          <select
            value={selectedBloom}
            onChange={(e) => setSelectedBloom(e.target.value)}
            className="p-2.5 border border-purple-200 bg-purple-50/40 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none text-sm font-medium text-purple-900"
          >
            <option value="HEPSİ">🎯 Tüm Bloom Seviyeleri</option>
            <option value="Hatırlama">Hatırlama</option>
            <option value="Anlama">Anlama</option>
            <option value="Uygulama">Uygulama</option>
            <option value="Analiz">Analiz</option>
            <option value="Değerlendirme">Değerlendirme</option>
            <option value="Oluşturma">Oluşturma</option>
          </select>
          <select
            value={selectedSolo}
            onChange={(e) => setSelectedSolo(e.target.value)}
            className="p-2.5 border border-amber-200 bg-amber-50/40 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none text-sm font-medium text-amber-900"
          >
            <option value="HEPSİ">📐 Tüm SOLO Seviyeleri</option>
            <option value="Yapı Öncesi">Yapı Öncesi</option>
            <option value="Tek Yapılı">Tek Yapılı</option>
            <option value="Çok Yapılı">Çok Yapılı</option>
            <option value="İlişkisel">İlişkisel</option>
            <option value="Genişletilmiş Soyut">Genişletilmiş Soyut</option>
          </select>
          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm bg-white"
          >
            <option value="HEPSİ">⚙️ Tüm Zorluklar</option>
            <option value="Kolay">Kolay</option>
            <option value="Orta">Orta</option>
            <option value="Yardım Gerekli">Yardım Gerekli</option>
            <option value="Hazırlık Gerektirir">Hazırlık Gerektirir</option>
            <option value="Karmaşık">Karmaşık</option>
          </select>
        </div>
      </div>

      {/* --------------------------------------------------------------------- */}
      {/* KART LİSTESİ (NİHAİ ZENGİNLEŞTİRİLMİŞ EXPLORER KARTLARI)               */}
      {/* --------------------------------------------------------------------- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCatalog.map((item) => {
          const isContainer = item.structureType === 'Çoklu Etkinlik (Container)';
          const hasAssessment = item.assessment === true;

          const feedbackText = Array.isArray(item.feedbackType)
            ? item.feedbackType.join(', ')
            : item.feedbackType || 'Geribildirim Yok';

          const prerequisiteText = formatToolTitles(item.prerequisiteTools);
          const nextToolsText = formatToolTitles(item.recommendedNextTools);

          return (
            <div
              key={item.id}
              className={`bg-white p-5 rounded-xl border transition flex flex-col justify-between hover:shadow-lg ${
                isContainer
                  ? 'border-indigo-300 ring-1 ring-indigo-100 shadow-sm'
                  : 'border-gray-200'
              }`}
            >
              <div>
                {/* 1. BAŞLIK VE CONTAINER / TEKLİ ROZETİ */}
                <div className="flex justify-between items-start gap-2 mb-2">
                  <h3 className="font-bold text-base text-gray-900 leading-snug">
                    {item.titleTR || item.title}
                  </h3>
                  <span
                    className={`text-xs px-2.5 py-1 rounded-md font-semibold shrink-0 flex items-center gap-1 ${
                      isContainer
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-700 border border-slate-200'
                    }`}
                  >
                    {isContainer ? '📦 Çoklu Etkinlik (Container)' : '🔹 Tek Etkinlik'}
                  </span>
                </div>

                {/* 2. AÇIKLAMA */}
                <p className="text-xs text-gray-600 mb-4 line-clamp-2">
                  {item.description || 'Açıklama bulunmuyor.'}
                </p>

                {/* SATIR 1: BİÇİM VE YAPI ROZETLERİ */}
                <div className="flex flex-wrap gap-1.5 mb-3.5">
                  {item.contentType &&
                    item.contentType.map((ct, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-md font-medium"
                      >
                        📚 {ct}
                      </span>
                    ))}
                  {item.mediaType &&
                    item.mediaType.map((m, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-sky-50 text-sky-800 border border-sky-200 px-2 py-0.5 rounded-md font-medium flex items-center gap-1"
                      >
                        <span>{MEDIA_ICONS[m] || '📁'}</span>
                        <span>{m}</span>
                      </span>
                    ))}
                </div>

                {/* SATIR 2: PEDAGOJİK HİZALAMA */}
                <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200/80 mb-3 space-y-1.5">
                  <span className="text-[10px] uppercase font-extrabold text-slate-400 tracking-wider block border-b border-slate-200 pb-1">
                    PEDAGOJİK HİZALAMA
                  </span>

                  {/* Bloom Satırı */}
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-bold text-purple-900 shrink-0">🎯 BLOOM:</span>
                    <div className="flex flex-wrap gap-1">
                      {item.bloom && item.bloom.map((b, idx) => (
                        <span key={idx} className="bg-purple-100 text-purple-800 px-2 py-0.5 rounded font-semibold text-[11px]">
                          {b}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* SOLO Satırı */}
                  <div className="flex items-center gap-2 text-xs pt-1 border-t border-slate-200/60">
                    <span className="font-bold text-amber-900 shrink-0">📐 SOLO:</span>
                    <div className="flex flex-wrap gap-1">
                      {item.solo && item.solo.map((s, idx) => (
                        <span key={idx} className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-semibold text-[11px]">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* SATIR 3: ÖĞRENME AKIŞI BAĞLANTILARI */}
                {(prerequisiteText || nextToolsText) && (
                  <div className="bg-blue-50/80 border border-blue-200 ring-1 ring-blue-100/50 p-3 rounded-xl mb-3 text-xs text-blue-950 space-y-1.5 shadow-2xs">
                    <span className="font-bold text-blue-900 block border-b border-blue-200/60 pb-1 mb-1">
                      📈 Önerilen Öğrenme Akışı
                    </span>
                    {prerequisiteText && (
                      <div className="text-[11px] text-blue-900 flex items-start gap-1">
                        <span className="font-semibold text-blue-700 shrink-0">⬅️ Önce:</span>
                        <span>{prerequisiteText}</span>
                      </div>
                    )}
                    {nextToolsText && (
                      <div className="text-[11px] text-blue-900 flex items-start gap-1">
                        <span className="font-semibold text-blue-700 shrink-0">➡️ Sonra:</span>
                        <span>{nextToolsText}</span>
                      </div>
                    )}
                  </div>
                )}

                {/* SATIR 4: TEKNİK ÖZELLİKLER */}
                <div className="grid grid-cols-2 gap-2 p-2.5 bg-gray-50 rounded-lg text-xs border border-gray-100 mb-2">
                  <div>
                    <span className="text-gray-400 block text-[10px] uppercase font-bold">Zorluk</span>
                    <span className="font-semibold text-gray-700">⚙️ {item.difficulty || 'Kolay'}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[10px] uppercase font-bold">Erişilebilirlik</span>
                    <span className="font-semibold text-gray-700">♿ {item.accessibility || 'Tam'}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[10px] uppercase font-bold">Geribildirim</span>
                    <span className="font-semibold text-gray-700 truncate block">💬 {feedbackText}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[10px] uppercase font-bold">Değerlendirme</span>
                    <span className={`font-semibold ${hasAssessment ? 'text-emerald-600' : 'text-gray-500'}`}>
                      📊 {hasAssessment ? 'Puanlamalı' : 'Puanlamasız'}
                    </span>
                  </div>
                </div>
              </div>

              {/* KART ALT BARI & NİHAİ BUTON */}
              <div className="pt-3 border-t border-gray-100 flex justify-end mt-2">
                <button
                  type="button"
                  onClick={() => onSelectTool && onSelectTool(item)}
                  className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-lg transition shadow-xs flex items-center justify-center gap-1.5 active:scale-95 cursor-pointer"
                >
                  <span>🚀 Stüdyoda Oluştur</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ExplorerView;