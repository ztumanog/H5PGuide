import React, { useEffect, useRef, useState } from 'react';

/**
 * OfficialH5PEditor Bileşeni
 * 
 * Lumi / H5P resmi editörünü sayfaya dinamik olarak yükler.
 * Tek tek tüm form elemanlarını yazmak yerine resmi H5P arayüzünü kullanır.
 * 
 * @param {string} library - Yüklenecek H5P kütüphanesi (Örn: "H5P.DialogCards 1.3")
 * @param {object} initialParams - Var olan H5P JSON içeriği
 * @param {function} onChange - Editördeki veri değiştiğinde çalışan callback
 */
export default function OfficialH5PEditor({ library, initialParams, onChange }) {
  const containerRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const h5pEditorInstance = useRef(null);

  useEffect(() => {
    let isMounted = true;

    async function initH5PEditor() {
      setLoading(true);

      try {
        // 📌 1. Backend sunucumuzdan H5P editör ayarlarını ve bağımlılıklarını (scripts/styles) istiyoruz
        const response = await fetch(`/api/h5p/editor-config?library=${encodeURIComponent(library)}`);
        const config = await response.json();

        if (!isMounted) return;

        // 📌 2. Global window.H5PEditor nesnesini başlatıyoruz
        if (window.H5PEditor && containerRef.current) {
          containerRef.current.innerHTML = ''; // Önceki editör içeriğini temizle

          // H5P Editörünü container DOM elemanına bağlama
          const $container = window.jQuery(containerRef.current);
          
          window.H5PEditor.init(
            $container,
            config.library,
            initialParams || {},
            config.displayOptions,
            () => {
              console.log('Resmi H5P Editörü başarıyla yüklendi.');
              setLoading(false);
            }
          );

          // Editör nesnesini referans olarak saklıyoruz
          h5pEditorInstance.current = window.H5PEditor;
        }
      } catch (error) {
        console.error('H5P Editörü yüklenirken hata oluştu:', error);
        setLoading(false);
      }
    }

    initH5PEditor();

    return () => {
      isMounted = false;
    };
  }, [library]);

  // 📌 3. Güncel JSON Verisini Çekme Fonksiyonu
  const handleSaveAndGetParams = () => {
    if (window.H5PEditor && window.H5PEditor.instances && window.H5PEditor.instances[0]) {
      // H5P core API'sinden o anki güncel veriyi alıyoruz
      const currentParams = window.H5PEditor.instances[0].getParams();
      if (onChange) {
        onChange(currentParams);
      }
      return currentParams;
    }
    return null;
  };

  return (
    <div className="w-full bg-white p-4 rounded-xl border border-gray-200 shadow-sm space-y-4">
      {/* Yükleniyor Durumu */}
      {loading && (
        <div className="flex items-center justify-center p-12 text-gray-500 font-medium animate-pulse">
          ⏳ Resmi H5P Editör Arayüzü Yükleniyor...
        </div>
      )}

      {/* H5P Resmi Editörünün DOM'a Çizileceği Kutu */}
      <div 
        ref={containerRef} 
        className={`h5p-editor-container ${loading ? 'hidden' : 'block'}`}
      />

      {/* Kaydet / Senkronize Et Butonu */}
      {!loading && (
        <div className="pt-4 border-t border-gray-100 flex justify-end">
          <button
            type="button"
            onClick={handleSaveAndGetParams}
            className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors cursor-pointer"
          >
            💾 Editör Değişikliklerini JSON'a Aktar
          </button>
        </div>
      )}
    </div>
  );
}