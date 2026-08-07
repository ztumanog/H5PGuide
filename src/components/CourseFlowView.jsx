import React, { useState, useEffect } from 'react';
import { H5P_CATALOG } from '../data/h5pCatalog';

// Standart Medya İkon Haritası
const MEDIA_ICONS = { 
  'Metin': '📝', 
  'Görsel': '🖼️', 
  'Video': '🎥', 
  'Ses': '🔊' 
};

/**
 * Ham Araç ID'sini Türkçe Başlığa Dönüştüren Yardımcı Fonksiyon
 */
const formatToolTitle = (toolId) => {
  if (!toolId) return null;
  const found = H5P_CATALOG.find((item) => item.id === toolId);
  return found ? `${found.titleTR || found.title} (${found.title})` : toolId;
};

/**
 * CourseFlowView - Öğrenme Akışı MVP Modülü (Kompakt Tekil & Çoklu Modlu)
 */
export default function CourseFlowView({ initialToolId, recommendations = [], onSelectToolForStudio }) {
  const [activeToolId, setActiveToolId] = useState(initialToolId || 'interactive-book');
  const [selectedStepIndex, setSelectedStepIndex] = useState(0);

  useEffect(() => {
    if (initialToolId) setActiveToolId(initialToolId);
  }, [initialToolId]);

  const selectedTool = H5P_CATALOG.find((t) => t.id === activeToolId) || H5P_CATALOG[0];
  const isContainer = selectedTool?.structureType === 'Çoklu Etkinlik (Container)';

  // DİNAMİK AKIŞ MANTIĞI: Container ise 4 adımlı rota, Tekil ise 1 adımlı rota
  const flowSteps = isContainer
    ? [
        { step: 1, toolId: 'dialog-cards', phaseTitle: 'Aşama 1: Giriş & Tanıma', note: 'Kavramları diyalog kartlarıyla hatırlar.', duration: '5 dk' },
        { step: 2, toolId: 'flash-cards', phaseTitle: 'Aşama 2: Pekiştirme', note: 'Görsel bilgi kartlarıyla tekrar eder.', duration: '5 dk' },
        { step: 3, toolId: 'multiple-choice', phaseTitle: 'Aşama 3: Kavrama Testi', note: 'Kavramlar arası ilişkileri sorularla sınar.', duration: '5 dk' },
        { step: 4, toolId: 'question-set', phaseTitle: 'Aşama 4: Bütünleşik Ölçme', note: 'Dersi genel testle değerlendirir.', duration: '10 dk' }
      ]
    : [
        { step: 1, toolId: selectedTool.id, phaseTitle: 'Tekil Etkinlik Görevi', note: selectedTool.description, duration: '10 dk' }
      ];

  const activeStep = flowSteps[selectedStepIndex] || flowSteps[0];
  const activeStepTool = H5P_CATALOG.find((t) => t.id === activeStep.toolId) || selectedTool;

  // 📌 STUDIO'YA TÜM PAKETİ GÖNDEREN HANDLER
  const handleBuildInStudio = () => {
    if (onSelectToolForStudio) {
      onSelectToolForStudio({
        isMultiStepFlow: isContainer,
        mainTool: selectedTool,
        steps: flowSteps.map((step) => {
          const t = H5P_CATALOG.find((item) => item.id === step.toolId) || {};
          return {
            id: step.step.toString(),
            title: step.phaseTitle,
            libraryName: t.libraryName || 'H5P.Dialogcards-1.9',
            toolTitle: t.titleTR || t.title,
            note: step.note
          };
        })
      });
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* 1. ÜST HEADER PANELİ */}
      <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            📚 Öğrenme Akışı Tasarımcısı (Course Flow)
          </h1>
          <p className="text-xs text-gray-500 font-medium mt-1">
            Mod Türü: <span className="font-bold text-gray-700">{isContainer ? '📦 Çoklu Etkinlik Rotası (Container)' : '🔹 Tekil Etkinlik Tasarımı'}</span>
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="bg-purple-100 text-purple-900 border border-purple-200 px-3 py-1.5 rounded-lg text-xs font-bold">
            🎯 Bloom: {selectedTool.bloom ? selectedTool.bloom.join(', ') : 'Hatırlama'}
          </span>
          <span className="bg-amber-100 text-amber-900 border border-amber-200 px-3 py-1.5 rounded-lg text-xs font-bold">
            📐 SOLO: {selectedTool.solo ? selectedTool.solo.join(', ') : 'Tek Yapılı'}
          </span>
        </div>
      </div>

      {/* 2. ORTA BÖLÜM: IZGARA DÜZENİ */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* SOL TARAF: ROTA ADIMLARI VE DETAYI (2 KOLON) */}
        <div className="lg:col-span-2 space-y-4">
          {/* A) ÇOKLU ETKİNLİK MODU (CONTAINER) */}
          {isContainer ? (
            <div className="space-y-3">
              <h3 className="text-base font-bold text-gray-800 flex items-center justify-between">
                <span>📚 Etkinlik Tasarımı</span>
                <span className="text-xs font-normal text-gray-500">4 Adımlı Bütünleşik Rota</span>
              </h3>

              <div className="space-y-2">
                {flowSteps.map((step, idx) => {
                  const tool = H5P_CATALOG.find((t) => t.id === step.toolId) || {};
                  const isSelected = idx === selectedStepIndex;

                  return (
                    <div key={idx} className="space-y-2">
                      <div
                        onClick={() => setSelectedStepIndex(idx)}
                        className={`p-4 rounded-xl border transition cursor-pointer flex items-center justify-between gap-4 ${
                          isSelected
                            ? 'bg-blue-50/80 border-blue-500 ring-2 ring-blue-200 shadow-md'
                            : 'bg-white border-gray-200 hover:border-blue-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className={`w-9 h-9 rounded-lg font-extrabold flex items-center justify-center text-sm shrink-0 ${
                            isSelected ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'
                          }`}>
                            #{step.step}
                          </span>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <h4 className="font-bold text-sm text-gray-900">{tool.titleTR || tool.title}</h4>
                              <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-semibold border">
                                📦 Birleşik Etkinlik
                              </span>
                            </div>
                            <p className="text-xs text-gray-500 line-clamp-1">{step.note}</p>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="text-xs text-gray-500 font-medium block">⏱ {step.duration}</span>
                        </div>
                      </div>

                      {idx < flowSteps.length - 1 && (
                        <div className="flex justify-center my-1">
                          <span className="text-blue-400 font-bold text-xs">⬇</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* B) TEKİL ETKİNLİK MODU */
            <div className="space-y-3">
              <h3 className="text-base font-bold text-gray-800 flex items-center justify-between">
                <span>🎯 Seçilen Etkinlik</span>
                <span className="text-xs font-normal text-gray-500">Tekil Etkinlik İncelemesi</span>
              </h3>

              <div className="p-4 rounded-xl border border-blue-500 ring-2 ring-blue-200 bg-blue-50/80 shadow-sm flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-lg bg-blue-600 text-white font-extrabold flex items-center justify-center text-sm shrink-0">
                    #1
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-sm text-gray-900">{selectedTool.titleTR} ({selectedTool.title})</h4>
                      <span className="text-[10px] bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-semibold border border-blue-200">
                        🔹 Tekli Etkinlik
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 mt-0.5">{selectedTool.description}</p>
                  </div>
                </div>
                <span className="text-xs text-gray-500 font-medium shrink-0">⏱ 10 dk</span>
              </div>
            </div>
          )}

          {/* 3. ADIM DETAY PANENİ */}
          {activeStepTool && (
            <div className="bg-white p-5 rounded-xl border border-blue-200 shadow-sm space-y-4">
              <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                <div className="flex items-center gap-2">
                  <span className="bg-blue-600 text-white text-xs font-bold px-2.5 py-0.5 rounded">
                    Adım #{activeStep.step} Detayı
                  </span>
                  <h3 className="font-bold text-base text-gray-900">
                    {activeStepTool.titleTR} ({activeStepTool.title})
                  </h3>
                </div>
                <span className="text-xs text-gray-400 italic">Pedagojik İnceleme Alanı</span>
              </div>

              {/* ÖĞRENME AKIŞI BANT PANELİ */}
              <div className="bg-blue-50/80 border border-blue-200 p-3 rounded-xl text-xs text-blue-950 flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-2xs">
                <span className="font-bold text-blue-900 shrink-0 flex items-center gap-1">
                  📈 Önerilen Öğrenme Akışı:
                </span>
                <div className="flex flex-wrap items-center gap-4 text-[11px]">
                  {activeStepTool.prerequisiteTools?.length > 0 && (
                    <div className="flex items-center gap-1">
                      <span className="font-semibold text-blue-700">⬅️ Önce:</span>
                      <span>{formatToolTitle(activeStepTool.prerequisiteTools[0])}</span>
                    </div>
                  )}
                  {activeStepTool.recommendedNextTools?.length > 0 && (
                    <div className="flex items-center gap-1">
                      <span className="font-semibold text-blue-700">➡️ Sonra:</span>
                      <span>{formatToolTitle(activeStepTool.recommendedNextTools[0])}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* İÇERİK & MEDYA + PEDAGOJİK HİZALAMA KUTULARI */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-1">
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-100 space-y-1">
                  <span className="text-[10px] font-bold text-gray-400 uppercase block">İçerik & Medya</span>
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {activeStepTool.contentType?.map((ct, i) => (
                      <span key={i} className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded text-[11px] font-medium">📚 {ct}</span>
                    ))}
                    {activeStepTool.mediaType?.map((m, i) => (
                      <span key={i} className="bg-sky-50 text-sky-800 border border-sky-200 px-2 py-0.5 rounded text-[11px] font-medium">
                        {MEDIA_ICONS[m] || '📁'} {m}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-gray-50 p-3 rounded-lg border border-gray-100 space-y-1">
                  <span className="text-[10px] font-bold text-gray-400 uppercase block">Pedagojik Hizalama</span>
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {activeStepTool.bloom?.map((b, i) => (
                      <span key={i} className="bg-purple-50 text-purple-800 border border-purple-200 px-2 py-0.5 rounded text-[11px] font-semibold">🎯 Bloom: {b}</span>
                    ))}
                    {activeStepTool.solo?.map((s, i) => (
                      <span key={i} className="bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.5 rounded text-[11px] font-semibold">📐 SOLO: {s}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* SAĞ TARAF: TASARIM ÖZETİ & DİĞER ÖNERİLER PANELİ (1 KOLON) */}
        <div className="space-y-4">
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm space-y-3">
            <h3 className="font-bold text-base text-gray-800 border-b pb-2">📋 Tasarım Özeti</h3>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-gray-50 p-2 rounded border">
                <span className="text-gray-400 block text-[10px]">Toplam Adım</span>
                <strong className="text-gray-800 text-sm">{flowSteps.length} Etkinlik</strong>
              </div>
              <div className="bg-gray-50 p-2 rounded border">
                <span className="text-gray-400 block text-[10px]">Tahmini Süre</span>
                <strong className="text-gray-800 text-sm">{isContainer ? '25 dk' : '10 dk'}</strong>
              </div>
            </div>

            <div className="bg-indigo-50 border border-indigo-200 p-3.5 rounded-xl space-y-0.5">
              <span className="text-[10px] font-extrabold text-indigo-600 uppercase tracking-wider block">
                {isContainer ? '📦 ÖNERİLEN BİRLEŞİK ETKİNLİK' : '🔹 ÖNERİLEN TEKİL ETKİNLİK'}
              </span>
              <h4 className="text-sm font-bold text-indigo-950 pt-0.5">
                {selectedTool.titleTR} ({selectedTool.title})
              </h4>
            </div>

            <button
              type="button"
              onClick={handleBuildInStudio}
              className="w-full py-3 bg-green-600 hover:bg-green-700 text-white font-bold text-xs rounded-xl transition shadow-md flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
            >
              <span>🚀 Bu Akışı Stüdyoda Oluştur</span>
            </button>
          </div>

          {/* DİĞER ÖNERİLER LİSTESİ */}
          {recommendations.length > 0 && (
            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm space-y-2">
              <h4 className="font-bold text-xs text-gray-700 uppercase tracking-wider flex items-center gap-1">
                💡 KAZANIM İÇİN DİĞER ÖNERİLER
              </h4>
              <p className="text-[11px] text-gray-500">Değiştirmek istediğiniz araca tıklayın:</p>

              <div className="space-y-1.5 pt-1">
                {recommendations.map((rec) => {
                  const isActive = rec.id === activeToolId;
                  const recIsContainer = rec.structureType === 'Çoklu Etkinlik (Container)';

                  return (
                    <button
                      key={rec.id}
                      type="button"
                      onClick={() => {
                        setActiveToolId(rec.id);
                        setSelectedStepIndex(0);
                      }}
                      className={`w-full p-2 rounded-lg text-left text-xs transition flex items-center justify-between border cursor-pointer ${
                        isActive
                          ? 'bg-blue-600 text-white border-blue-600 font-bold'
                          : 'bg-gray-50 hover:bg-blue-50 text-gray-800 border-gray-200'
                      }`}
                    >
                      <span className="truncate">{rec.titleTR || rec.title}</span>
                      <span className={`text-[9px] px-1.5 py-0.5 rounded ${
                        isActive ? 'bg-blue-800 text-white' : 'bg-gray-200 text-gray-600'
                      }`}>
                        {recIsContainer ? '📦' : '🔹'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}