import React, { useState } from 'react';
import { getRecommendations } from '../services/recommender.js';

export default function RecommendationPanel() {
  // Kullanıcı Seçim Durumları (State)
  const [selectedTaxonomy, setSelectedTaxonomy] = useState('Anlama');
  const [selectedExperience, setSelectedExperience] = useState('Keşfetme');
  const [selectedMedia, setSelectedMedia] = useState('Video');

  // Servis dosyasından gelen fonksiyonla önerileri hesaplıyoruz
  const recommendations = getRecommendations({
    taxonomy: selectedTaxonomy,
    experience: selectedExperience,
    media: selectedMedia
  });

  return (
    <div className="p-6 max-w-5xl mx-auto bg-slate-50 rounded-2xl">
      <h2 className="text-xl font-bold text-slate-800 mb-4">
        🧠 Pedagojik H5P Öneri Paneli
      </h2>

      {/* Seçim Alanı */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 bg-white p-4 rounded-xl shadow-sm border">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Bloom Taksonomisi</label>
          <select 
            value={selectedTaxonomy} 
            onChange={(e) => setSelectedTaxonomy(e.target.value)}
            className="w-full p-2 border rounded-lg text-sm bg-slate-50"
          >
            {["Hatırlama", "Anlama", "Uygulama", "Analiz", "Değerlendirme", "Yaratma"].map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Deneyim Türü</label>
          <select 
            value={selectedExperience} 
            onChange={(e) => setSelectedExperience(e.target.value)}
            className="w-full p-2 border rounded-lg text-sm bg-slate-50"
          >
            {["Bilgi Sunumu", "Alıştırma", "Keşfetme", "Değerlendirme", "Üretim"].map(e => (
              <option key={e} value={e}>{e}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Medya Ortamı</label>
          <select 
            value={selectedMedia} 
            onChange={(e) => setSelectedMedia(e.target.value)}
            className="w-full p-2 border rounded-lg text-sm bg-slate-50"
          >
            {["Metin", "Görsel", "Video", "Ses"].map(m => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Sonuç Kartları */}
      <div className="space-y-3">
        {recommendations.map((item, index) => (
          <div 
            key={item.id} 
            className={`p-4 rounded-xl border flex items-center justify-between bg-white ${
              index === 0 ? 'border-2 border-emerald-500 shadow-sm' : 'border-slate-200'
            }`}
          >
            <div className="flex items-center gap-4">
              <span className={`w-12 h-12 rounded-lg flex items-center justify-center font-bold ${
                item.matchPercentage >= 80 ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'
              }`}>
                %{item.matchPercentage}
              </span>
              <div>
                <h3 className="font-bold text-slate-800">
                  {item.name} {index === 0 && <span className="text-xs bg-emerald-500 text-white px-2 py-0.5 rounded-full ml-2">En Uygun İdeal Seçim</span>}
                </h3>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}