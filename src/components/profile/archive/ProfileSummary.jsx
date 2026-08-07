import React, { useState } from 'react';

// KATALOG VERİLERİ (Projenin Gerçek Hazinesi)
import { H5P_CATALOG } from './data/h5pCatalog';

// MODÜL BİLEŞENLERİ
import OutcomeAnalyzerView from './components/OutcomeAnalyzerView';
import ExplorerView from './components/ExplorerView';
import CourseFlowView from './components/CourseFlowView';
import UniversalStudio from './components/studio/UniversalStudio';

export default function App() {
  // Aktif Sekme Kontrolü ('home', 'outcomes', 'explorer', 'flow', 'studio')
  const [activeTab, setActiveTab] = useState('home');

  // Kazanım Analizinden veya Keşfet'ten Ders Akışına Taşınacak Veriler
  const [selectedToolIdForFlow, setSelectedToolIdForFlow] = useState('interactive-book');
  const [flowRecommendations, setFlowRecommendations] = useState(H5P_CATALOG.slice(0, 5));

  // Ders Akışından Studio'ya Taşınacak Çoklu Rota / Araç Paketi
  const [selectedStudioPackage, setSelectedStudioPackage] = useState(null);

  // 📌 1. KAZANIM ANALİZİNDEN DERS AKIŞINA GEÇİŞ KÖPRÜSÜ
  const handleTransferToCourseFlow = (selectedToolId, recommendationsList) => {
    setSelectedToolIdForFlow(selectedToolId);
    if (recommendationsList && recommendationsList.length > 0) {
      setFlowRecommendations(recommendationsList);
    }
    setActiveTab('flow'); // 🚀 Otomatik olarak Ders Akışı sekmesine ışınlan
  };

  // 📌 2. DERS AKIŞINDAN VEYA KEŞFET'TEN STÜDYOYA GEÇİŞ KÖPRÜSÜ
  const handleSelectToolForStudio = (studioPackage) => {
    // studioPackage: { isMultiStepFlow, mainTool, steps: [...] }
    setSelectedStudioPackage(studioPackage);
    setActiveTab('studio'); // 🚀 Otomatik olarak Universal Studio sekmesine ışınlan
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800">
      {/* ÜST GEZİNTİ BARI */}
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between h-16 items-center">
            {/* LOGO & ANA SAYFAYA DÖNÜŞ */}
            <div
              onClick={() => setActiveTab('home')}
              className="flex items-center space-x-3 cursor-pointer hover:opacity-80 transition"
            >
              <span className="text-2xl">🎓</span>
              <div>
                <span className="font-bold text-slate-800 text-base block leading-none">Açık Mektep</span>
                <span className="text-[10px] text-slate-400 font-medium">H5P Pedagojik Tasarım Platformu</span>
              </div>
            </div>

            {/* NAVİGASYON MENÜSÜ */}
            <nav className="flex space-x-1.5">
              <button
                type="button"
                onClick={() => setActiveTab('home')}
                className={`px-3.5 py-2 text-xs font-bold rounded-xl transition cursor-pointer ${
                  activeTab === 'home' ? 'bg-red-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                🏠 Ana Sayfa
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('outcomes')}
                className={`px-3.5 py-2 text-xs font-bold rounded-xl transition cursor-pointer ${
                  activeTab === 'outcomes' ? 'bg-red-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                🎯 Kazanımdan Başla
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('explorer')}
                className={`px-3.5 py-2 text-xs font-bold rounded-xl transition cursor-pointer ${
                  activeTab === 'explorer' ? 'bg-red-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                🔍 H5P Keşfet
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('flow')}
                className={`px-3.5 py-2 text-xs font-bold rounded-xl transition cursor-pointer ${
                  activeTab === 'flow' ? 'bg-red-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                🗺️ Ders Akışı
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('studio')}
                className={`px-3.5 py-2 text-xs font-bold rounded-xl transition cursor-pointer ${
                  activeTab === 'studio' ? 'bg-red-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                🚀 Stüdyo Çalışma Alanı
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* ANA İÇERİK ALANI */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        
        {/* 1. EKRAN: ANA SAYFA (KARAR EKRANI) */}
        {activeTab === 'home' && (
          <div className="max-w-4xl mx-auto space-y-8 py-8 animate-fadeIn">
            <div className="text-center space-y-3">
              <h1 className="text-3xl font-extrabold text-slate-800">🚀 Nasıl Başlamak İstersiniz?</h1>
              <p className="text-slate-500 text-sm max-w-lg mx-auto">
                Pedagojik kazanım analizi ile nokta atışı öneriler alın veya 7 boyutlu H5P kataloğunu özgürce keşfedin.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* KAPSÜL 1: KAZANIMDAN BAŞLA */}
              <div
                onClick={() => setActiveTab('outcomes')}
                className="bg-white p-8 rounded-2xl border border-slate-200 hover:border-red-400 hover:shadow-lg transition cursor-pointer group space-y-4"
              >
                <div className="w-14 h-14 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition">
                  🎯
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-800 group-hover:text-red-600 transition">
                    Kazanımdan Başla
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Ders kazanımınızı yazın. Bloom, SOLO ve Ölçme Mimarisi ile analiz edilip en uygun H5P araçları önerilsin.
                  </p>
                </div>
                <span className="text-xs font-bold text-red-600 inline-flex items-center gap-1 group-hover:translate-x-1 transition">
                  Analize Başla ➔
                </span>
              </div>

              {/* KAPSÜL 2: H5P KEŞFET */}
              <div
                onClick={() => setActiveTab('explorer')}
                className="bg-white p-8 rounded-2xl border border-slate-200 hover:border-blue-400 hover:shadow-lg transition cursor-pointer group space-y-4"
              >
                <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition">
                  🔍
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-800 group-hover:text-blue-600 transition">
                    H5P Keşfet Kataloğu
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Bloom, SOLO, Medya ve Yapı türüne göre zengin 7 boyutlu filtreleri kullanarak etkileşim araçlarını inceleyin.
                  </p>
                </div>
                <span className="text-xs font-bold text-blue-600 inline-flex items-center gap-1 group-hover:translate-x-1 transition">
                  Kataloga Git ➔
                </span>
              </div>
            </div>
          </div>
        )}

        {/* 2. EKRAN: KAZANIM ANALİZİ */}
        {activeTab === 'outcomes' && (
          <OutcomeAnalyzerView
            selectedToolId={selectedToolIdForFlow}
            onSelectRecommendation={handleTransferToCourseFlow}
            onTransferToFlow={handleTransferToCourseFlow}
          />
        )}

        {/* 3. EKRAN: H5P KEŞFET KATALOĞU */}
        {activeTab === 'explorer' && (
          <ExplorerView
            onSelectTool={(tool) =>
              handleSelectToolForStudio({ isMultiStepFlow: false, mainTool: tool, steps: [] })
            }
          />
        )}

        {/* 4. EKRAN: DERS ÖĞRENME AKIŞI (PROJENİN KALBİ) */}
        {activeTab === 'flow' && (
          <CourseFlowView
            initialToolId={selectedToolIdForFlow}
            recommendations={flowRecommendations}
            onSelectToolForStudio={handleSelectToolForStudio}
          />
        )}

        {/* 5. EKRAN: STÜDYO ÇALIŞMA ALANI */}
        {activeTab === 'studio' && (
          <UniversalStudio selectedToolData={selectedStudioPackage} />
        )}
      </main>
    </div>
  );
}