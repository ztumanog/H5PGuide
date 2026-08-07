import React, { useState } from 'react';
// Alt bileşenlerin import yollarını kontrol edin
import UniversalSemanticEditor from './UniversalSemanticEditor';
import { H5P_LIBRARIES } from '../../data/h5pLibraries';

/**
 * SemanticExplorer Bileşeni
 * H5P kütüphaneleri arasında dinamik geçiş sağlar ve canlı content.json üretir.
 */
function SemanticExplorer({ selectedTool }) {
  const [selectedLibrary, setSelectedLibrary] = useState('H5P.Dialogcards-1.9');
  const [generatedContent, setGeneratedContent] = useState({});

  // Kütüphane seçimi değiştiğinde çalışır
  const handleLibraryChange = (e) => {
    setSelectedLibrary(e.target.value);
    setGeneratedContent({});
  };

  // content.json indirme fonksiyonu
  const handleDownloadJson = () => {
    const fileName = `content-${selectedLibrary.split('.')[1] || 'h5p'}.json`;
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(generatedContent, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', fileName);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
      {/* Üst Bar / Kütüphane Seçimi */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 pb-4 border-b border-gray-100 gap-4">
        <div>
          <h2 className="text-lg font-bold text-gray-800">🚀 Evrensel H5P Editörü</h2>
          <p className="text-xs text-gray-500">semantics.json Tabanlı Dinamik Form Motoru</p>
        </div>

        <div className="flex items-center space-x-3">
          <label className="text-xs font-semibold text-gray-600">Kütüphane:</label>
          <select
            value={selectedLibrary}
            onChange={handleLibraryChange}
            className="p-2 border rounded border-gray-300 text-xs font-semibold bg-blue-50 text-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
          >
            {Object.keys(H5P_LIBRARIES || {}).map((libName) => (
              <option key={libName} value={libName}>
                {libName}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleDownloadJson}
            className="px-4 py-2 bg-green-600 text-white text-xs font-bold rounded hover:bg-green-700 transition shadow-sm"
          >
            📥 content.json İndir
          </button>
        </div>
      </div>

      {/* Dinamik Form ve Canlı JSON Önizlemesi */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <UniversalSemanticEditor
            key={selectedLibrary}
            semantics={H5P_LIBRARIES[selectedLibrary]}
            onChange={(formData) => setGeneratedContent(formData)}
          />
        </div>

        <div className="bg-gray-900 text-green-400 p-4 rounded-lg shadow-sm border border-gray-800 overflow-auto max-h-[600px]">
          <h3 className="text-xs font-bold text-gray-400 border-b border-gray-800 pb-2 mb-3">
            📄 CANLI content.json ÇIKTISI
          </h3>
          <pre className="text-xs font-mono whitespace-pre-wrap leading-relaxed">
            {JSON.stringify(generatedContent, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
}

// Dosyanın en altında net varsayılan dışa aktarım
export default SemanticExplorer;