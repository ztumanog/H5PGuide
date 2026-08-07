import React, { useEffect, useState } from 'react';

// 📌 DOĞRU DOSYA YOLU: editors/ alt klasöründen çağrılıyor
import UniversalSemanticEditor from './editors/UniversalSemanticEditor';

/**
 * DynamicEditor Bileşeni
 * Selected H5P kütüphanesinin semantics.json dosyasını public/h5p/ dizininden dinamik çeker.
 */
export default function DynamicEditor({ activeSubTab, section, onChange }) {
  const [semantics, setSemantics] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getLibraryFolderName = (type) => {
    switch (type) {
      case 'dialog-cards':
        return 'H5P.Dialogcards-1.9';
      case 'multiple-choice':
        return 'H5P.MultiChoice-1.16';
      default:
        return 'H5P.Dialogcards-1.9';
    }
  };

  const libraryName = getLibraryFolderName(section?.contentType);

  useEffect(() => {
    setLoading(true);
    setError(null);

    fetch(`/h5p/libraries/${libraryName}/semantics.json`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`semantics.json bulunamadı: ${libraryName}`);
        }
        return res.json();
      })
      .then((data) => {
        setSemantics(data);
        setLoading(false);
      })
      .catch((err) => {
        console.warn("Dinamik dosya bulunamadı, varsayılan şemaya geçiliyor:", err);
        setError(err.message);
        setLoading(false);
      });
  }, [libraryName]);

  if (loading) {
    return (
      <div className="p-8 text-center text-slate-500 text-xs font-semibold">
        🔄 Şema yükleniyor: {libraryName}...
      </div>
    );
  }

  return (
    <div className="space-y-4 font-sans">
      <div className="border-b border-slate-100 pb-3 flex justify-between items-center">
        <h2 className="text-sm font-bold text-slate-800">
          🛠️ Editör: <span className="text-red-600">{libraryName}</span>
        </h2>
        <span className="text-[11px] font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
          Sekme: {activeSubTab}
        </span>
      </div>

      {activeSubTab === 'editor' && (
        <UniversalSemanticEditor
          key={libraryName}
          semantics={semantics}
          initialData={section?.data || {}}
          onChange={onChange}
        />
      )}

      {activeSubTab === 'preview' && (
        <div className="p-6 bg-slate-50 rounded-xl border border-slate-200 text-center text-slate-500 text-xs font-semibold">
          ▶️ H5P İçerik Önizleme Alanı ({section?.title})
        </div>
      )}

      {activeSubTab === 'table' && (
        <div className="p-6 bg-slate-50 rounded-xl border border-slate-200 text-center text-slate-500 text-xs font-semibold">
          📊 Veri Tablosu Görünümü
        </div>
      )}

      {activeSubTab === 'matrix' && (
        <div className="p-6 bg-slate-50 rounded-xl border border-slate-200 text-center text-slate-500 text-xs font-semibold">
          ▦ Tasnif Matrisi Görünümü
        </div>
      )}
    </div>
  );
}