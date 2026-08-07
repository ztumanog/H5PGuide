import React, { useState } from 'react';

// Stabil Inline SVG İkonlar
const IconPlus = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5l0 14" /><path d="M5 12l14 0" /></svg>
);

const IconTrash = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 7l16 0" /><path d="M10 11l0 6" /><path d="M14 11l0 6" /><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" /><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" /></svg>
);

const IconPhoto = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 8h.01" /><path d="M3 6a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-12z" /><path d="M3 16l5 -5c.928 -.893 2.072 -.893 3 0l5 5" /><path d="M14 14l1 -1c.928 -.893 2.072 -.893 3 0l3 3" /></svg>
);

const IconCopy = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 8m0 2a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2z" /><path d="M16 8v-2a2 2 0 0 0 -2 -2h-8a2 2 0 0 0 -2 2v8a2 2 0 0 0 2 2h2" /></svg>
);

const IconDownload = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2" /><path d="M7 11l5 5l5 -5" /><path d="M12 4l0 12" /></svg>
);

/**
 * UniversalSemanticEditor - VERİ ZİNCİRİ ENTEGRELİ ORTA PANEL
 * Dosya Yolu: /src/components/studio/editors/UniversalSemanticEditor.jsx
 */
export default function UniversalSemanticEditor({
  selectedNode,
  currentTool,
  onContentChange
}) {
  const toolId = selectedNode?.type || selectedNode?.contentType || currentTool?.id || 'dialog-cards';

  // Sekme Yönetimi: 'workspace' | 'json'
  const [activeTab, setActiveTab] = useState('workspace');
  const [copied, setCopied] = useState(false);

  // --------------------------------------------------------------------------
  // CANLI STATE YÖNETİMİ
  // --------------------------------------------------------------------------
  const [cards, setCards] = useState(
    selectedNode?.content?.cards || [
      { id: 1, frontText: 'Güneş Sistemi', backText: 'Güneş etrafında dönen gezegenler topluluğu.', image: null },
      { id: 2, frontText: 'Fotosentez', backText: 'Bitkilerin ışık enerjisini kimyasal enerjiye dönüştürmesi.', image: null }
    ]
  );
  const [activeCardId, setActiveCardId] = useState(1);
  const activeCard = cards.find(c => c.id === activeCardId) || cards[0];

  // Veriyi Yukarıya (selectedNode.content) Bildiren Yardımcı Fonksiyon
  const notifyContentChange = (updatedCards) => {
    if (onContentChange) {
      onContentChange({
        cards: updatedCards.map(c => ({
          front: c.frontText,
          back: c.backText,
          image: c.image
        }))
      });
    }
  };

  const handleAddCard = () => {
    const newId = Date.now();
    const newCard = { id: newId, frontText: `Yeni Kart ${cards.length + 1}`, backText: '', image: null };
    const updated = [...cards, newCard];
    setCards(updated);
    setActiveCardId(newId);
    notifyContentChange(updated);
  };

  const handleRemoveCard = (id) => {
    if (cards.length <= 1) return;
    const updated = cards.filter(c => c.id !== id);
    setCards(updated);
    if (activeCardId === id) setActiveCardId(updated[0].id);
    notifyContentChange(updated);
  };

  const handleUpdateActiveCard = (field, value) => {
    const updated = cards.map(c => c.id === activeCardId ? { ...c, [field]: value } : c);
    setCards(updated);
    notifyContentChange(updated);
  };

  // --------------------------------------------------------------------------
  // H5P UYUMLU CANLI JSON OLUŞTURUCU
  // --------------------------------------------------------------------------
  const generatedJson = {
    dialogs: cards.map(c => ({
      text: c.frontText || '',
      answer: c.backText || '',
      image: c.image || null
    }))
  };

  const jsonString = JSON.stringify(generatedJson, null, 2);

  // JSON Kopyalama İşlevi
  const handleCopyJson = () => {
    navigator.clipboard.writeText(jsonString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // content.json İndirme İşlevi
  const handleDownloadJson = () => {
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `content-${selectedNode?.id || toolId}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-2xs p-5 font-sans min-h-[520px] flex flex-col justify-between">
      
      {/* ÜST BAR: ÜRETİM STÜDYOSU VE SEKMELER */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div>
          <h2 className="text-sm font-extrabold text-slate-800 flex items-center gap-2">
            <span>🃏 Bilgi Kartları Çalışma Alanı</span>
            <span className="text-[10px] px-2 py-0.5 bg-purple-50 text-purple-700 rounded-md border border-purple-200 font-semibold">
              {selectedNode?.title || 'Düğüm Seçili'}
            </span>
          </h2>
          <p className="text-[11px] text-slate-500">İçerik ürettikçe veriniz canlı JSON zincirine işlenir.</p>
        </div>

        {/* SEKMELER */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
          <button
            onClick={() => setActiveTab('workspace')}
            className={`text-xs font-bold px-3 py-1 rounded-md transition-all cursor-pointer ${
              activeTab === 'workspace' 
                ? 'bg-white text-slate-800 shadow-2xs' 
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            🎨 Stüdyo
          </button>
          <button
            onClick={() => setActiveTab('json')}
            className={`text-xs font-bold px-3 py-1 rounded-md transition-all cursor-pointer ${
              activeTab === 'json' 
                ? 'bg-white text-purple-700 shadow-2xs' 
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            📄 Canlı JSON
          </button>
        </div>
      </div>

      {/* -------------------------------------------------------------------- */}
      {/* TAB 1: STÜDYO ÇALIŞMA ALANI */}
      {/* -------------------------------------------------------------------- */}
      {activeTab === 'workspace' && (
        <>
          <div className="grid grid-cols-12 gap-5 my-4 flex-1">
            {/* SOL KART LİSTESİ */}
            <div className="col-span-4 border-r border-slate-100 pr-4 space-y-2 max-h-[380px] overflow-y-auto">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                  KARTLAR ({cards.length})
                </span>
                <button 
                  onClick={handleAddCard}
                  className="text-[10px] bg-purple-600 hover:bg-purple-700 text-white font-bold px-2 py-0.5 rounded transition-colors cursor-pointer flex items-center gap-1"
                >
                  <IconPlus />
                  <span>Ekle</span>
                </button>
              </div>

              {cards.map((card, idx) => (
                <div
                  key={card.id}
                  onClick={() => setActiveCardId(card.id)}
                  className={`p-2.5 rounded-lg border text-xs cursor-pointer transition-all flex items-center justify-between ${
                    activeCardId === card.id
                      ? 'bg-purple-50 border-purple-300 font-bold text-purple-900 shadow-2xs'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <div className="truncate">
                    <span className="text-[10px] opacity-60 mr-1.5">#{idx + 1}</span>
                    <span>{card.frontText || 'Başlıksız Kart'}</span>
                  </div>
                  {cards.length > 1 && (
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleRemoveCard(card.id); }}
                      className="text-slate-400 hover:text-rose-500 p-1 rounded transition-colors"
                    >
                      <IconTrash />
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* SAĞ KART EDITÖRÜ */}
            <div className="col-span-8 space-y-4">
              <div className="space-y-1">
                <label className="text-[11px] font-extrabold text-slate-700 block">Ön Yüz (Terim / Soru)</label>
                <input
                  type="text"
                  value={activeCard?.frontText || ''}
                  onChange={(e) => handleUpdateActiveCard('frontText', e.target.value)}
                  placeholder="Örn: Güneş Sistemi nedir?"
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-purple-500 focus:outline-hidden transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-extrabold text-slate-700 block">Arka Yüz (Açıklama / Cevap)</label>
                <textarea
                  rows={3}
                  value={activeCard?.backText || ''}
                  onChange={(e) => handleUpdateActiveCard('backText', e.target.value)}
                  placeholder="Örn: Güneş etrafında dönen gezegenler ve gök cisimleridir."
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-purple-500 focus:outline-hidden transition-all resize-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-extrabold text-slate-700 block">Kart Görseli</label>
                <div className="border-2 border-dashed border-slate-200 hover:border-purple-300 rounded-lg p-3 text-center cursor-pointer transition-colors bg-slate-50/50 flex flex-col items-center gap-1">
                  <div className="p-1.5 bg-white rounded-full border border-slate-200 text-purple-600 shadow-2xs">
                    <IconPhoto />
                  </div>
                  <span className="text-[10px] font-semibold text-slate-600">Görsel sürükleyin veya seçin</span>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* -------------------------------------------------------------------- */}
      {/* TAB 2: CANLI JSON VE EXPORT ALANI */}
      {/* -------------------------------------------------------------------- */}
      {activeTab === 'json' && (
        <div className="my-4 flex-1 flex flex-col space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
              H5P content.json ÇIKTISI
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyJson}
                className="flex items-center gap-1 text-xs font-bold px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md transition-colors cursor-pointer"
              >
                <IconCopy />
                <span>{copied ? 'Kopyalandı!' : '📋 JSON Kopyala'}</span>
              </button>
              <button
                onClick={handleDownloadJson}
                className="flex items-center gap-1 text-xs font-bold px-2.5 py-1 bg-purple-600 hover:bg-purple-700 text-white rounded-md transition-colors cursor-pointer shadow-2xs"
              >
                <IconDownload />
                <span>📦 content.json İndir</span>
              </button>
            </div>
          </div>

          <pre className="p-3 bg-slate-900 text-emerald-400 font-mono text-[11px] rounded-lg overflow-auto max-h-[320px] leading-relaxed border border-slate-800">
            {jsonString}
          </pre>
        </div>
      )}

      {/* FOOTER BİLGİ */}
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400 font-medium">
        <span>Bağlı Düğüm: ID #{selectedNode?.id || 'root'}</span>
        <span className="text-emerald-600 font-semibold">● Senkronize Edildi</span>
      </div>

    </div>
  );
}