import React from 'react';

/**
 * SemanticFormEditor - Universal Studio Orta Panel Form Düzenleyicisi
 * 
 * Sol panelden gelen activeSection bilgisine göre dinamik H5P semantik form alanlarını render eder.
 */
export default function SemanticFormEditor({
  activeSection,
  formData,
  setFormData,
  currentTool
}) {
  // Nested (Derin) State Güncelleme Yardımcısı
  const handleNestedChange = (category, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [category]: {
        ...prev[category],
        [field]: value
      }
    }));
  };

  return (
    <div className="space-y-5 font-sans">
      
      {/* 1. GENEL BİLGİLER FORMU */}
      {activeSection === 'general' && (
        <div className="space-y-4 animate-fadeIn">
          <div className="border-b border-slate-100 pb-2">
            <h3 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <span>📝</span> Genel Başlık ve Yönerge Ayarları
            </h3>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Etkinlik / İçerik Başlığı: <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.title || ''}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Örn: 9. Sınıf Biyoloji - Hücre Organelleri"
                className="w-full p-2.5 border border-slate-300 rounded-xl text-xs font-medium focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Öğrenci Görev Yönergesi:
              </label>
              <textarea
                rows="3"
                value={formData.taskDescription || ''}
                onChange={(e) => setFormData({ ...formData, taskDescription: e.target.value })}
                placeholder="Öğrencilerin bu etkinlikte ne yapması gerektiğini açıklayın..."
                className="w-full p-2.5 border border-slate-300 rounded-xl text-xs font-medium focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition"
              />
            </div>
          </div>
        </div>
      )}

      {/* 2. DİL VE YERELLEŞTİRME (L10N) FORMU */}
      {activeSection === 'l10n' && (
        <div className="space-y-4 animate-fadeIn">
          <div className="border-b border-slate-100 pb-2">
            <h3 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <span>🌐</span> Dil ve Buton Metinleri (l10n)
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Kullanıcının etkileşim sırasında göreceği arayüz buton isimlerini Türkçeleştirin.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                "Kontrol Et" Butonu:
              </label>
              <input
                type="text"
                value={formData.l10n?.checkAnswer || 'Kontrol Et'}
                onChange={(e) => handleNestedChange('l10n', 'checkAnswer', e.target.value)}
                className="w-full p-2 border border-slate-300 rounded-lg text-xs bg-white font-medium outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                "Tekrar Dene" Butonu:
              </label>
              <input
                type="text"
                value={formData.l10n?.tryAgain || 'Tekrar Dene'}
                onChange={(e) => handleNestedChange('l10n', 'tryAgain', e.target.value)}
                className="w-full p-2 border border-slate-300 rounded-lg text-xs bg-white font-medium outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                "Çözümü Göster" Butonu:
              </label>
              <input
                type="text"
                value={formData.l10n?.showSolution || 'Çözümü Göster'}
                onChange={(e) => handleNestedChange('l10n', 'showSolution', e.target.value)}
                className="w-full p-2 border border-slate-300 rounded-lg text-xs bg-white font-medium outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                "Doğru" Etiketi:
              </label>
              <input
                type="text"
                value={formData.l10n?.correctText || 'Doğru'}
                onChange={(e) => handleNestedChange('l10n', 'correctText', e.target.value)}
                className="w-full p-2 border border-slate-300 rounded-lg text-xs bg-white font-medium outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
          </div>
        </div>
      )}

      {/* 3. DAVRANIŞ AYARLARI (BEHAVIOUR) FORMU */}
      {activeSection === 'behaviour' && (
        <div className="space-y-4 animate-fadeIn">
          <div className="border-b border-slate-100 pb-2">
            <h3 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <span>⚙️</span> Etkileşim ve Davranış Kuralları
            </h3>
          </div>

          <div className="space-y-2 bg-slate-50 p-4 rounded-xl border border-slate-200">
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.behaviour?.enableRetry ?? true}
                onChange={(e) => handleNestedChange('behaviour', 'enableRetry', e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
              />
              <span className="text-xs font-semibold text-slate-700">"Tekrar Dene" butonunu etkinleştir</span>
            </label>

            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.behaviour?.enableSolutionsButton ?? true}
                onChange={(e) => handleNestedChange('behaviour', 'enableSolutionsButton', e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
              />
              <span className="text-xs font-semibold text-slate-700">"Çözümü Göster" butonunu etkinleştir</span>
            </label>

            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.behaviour?.autoCheck ?? false}
                onChange={(e) => handleNestedChange('behaviour', 'autoCheck', e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
              />
              <span className="text-xs font-semibold text-slate-700">Yanıtları otomatik kontrol et</span>
            </label>
          </div>
        </div>
      )}

      {/* 4. DİĞER STANDART BÖLÜMLER İÇİN FALLBACK */}
      {!['general', 'l10n', 'behaviour'].includes(activeSection) && (
        <div className="p-8 bg-slate-50 rounded-xl border border-dashed border-slate-300 text-center space-y-2 animate-fadeIn">
          <div className="text-2xl">⚙️</div>
          <h4 className="text-xs font-bold text-slate-800">
            "{activeSection}" Bölümü Düzenleniyor
          </h4>
          <p className="text-[11px] text-slate-500 max-w-xs mx-auto">
            Bu bölüm için H5P semantik form parametreleri aktiftir. Yapılan değişiklikler canlı olarak <code>content.json</code> çıktısına yansır.
          </p>
        </div>
      )}

    </div>
  );
}