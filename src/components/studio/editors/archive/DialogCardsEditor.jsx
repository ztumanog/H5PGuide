import React from 'react';

/**
 * DialogCardsContentEditor
 * Konum: src/components/studio/editors/DialogCardsContentEditor.jsx
 * H5P Dialog Cards özel içerik editörü.
 */
export default function DialogCardsContentEditor({ data = {}, onChange }) {
  // Eğer henüz hiç kart yoksa varsayılan 1 boş kart ile başlatıyoruz
  const cards = data.cards && data.cards.length > 0 
    ? data.cards 
    : [{ front: '', back: '' }];

  // Kart İçeriğini Değiştirme (Ön/Arka Yüz)
  const handleCardChange = (index, field, value) => {
    const updatedCards = [...cards];
    updatedCards[index] = { ...updatedCards[index], [field]: value };
    onChange({ ...data, cards: updatedCards });
  };

  // Yeni Kart Ekleme
  const handleAddCard = () => {
    const newCard = { front: '', back: '' };
    onChange({ ...data, cards: [...cards, newCard] });
  };

  // Kart Silme
  const handleRemoveCard = (index) => {
    if (cards.length <= 1) return; // En az 1 kart kalmasını garanti eder
    const updatedCards = cards.filter((_, idx) => idx !== index);
    onChange({ ...data, cards: updatedCards });
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-5 font-sans">
      {/* BAŞLIK & ROZET */}
      <div className="border-b border-gray-100 pb-3 flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold text-gray-800 flex items-center gap-2">
            <span>🎴</span> Diyalog Kartları İçerik Yönetimi
          </h3>
          <p className="text-xs text-gray-500 mt-0.5">
            Öğrencilerin çevirerek inceleyeceği ön ve arka yüz kartlarını oluşturun.
          </p>
        </div>
        <span className="text-xs px-2.5 py-1 bg-red-100 text-red-700 font-bold rounded-full border border-red-200">
          H5P.Dialogcards 1.2
        </span>
      </div>

      {/* KART LİSTESİ VE EKLEME BUTONU */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-gray-700">
            Toplam Kart Sayısı ({cards.length})
          </label>
          <button
            type="button"
            onClick={handleAddCard}
            className="text-xs px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition-colors flex items-center gap-1 shadow-xs cursor-pointer active:scale-98"
          >
            ➕ Yeni Kart Ekle
          </button>
        </div>

        {/* DÖNGÜ KART DÜZENLEME KUTULARI */}
        {cards.map((card, idx) => (
          <div
            key={idx}
            className="p-4 border border-gray-200 rounded-xl bg-slate-50 space-y-3 relative transition hover:border-red-200"
          >
            <div className="flex items-center justify-between border-b border-gray-200 pb-2">
              <span className="text-xs font-bold text-gray-600">
                Kart #{idx + 1}
              </span>
              {cards.length > 1 && (
                <button
                  type="button"
                  onClick={() => handleRemoveCard(idx)}
                  className="text-xs text-red-500 hover:text-red-700 font-bold cursor-pointer transition"
                >
                  🗑️ Sil
                </button>
              )}
            </div>

            {/* ÖN YÜZ */}
            <div>
              <label className="block text-[11px] font-semibold text-gray-600 mb-1">
                Ön Yüz (Soru / Kavram) <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={card.front || ''}
                onChange={(e) => handleCardChange(idx, 'front', e.target.value)}
                placeholder="Örn: React Component nedir?"
                className="w-full border border-gray-300 rounded-lg p-2.5 text-xs bg-white outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition"
              />
            </div>

            {/* ARKA YÜZ */}
            <div>
              <label className="block text-[11px] font-semibold text-gray-600 mb-1">
                Arka Yüz (Cevap / Tanım) <span className="text-red-500">*</span>
              </label>
              <textarea
                rows={2}
                value={card.back || ''}
                onChange={(e) => handleCardChange(idx, 'back', e.target.value)}
                placeholder="Örn: Arayüzü bağımsız, tekrar kullanılabilir parçalara bölen yapılardır."
                className="w-full border border-gray-300 rounded-lg p-2.5 text-xs bg-white outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 resize-none transition"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}