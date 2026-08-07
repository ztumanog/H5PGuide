import React from 'react';

/**
 * ImageRenderer Bileşeni
 * H5P 'image' veri tipine uygun olarak görsel nesnesi üretir.
 */
export default function ImageRenderer({ field, value = {}, onChange }) {
  const { name, label, description } = field;

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // H5P görsel veri yapısı
    const imageObj = {
      path: file.name,
      mime: file.type,
      width: 800,
      height: 600,
      alt: value?.alt || label || name,
    };

    if (onChange) onChange(imageObj);
  };

  const handleAltChange = (altText) => {
    if (onChange) {
      onChange({
        ...value,
        alt: altText,
      });
    }
  };

  return (
    <div className="border border-dashed border-gray-300 rounded p-3 mb-3 bg-gray-50">
      <label className="text-sm font-semibold text-gray-700 block mb-1">🖼️ {label || name}</label>
      {description && <p className="text-xs text-gray-500 mb-2">{description}</p>}

      <input
        type="file"
        accept="image/*"
        className="text-xs text-gray-500 file:mr-4 file:py-1 file:px-3 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 mb-2"
        onChange={handleFileChange}
      />

      {value?.path && (
        <div className="mt-2 space-y-2">
          <p className="text-xs text-green-600 font-mono">Yüklü: {value.path}</p>
          <input
            type="text"
            placeholder="Alternatif Metin (Alt Text)"
            className="p-1 border rounded text-xs w-full border-gray-300"
            value={value?.alt || ''}
            onChange={(e) => handleAltChange(e.target.value)}
          />
        </div>
      )}
    </div>
  );
}