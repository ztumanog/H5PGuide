import React, { useState } from 'react';
import { BLOOM_DICTIONARY, findBloomLevelByVerb } from '../data/bloomDictionary';
import { SOLO_DICTIONARY, findSoloLevelByVerb } from '../data/soloDictionary';
import { H5P_CATALOG } from '../data/h5pCatalog';

const MEDIA_ICONS = {
  'Metin': '📝',
  'Görsel': '🖼️',
  'Video': '🎥',
  'Ses': '🔊'
};

const formatToolTitles = (toolIds) => {
  if (!toolIds || !Array.isArray(toolIds) || toolIds.length === 0) return null;

  return toolIds
    .map((id) => {
      const found = H5P_CATALOG.find((item) => item.id === id);
      return found ? `${found.titleTR} (${found.title})` : id;
    })
    .join(', ');
};

const getDynamicBehaviors = (bloomLevel) => {
  const levelLower = (bloomLevel || '').toLowerCase();

  if (levelLower.includes('hatır') || levelLower.includes('remember')) {
    return [
      'Kavramsal Tanımlama: Anahtar terimleri ve kuralları doğrudan hatırlar.',
      'Bileşen Listeleme: Doğru ögeleri seçenekler arasından ayırt eder.',
      'Bellek Pekiştirme: Temel bilgiyi görsel/yazılı ipuçlarıyla eşleştirir.'
    ];
  } else if (levelLower.includes('anlam') || levelLower.includes('understand')) {
    return [
      'Kavramsal İlişkilendirme: Temel kavramları kendi cümleleriyle kavrar.',
      'Nedensel Düşünme: Yapılar ve durumlar arasında mantıksal bağ kurar.',
      'Anlam Dönüştürme: Bilgiyi özetler ve farklı temsil biçimlerine çevirir.'
    ];
  } else if (levelLower.includes('uygul') || levelLower.includes('apply')) {
    return [
      'Prosedürel Yürütme: Adım adım yöntemleri verilen problemde uygular.',
      'Pratik İfade: Edindiği beceriyi gerçekçi bir senaryoda sergiler.',
      'Kural Aktarımı: Bilinen ilkeleri yeni ve somut durumlara transfer eder.'
    ];
  } else if (levelLower.includes('analiz') || levelLower.includes('analyz')) {
    return [
      'Çözümleme & Ayırt Etme: Bütünü parçalarına ayırarak bileşenleri inceler.',
      'Karşılaştırmalı Düşünme: Yapılar arasındaki benzerlik ve farkları ortaya koyar.',
      'Mantıksal Sorgulama: Veriler arasındaki örtük ilişkileri tespit eder.'
    ];
  } else if (levelLower.includes('değer') || levelLower.includes('evaluat')) {
    return [
      'Kriter Odaklı Yargılama: Belirlenmiş ölçütlere göre durumu değerlendirir.',
      'Eleştirel Gerekçelendirme: Seçimlerini veya kararlarını kanıtlarla savunur.',
      'Kalite İncelemesi: Sürecin veya ürünün etkililiğini derecelendirir.'
    ];
  } else if (levelLower.includes('oluştur') || levelLower.includes('yarat') || levelLower.includes('creat')) {
    return [
      'Özgün Kurgulama: Farklı ögeleri yeni bir bütün oluşturacak şekilde birleştirir.',
      'Tasarım Geliştirme: Hedefe yönelik yeni bir plan veya içerik üretir.',
      'Sentezleme & Portfolyo: Öğrenme ürününü dijital bir çıktıya dönüştürür.'
    ];
  }

  return [
    'Kavramsal İlişkilendirme: Anahtar terimleri doğru kavrar.',
    'Nedensel Düşünme: Yapılar arasında mantıksal bağ kurar.',
    'Uygulamalı Görev: Edindiği bilgiyi etkileşimli içerikle sergiler.'
  ];
};

const getDynamicEvaluation = (bloomLevel) => {
  const levelLower = (bloomLevel || '').toLowerCase();

  if (levelLower.includes('hatır') || levelLower.includes('anlam')) {
    return {
      type: '📝 Biçimlendirici (Formative)',
      rubric: '🎯 Anlık Doğru/Yanlış & İpucu',
      feedback: '💬 Teşhis Odaklı Anlık Geribildirim',
      focus: '📊 Kavrama ve Öğrenme Eksiklerini Tespit'
    };
  } else if (levelLower.includes('uygul') || levelLower.includes('analiz')) {
    return {
      type: '⚖️ Özetleyici & Performans (Summative)',
      rubric: '🎯 Analitik Rubrik & Puanlama',
      feedback: '💬 Adım Adım İlerleme Geribildirimi',
      focus: '📊 Uygulama Kalitesi & Beceri Düzeyi'
    };
  } else {
    return {
      type: '📂 Portfolyo & Öz Değerlendirme',
      rubric: '🎯 Dereceli Puanlama Anahtarı (Rubrik)',
      feedback: '💬 Yansıtıcı & Açıklayıcı Geribildirim',
      focus: '📊 Süreç ve Özgün Ürün Değerlendirmesi'
    };
  }
};

