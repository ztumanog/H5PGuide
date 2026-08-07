import React from 'react';

/**
 * UniversalStudioHeader
 * Konum: src/components/studio/UniversalStudioHeader.jsx
 */
export default function UniversalStudioHeader({
  activeTool,
  activeView = 'editor',
  setActiveView,
  onImportJson,
  onExportJson,
  onCopyJson,
  onBack
}) {
  // Araç başlığı ve ikonunu güvenli biçimde çözümle
  const toolTitle = typeof activeTool === 'object'
    ? (activeTool?.titleTR || activeTool?.title || activeTool?.id)
    : activeTool;

  const toolIcon = typeof activeTool === 'object'
    ? (activeTool?.icon || '📦')
    : '📦';

  return (
    <header className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between shadow-xs shrink-0 font-sans z-10">
      {/* SOL: GERİ DÖNÜŞ VE DÜZENLENEN ARAÇ BAĞLAMI */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          className="p-2 hover:bg-slate-100 rounded-lg text-slate-600 transition cursor-pointer text-sm font-bold flex items-center gap-1"
          title="Geri Dön"
        >
          ⬅️
        </button>
        <div className="h-5 w-px bg-slate-200" />
        <div className="flex items-center gap-2">
          <span className="text-xl">{toolIcon}</span>
          <div>
            <h1 className="text-sm font-bold text-slate-900 leading-tight">
              {toolTitle || 'Universal Studio'}
            </h1>
            <span className="text-[10px] text-slate-400 font-medium block">
              Universal Studio Editor
            </span>
          </div>
        </div>
      </div>

      {/* ORTA: GÖRÜNÜM MODLARI (EDİTÖR / ÖNİZLEME / JSON) */}
      <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
        <button
          type="button"
          onClick={() => setActiveView && setActiveView('editor')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
            activeView === 'editor'
              ? 'bg-white text-blue-600 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <span>✏️</span> Editör
        </button>
        <button
          type="button"
          onClick={() => setActiveView && setActiveView('preview')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
            activeView === 'preview'
              ? 'bg-white text-blue-600 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <span>👁</span> Önizleme
        </button>
        <button
          type="button"
          onClick={() => setActiveView && setActiveView('json')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
            activeView === 'json'
              ? 'bg-white text-blue-600 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <span>{`{ }`}</span> JSON
        </button>
      </div>

      {/* SAĞ: JSON VE İÇE / DIŞA AKTAR AKSİYONLARI */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onImportJson}
          className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-lg transition border border-slate-200 flex items-center gap-1 cursor-pointer"
          title="JSON İçe Aktar"
        >
          <span>📥</span> İçe Aktar
        </button>
        <button
          type="button"
          onClick={onCopyJson}
          className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-lg transition border border-slate-200 flex items-center gap-1 cursor-pointer"
          title="JSON Kopyala"
        >
          <span>📋</span> JSON Kopyala
        </button>
        <button
          type="button"
          onClick={onExportJson}
          className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-lg transition shadow-xs flex items-center gap-1 cursor-pointer"
          title="JSON İndir"
        >
          <span>📦</span> JSON İndir
        </button>
      </div>
    </header>
  );
}