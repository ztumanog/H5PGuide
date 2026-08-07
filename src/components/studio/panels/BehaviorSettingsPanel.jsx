import React from 'react';

export default function BehaviorSettingsPanel({ data = {}, onChange }) {
  const handleChange = (key, val) => {
    onChange({
      ...data,
      [key]: val
    });
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs space-y-5 font-sans">
      <div className="border-b border-slate-100 pb-3">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          ⚙️ ETKİLEŞİM VE DAVRANIŞ AYARLARI
        </h3>
        <p className="text-[11px] text-slate-400 mt-0.5">
          Kullanıcının etkinliği çözerken sahip olacağı hakları ve geri bildirim kurallarını ayarlayın.
        </p>
      </div>

      <div className="space-y-3">
        {/* YENİDEN BAŞLAT BUTONU */}
        <div className="flex items-center justify-between p-3.5 bg-slate-50 border border-slate-200 rounded-xl hover:bg-slate-100/60 transition">
          <div>
            <label className="text-xs font-bold text-slate-800 block">
              🔄 "Tekrar Deneyin" (Retry) Butonunu Göster
            </label>
            <span className="text-[11px] text-slate-400">
              Kullanıcının yanlış cevap sonrasında etkinliği sıfırlayıp tekrar denemesine izin verir.
            </span>
          </div>
          <input
            type="checkbox"
            checked={Boolean(data.enableRetry ?? true)}
            onChange={(e) => handleChange('enableRetry', e.target.checked)}
            className="w-4 h-4 text-blue-600 rounded cursor-pointer"
          />
        </div>

        {/* ÇÖZÜMÜ GÖSTER BUTONU */}
        <div className="flex items-center justify-between p-3.5 bg-slate-50 border border-slate-200 rounded-xl hover:bg-slate-100/60 transition">
          <div>
            <label className="text-xs font-bold text-slate-800 block">
              💡 "Çözümü Göster" (Show Solution) Butonunu Göster
            </label>
            <span className="text-[11px] text-slate-400">
              Kullanıcının doğru cevabı doğrudan ekranda görmesini sağlar.
            </span>
          </div>
          <input
            type="checkbox"
            checked={Boolean(data.enableSolutionsButton ?? true)}
            onChange={(e) => handleChange('enableSolutionsButton', e.target.checked)}
            className="w-4 h-4 text-blue-600 rounded cursor-pointer"
          />
        </div>

        {/* ANLIK GERİ BİLDİRİM */}
        <div className="flex items-center justify-between p-3.5 bg-slate-50 border border-slate-200 rounded-xl hover:bg-slate-100/60 transition">
          <div>
            <label className="text-xs font-bold text-slate-800 block">
              ⚡ Anlık Geri Bildirim Göster
            </label>
            <span className="text-[11px] text-slate-400">
              Tıklama yapıldığı anda doğru/yanlış mesaj kutusunu ekranda açar.
            </span>
          </div>
          <input
            type="checkbox"
            checked={Boolean(data.showFeedback ?? true)}
            onChange={(e) => handleChange('showFeedback', e.target.checked)}
            className="w-4 h-4 text-blue-600 rounded cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}