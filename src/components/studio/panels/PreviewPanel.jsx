import React, { useState } from 'react';

export default function PreviewPanel({ currentTool, formData }) {
  const [selectedHotspot, setSelectedHotspot] = useState(null);
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [showSolution, setShowSolution] = useState(false);

  const params = formData?.params || {};
  const behaviour = params.behaviour || {};

  const handleHotspotClick = (hotspot) => {
    setSelectedHotspot(hotspot);
    if (hotspot.feedback) {
      setFeedbackMessage(hotspot.feedback);
    } else if (hotspot.correct !== undefined) {
      setFeedbackMessage(
        hotspot.correct
          ? '🎉 Tebrikler! Doğru hedef noktayı buldunuz.'
          : '❌ Yanlış nokta, lütfen tekrar deneyiniz.'
      );
    }
  };

  const handleReset = () => {
    setSelectedHotspot(null);
    setFeedbackMessage('');
    setShowSolution(false);
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-md overflow-hidden font-sans my-4">
      {/* H5P PLAYER ÜST BAR */}
      <div className="bg-slate-800 text-white px-5 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl">{currentTool.icon}</span>
          <h3 className="font-bold text-sm">
            {formData.metadata?.title || currentTool.titleTR}
          </h3>
        </div>
        <span className="text-[10px] bg-slate-700 text-slate-300 px-2 py-0.5 rounded font-mono">
          {currentTool.library} (Canlı Önizleme)
        </span>
      </div>

      {/* ETKİNLİK İÇERİK ALANI */}
      <div className="p-6 space-y-5">
        {/* Görev Yönergesi */}
        {params.taskDescription && (
          <div className="p-3 bg-blue-50/80 border-l-4 border-blue-600 rounded-r-lg text-xs font-semibold text-slate-800">
            {params.taskDescription}
          </div>
        )}

        {/* Görsel / Hotspot Alanı */}
        {(currentTool.id === 'find-hotspot' || currentTool.id === 'image-hotspots') && (
          <div className="relative border-2 border-dashed border-slate-300 rounded-xl overflow-hidden bg-slate-900 min-h-[320px] flex items-center justify-center text-center p-4">
            {params.backgroundImage?.path || params.image?.path ? (
              <img
                src={params.backgroundImage?.path || params.image?.path}
                alt="Arka Plan"
                className="max-h-[420px] object-contain rounded-lg"
              />
            ) : (
              <div className="text-slate-400 space-y-2">
                <span className="text-4xl block">🖼️</span>
                <p className="text-xs">
                  Görsel Yüklenmedi (Editörden bir arka plan görseli/URL'si ekleyin)
                </p>
              </div>
            )}

            {/* Simüle Edilen Sıcak Noktalar */}
            <div className="absolute bottom-3 left-3 right-3 bg-slate-900/85 backdrop-blur-md p-3 rounded-xl border border-slate-700 flex flex-wrap gap-2 justify-center">
              <span className="text-[10px] text-slate-400 w-full block font-bold uppercase tracking-wider text-center">
                🎯 Etkileşimli Noktalar (Tıklayarak Test Edin)
              </span>
              {(params.hotspots || []).map((spot, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleHotspotClick(spot)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                    showSolution && spot.correct
                      ? 'bg-emerald-500 text-white ring-2 ring-emerald-300 animate-bounce'
                      : 'bg-blue-600 hover:bg-blue-500 text-white shadow-md'
                  }`}
                >
                  📍 {spot.name || spot.header || `Nokta #${idx + 1}`}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Quiz (Question Set) Önizleme */}
        {currentTool.id === 'question-set' && (
          <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-3 text-center">
            {params.introPage?.showIntroPage && (
              <>
                <h4 className="font-bold text-slate-800 text-sm">
                  {params.introPage.title}
                </h4>
                <p className="text-xs text-slate-600">
                  {params.introPage.introduction}
                </p>
              </>
            )}
          </div>
        )}

        {/* Geri Bildirim Kutusu */}
        {feedbackMessage && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start gap-3 text-xs font-semibold text-emerald-900 shadow-2xs">
            <span className="text-lg">💬</span>
            <div className="flex-1">
              <span className="block font-bold">Geri Bildirim:</span>
              {feedbackMessage}
            </div>
          </div>
        )}

        {/* H5P Alt Butonlar Barı */}
        <div className="flex justify-between items-center pt-4 border-t border-slate-200">
          <div className="flex gap-2">
            {behaviour.enableRetry !== false && (
              <button
                type="button"
                onClick={handleReset}
                className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg transition cursor-pointer"
              >
                🔄 Tekrar Dene
              </button>
            )}
            {behaviour.enableSolutionsButton !== false && (
              <button
                type="button"
                onClick={() => setShowSolution(true)}
                className="px-3.5 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-xs font-bold rounded-lg transition cursor-pointer"
              >
                💡 Çözümü Göster
              </button>
            )}
          </div>
          <span className="text-[11px] font-mono text-slate-400">
            H5P Player Simulation
          </span>
        </div>
      </div>
    </div>
  );
}