/**
 * OutcomeAnalyzerView - Kazanımdan Başla Modülü
 * @param {string} selectedToolId - Aktif olarak Öğrenme Akışında seçili olan araç ID'si
 * @param {Function} onSelectRecommendation - Seçim değişince tetiklenen köprü fonksiyonu
 * @param {Function} onTransferToFlow - Alternatif parametre adı desteği
 */
export default function OutcomeAnalyzerView({ selectedToolId, onSelectRecommendation, onTransferToFlow }) {
  const [outcomeText, setOutcomeText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);

  const handleAnalyzeOutcome = (e) => {
    e.preventDefault();
    if (!outcomeText.trim()) return;

    setIsAnalyzing(true);

    setTimeout(() => {
      const bloomMatch = findBloomLevelByVerb(outcomeText) || BLOOM_DICTIONARY[1];
      const soloMatch = findSoloLevelByVerb(outcomeText) || SOLO_DICTIONARY[2];

      const targetBehaviors = getDynamicBehaviors(bloomMatch.level);
      const evalConfig = getDynamicEvaluation(bloomMatch.level);

      const suggestedToolNames = [
        ...(bloomMatch.activitySuggestions || []),
        ...(soloMatch.activitySuggestions || [])
      ];

      let matchedTools = H5P_CATALOG.filter((tool) =>
        suggestedToolNames.some(
          (s) => s.toLowerCase() === tool.title.toLowerCase() || s.toLowerCase() === tool.titleTR.toLowerCase()
        )
      );

      if (matchedTools.length === 0) {
        matchedTools = H5P_CATALOG.slice(0, 2);
      }

      const enrichedRecommendations = matchedTools.map((tool) => {
        const isContainer = tool.structureType === 'Çoklu Etkinlik (Container)';
        return {
          ...tool,
          reasonsList: [
            `✓ Bloom: ${bloomMatch.level} düzeyini pedagojik olarak destekler.`,
            `✓ SOLO: ${soloMatch.level} düşünme derinliğine uygundur.`,
            isContainer ? `✓ Çoklu etkinlik (Container) modüler yapısına sahiptir.` : `✓ Tekil ve odaklanmış etkileşim sunar.`,
            tool.assessment ? `✓ Puanlamalı ve değerlendirmeye uygun yapıdadır.` : `✓ Anlık ipuçlu pekiştirme yapısına uygundur.`
          ]
        };
      });

      setAnalysisResult({
        outcome: outcomeText,
        bloom: bloomMatch,
        solo: soloMatch,
        behaviors: targetBehaviors,
        evaluation: evalConfig,
        recommendations: enrichedRecommendations
      });

      setIsAnalyzing(false);
    }, 700);
  };

  /**
   * 📌 MAVİ BUTONA TIKLANDIĞINDA ÇALIŞAN KÖPRÜ
   */
  const handleSelectTool = (tool) => {
    const targetCallback = onSelectRecommendation || onTransferToFlow;
    if (targetCallback) {
      targetCallback(tool.id, analysisResult ? analysisResult.recommendations : []);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 font-sans">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">🎯 Kazanımdan Başla (Pedagojik Analiz)</h2>
        <p className="text-gray-600 text-sm mt-1">
          Ders kazanımınızı yazın; sistemimiz <strong>Bloom</strong>, <strong>SOLO</strong> ve <strong>Ölçe Mimarisi</strong> ile en uygun H5P araçlarını önersin.
        </p>
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <form onSubmit={handleAnalyzeOutcome} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Ders Kazanımı veya Öğrenme Hedefi:
            </label>
            <textarea
              rows="3"
              value={outcomeText}
              onChange={(e) => setOutcomeText(e.target.value)}
              placeholder="Örn: Öğrenci, verilen metindeki anahtar kavramları analiz eder ve özgün örneklerle ilişkilendirir."
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm text-gray-800 outline-none"
            />
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs text-gray-400">
              💡 İpucu: Cümlenizdeki eylemler pedagojik derinliği ve ölçme yaklaşımını belirler.
            </span>
            <button
              type="submit"
              disabled={isAnalyzing || !outcomeText.trim()}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white font-medium py-2.5 px-6 rounded-lg transition flex items-center gap-2 text-sm cursor-pointer shadow-sm"
            >
              {isAnalyzing ? (
                <>
                  <span className="animate-spin">⏳</span> Pedagojik Profil Çıkarılıyor...
                </>
              ) : (
                <>
                  <span>🔍 Kazanımı Analiz Et</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {analysisResult && (
        <div className="space-y-6 animate-fadeIn">
          <div className="border-b border-gray-200 pb-2">
            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              📊 Kazanım Pedagojik Profili
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-purple-50/60 border border-purple-200 p-4 rounded-xl flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-extrabold text-purple-600 uppercase tracking-wider block">
                  1. BLOOM TAKSONOMİSİ
                </span>
                <h4 className="text-lg font-bold text-purple-900 mt-1">
                  🎯 {analysisResult.bloom.level}
                </h4>
                <p className="text-xs text-purple-700 mt-1">
                  {analysisResult.bloom.domain || 'Bilişsel Alan'} Seviye {analysisResult.bloom.levelOrder}
                </p>
              </div>
              {analysisResult.bloom.matchedVerb && (
                <div className="mt-3 pt-2 border-t border-purple-200/50 text-[11px] text-purple-800 font-medium">
                  Tespit Edilen Fiil: <strong>"{analysisResult.bloom.matchedVerb}"</strong>
                </div>
              )}
            </div>

            <div className="bg-amber-50/60 border border-amber-200 p-4 rounded-xl flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-extrabold text-amber-700 uppercase tracking-wider block">
                  2. SOLO TAKSONOMİSİ
                </span>
                <h4 className="text-lg font-bold text-amber-900 mt-1">
                  📐 {analysisResult.solo.level}
                </h4>
                <p className="text-xs text-amber-800 mt-1">
                  {analysisResult.solo.phase || 'Kavramsal Derinlik'}
                </p>
              </div>
              <div className="mt-3 pt-2 border-t border-amber-200/50 text-[11px] text-amber-800 line-clamp-2">
                {analysisResult.solo.description}
              </div>
            </div>

            <div className="bg-blue-50/60 border border-blue-200 p-4 rounded-xl flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-wider block">
                  3. HEDEF DAVRANIŞ ODAĞI
                </span>
                <ul className="mt-2 space-y-1.5 text-xs text-blue-950 font-medium">
                  {analysisResult.behaviors.map((b, idx) => (
                    <li key={idx} className="flex items-start gap-1">
                      <span className="text-blue-500 font-bold">•</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-emerald-50/60 border border-emerald-200 p-4 rounded-xl flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-extrabold text-emerald-700 uppercase tracking-wider block mb-1">
                  4. ÖNERİLEN ÖLÇME YAKLAŞIMI
                </span>
                <div className="space-y-1 text-xs text-emerald-950 font-semibold">
                  <div className="text-sm font-bold text-emerald-900">{analysisResult.evaluation.type}</div>
                  <div className="text-[11px] text-emerald-800">{analysisResult.evaluation.rubric}</div>
                  <div className="text-[11px] text-emerald-800">{analysisResult.evaluation.feedback}</div>
                </div>
              </div>
              <div className="mt-3 pt-2 border-t border-emerald-200/50 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                {analysisResult.evaluation.focus}
              </div>
            </div>
          </div>

          <div className="pt-4 space-y-4">
            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              💡 Bu Pedagojik Profil İçin Önerilen H5P Etkinlikleri
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {analysisResult.recommendations.map((tool) => {
                const isContainer = tool.structureType === 'Çoklu Etkinlik (Container)';
                const hasAssessment = tool.assessment === true;
                const isSelected = tool.id === selectedToolId;

                const prerequisiteText = formatToolTitles(tool.prerequisiteTools);
                const nextToolsText = formatToolTitles(tool.recommendedNextTools);

                return (
                  <div
                    key={tool.id}
                    className={`bg-white p-5 rounded-xl border transition-all duration-200 flex flex-col justify-between shadow-sm relative ${
                      isSelected
                        ? 'border-blue-600 ring-2 ring-blue-500 shadow-md bg-blue-50/10'
                        : isContainer
                        ? 'border-indigo-300 ring-1 ring-indigo-100 hover:border-indigo-400'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    <div>
                      {isSelected && (
                        <div className="mb-2.5 flex items-center gap-1.5 bg-blue-600 text-white text-[11px] font-extrabold px-3 py-1 rounded-lg w-fit shadow-xs animate-fadeIn">
                          <span>📚</span>
                          <span>Öğrenme Akışında Kullanılıyor</span>
                        </div>
                      )}

                      <div className="flex justify-between items-start gap-2 mb-2">
                        <h4 className="font-bold text-base text-gray-900">
                          {tool.titleTR || tool.title}
                        </h4>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span
                            className={`text-xs px-2.5 py-0.5 rounded-md font-semibold ${
                              isContainer ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700 border border-slate-200'
                            }`}
                          >
                            {isContainer ? '📦 Birleşik Etkinlik' : '🔹 Tekli'}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs text-gray-600 mb-3 line-clamp-2">
                        {tool.description || 'Etkinlik açıklaması.'}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {tool.contentType &&
                          tool.contentType.map((ct, idx) => (
                            <span
                              key={idx}
                              className="text-xs bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-md font-medium"
                            >
                              📚 {ct}
                            </span>
                          ))}
                        {tool.mediaType &&
                          tool.mediaType.map((m, idx) => (
                            <span
                              key={idx}
                              className="text-xs bg-sky-50 text-sky-800 border border-sky-200 px-2 py-0.5 rounded-md font-medium flex items-center gap-1"
                            >
                              <span>{MEDIA_ICONS[m] || '📁'}</span>
                              <span>{m}</span>
                            </span>
                          ))}
                      </div>

                      <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200 mb-3 space-y-1.5">
                        <span className="text-[10px] uppercase font-extrabold text-slate-400 tracking-wider block border-b border-slate-200 pb-1">
                          PEDAGOJİK HİZALAMA
                        </span>
                        
                        <div className="flex items-center gap-2 text-xs">
                          <span className="font-bold text-purple-900 shrink-0">🎯 BLOOM:</span>
                          <div className="flex flex-wrap gap-1">
                            {tool.bloom && tool.bloom.map((b, idx) => (
                              <span key={idx} className="bg-purple-100 text-purple-800 px-2 py-0.5 rounded font-semibold text-[11px]">
                                {b}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 text-xs pt-1 border-t border-slate-200/60">
                          <span className="font-bold text-amber-900 shrink-0">📐 SOLO:</span>
                          <div className="flex flex-wrap gap-1">
                            {tool.solo && tool.solo.map((s, idx) => (
                              <span key={idx} className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-semibold text-[11px]">
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="bg-blue-50/80 border border-blue-200 ring-1 ring-blue-100/50 p-3 rounded-xl mb-3 text-xs text-blue-950 space-y-2 shadow-2xs">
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

                      <div className="bg-gray-50 border border-gray-200 p-3 rounded-lg mb-3">
                        <span className="text-[10px] font-extrabold text-gray-500 uppercase tracking-wider block mb-1.5">
                          💡 Neden Önerildi?
                        </span>
                        <ul className="space-y-1 text-xs text-gray-700 font-medium">
                          {tool.reasonsList && tool.reasonsList.map((reason, idx) => (
                            <li key={idx} className="flex items-start gap-1">
                              <span className="text-emerald-600 font-bold">{reason}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {isSelected && (
                      <div className="mb-3 text-xs text-blue-800 bg-blue-100/70 p-2 rounded-lg border border-blue-200 font-semibold flex items-center gap-1.5 animate-fadeIn">
                        <span>📍</span>
                        <span>Öğrenme Akışı Tasarımcısında Aktif</span>
                      </div>
                    )}

                    <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                      <div className="text-[11px] text-gray-500 space-x-1.5 flex items-center">
                        <span>⚙️ {tool.difficulty || 'Kolay'}</span>
                        <span>•</span>
                        <span>{hasAssessment ? '📊 Puanlamalı' : '📊 Puanlamasız'}</span>
                        <span>•</span>
                        <span>♿ {tool.accessibility || 'Tam'}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleSelectTool(tool)}
                        className={`py-2 px-3.5 font-semibold text-xs rounded-lg transition-all duration-200 shadow-xs flex items-center gap-1.5 cursor-pointer shrink-0 ${
                          isSelected
                            ? 'bg-emerald-600 hover:bg-emerald-700 text-white ring-2 ring-emerald-300'
                            : 'bg-blue-600 hover:bg-blue-700 text-white'
                        }`}
                      >
                        <span>
                          {isSelected
                            ? '✅ Öğrenme Akışına Aktarıldı (İncele)'
                            : '🚀 Öğrenme Akışına Aktarılsın mı?'}
                        </span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}