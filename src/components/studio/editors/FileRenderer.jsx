import React, { useState } from 'react';

// Kabardeyce etiketi almak için:
const labelText = getFieldLabel(field, 'kbd');
export default function FieldRenderer({ field, value, onChange }) {
  const [isOpen, setIsOpen] = useState(true);
// Türkçe etiketi almak için:
const labelText = getFieldLabel(field, 'tr');

  if (!field) return null;

  const { name, type, label, description, options, default: defaultValue } = field;
  const currentValue = value !== undefined ? value : (defaultValue ?? '');

  // 1. IMAGE / FILE (GÖRSEL VE MEDYA SEÇİCİ)
  if (type === 'image' || type === 'file') {
    const imageData = typeof currentValue === 'object' && currentValue !== null
      ? currentValue
      : { path: typeof currentValue === 'string' ? currentValue : '', alt: '', title: '' };

    const handleUrlChange = (url) => {
      onChange({
        ...imageData,
        path: url
      });
    };

    const handleMetaChange = (key, val) => {
      onChange({
        ...imageData,
        [key]: val
      });
    };

    // Dosya Seçme Simülasyonu (DataURL Okuyucu)
    const handleFileUpload = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          onChange({
            ...imageData,
            path: reader.result,
            mime: file.type
          });
        };
        reader.readAsDataURL(file);
      }
    };

    return (
      <div className="space-y-3 p-4 bg-slate-50 border border-slate-200 rounded-xl font-sans">
        <label className="block text-xs font-bold text-slate-700">
          🖼️ {label || 'Görsel Yükle'} {field.optional ? '' : <span className="text-red-500">*</span>}
        </label>

        {/* Görsel Önizleme Kutusu */}
        {imageData.path ? (
          <div className="relative group rounded-lg overflow-hidden border border-slate-300 bg-slate-900 max-h-48 flex items-center justify-center">
            <img
              src={imageData.path}
              alt={imageData.alt || 'Önizleme'}
              className="max-h-48 object-contain"
            />
            <button
              type="button"
              onClick={() => handleUrlChange('')}
              className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-2.5 py-1 rounded-md shadow-md transition cursor-pointer"
            >
              Görseli Kaldır ✕
            </button>
          </div>
        ) : (
          <div className="border-2 border-dashed border-slate-300 hover:border-blue-400 rounded-xl p-4 text-center bg-white transition space-y-2">
            <span className="text-2xl block">📁</span>
            <p className="text-xs text-slate-500 font-medium">
              Bilgisayarınızdan bir dosya seçin veya direkt URL girin
            </p>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="text-xs text-slate-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-bold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
            />
          </div>
        )}

        {/* URL İle Ekleme & Alt Metin Inputları */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-1">
          <div>
            <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Görsel URL Adresi</label>
            <input
              type="text"
              value={imageData.path || ''}
              onChange={(e) => handleUrlChange(e.target.value)}
              placeholder="https://example.com/image.jpg"
              className="w-full bg-white border border-slate-300 rounded-lg p-1.5 text-xs"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Erişilebilirlik Metni (Alt Text)</label>
            <input
              type="text"
              value={imageData.alt || ''}
              onChange={(e) => handleMetaChange('alt', e.target.value)}
              placeholder="Görsel açıklaması..."
              className="w-full bg-white border border-slate-300 rounded-lg p-1.5 text-xs"
            />
          </div>
        </div>
        {description && <p className="text-[11px] text-slate-400">{description}</p>}
      </div>
    );
  }

  // 2. LIBRARY (KÜTÜPHANE / SORU TİPİ SEÇİCİ)
  if (type === 'library') {
    const selectedLib = typeof currentValue === 'object' ? (currentValue.library || options?.[0]) : (currentValue || options?.[0] || '');
    const currentParams = typeof currentValue === 'object' ? (currentValue.params || {}) : {};

    const handleLibrarySelect = (e) => {
      const newLib = e.target.value;
      onChange({
        library: newLib,
        params: getInitialParamsForLibrary(newLib)
      });
    };

    const handleParamChange = (key, val) => {
      onChange({
        library: selectedLib,
        params: { ...currentParams, [key]: val }
      });
    };

    return (
      <div className="space-y-3 p-4 bg-blue-50/50 border border-blue-200 rounded-xl font-sans">
        <div>
          <label className="block text-xs font-bold text-blue-900 mb-1">
            📚 {label || 'Soru Tipi'} <span className="text-red-500">*</span>
          </label>
          <select
            value={selectedLib}
            onChange={handleLibrarySelect}
            className="w-full bg-white border border-blue-300 rounded-lg p-2.5 text-xs font-bold text-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-hidden cursor-pointer shadow-2xs"
          >
            {(options || ['H5P.MultiChoice 1.16', 'H5P.TrueFalse 1.8', 'H5P.Blanks 1.12']).map((opt, i) => (
              <option key={i} value={opt}>
                {getLibraryDisplayName(opt)}
              </option>
            ))}
          </select>
          {description && <p className="text-[11px] text-slate-500 mt-1">{description}</p>}
        </div>

        <div className="pt-2">
          {renderDynamicLibraryFields(selectedLib, currentParams, handleParamChange)}
        </div>
      </div>
    );
  }

  // 3. GROUP (AKORDEON YAPISI)
  if (type === 'group') {
    const groupData = typeof value === 'object' && value !== null ? value : {};
    return (
      <div className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-2xs">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 text-left transition cursor-pointer"
        >
          <span className="text-xs font-bold text-slate-700 flex items-center gap-2">
            📂 {label}
          </span>
          <span className="text-[11px] font-bold text-slate-400">
            {isOpen ? '▲ Gizle' : '▼ Göster'}
          </span>
        </button>

        {isOpen && (
          <div className="p-4 space-y-4 border-t border-slate-200 bg-white">
            {(field.fields || []).map((subField) => (
              <FieldRenderer
                key={subField.name}
                field={subField}
                value={groupData[subField.name]}
                onChange={(subVal) =>
                  onChange({
                    ...groupData,
                    [subField.name]: subVal
                  })
                }
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  // 4. LIST (DİZİ / LİSTE)
  if (type === 'list') {
    const listData = Array.isArray(value) ? value : [];

    const addItem = () => {
      const newItem = field.field?.type === 'group'
        ? {}
        : '';
      onChange([...listData, newItem]);
    };

    const removeItem = (index) => {
      onChange(listData.filter((_, i) => i !== index));
    };

    const updateItem = (index, val) => {
      const updated = [...listData];
      updated[index] = val;
      onChange(updated);
    };

    return (
      <div className="space-y-3 p-4 bg-slate-50 border border-slate-200 rounded-xl font-sans">
        <div className="flex justify-between items-center border-b border-slate-200 pb-2">
          <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
            📋 {label} <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-mono">{listData.length}</span>
          </label>
          <button
            type="button"
            onClick={addItem}
            className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-lg transition cursor-pointer shadow-2xs"
          >
            + {field.entity || 'Öğe'} Ekle
          </button>
        </div>

        <div className="space-y-4">
          {listData.map((item, idx) => (
            <div key={idx} className="relative border border-slate-200 rounded-xl bg-white shadow-2xs overflow-hidden">
              <div className="flex justify-between items-center px-4 py-2.5 bg-slate-100/70 border-b border-slate-200">
                <span className="text-xs font-bold text-slate-700">Öğe #{idx + 1}</span>
                {listData.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeItem(idx)}
                    className="text-red-600 hover:text-red-800 text-xs font-bold flex items-center gap-1 cursor-pointer"
                  >
                    🗑️ Sil
                  </button>
                )}
              </div>
              <div className="p-4">
                <FieldRenderer
                  field={field.field}
                  value={item}
                  onChange={(val) => updateItem(idx, val)}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 5. BOOLEAN
  if (type === 'boolean') {
    return (
      <div className="flex items-center justify-between p-3 bg-white border border-slate-200 rounded-lg font-sans">
        <label className="text-xs font-bold text-slate-700">{label}</label>
        <input
          type="checkbox"
          checked={Boolean(currentValue)}
          onChange={(e) => onChange(e.target.checked)}
          className="w-4 h-4 text-blue-600 rounded cursor-pointer"
        />
      </div>
    );
  }

  // 6. NUMBER
  if (type === 'number') {
    return (
      <div className="space-y-1 font-sans">
        <label className="block text-xs font-bold text-slate-700">{label}</label>
        <input
          type="number"
          value={currentValue}
          min={field.min}
          max={field.max}
          step={field.step || 1}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs"
        />
      </div>
    );
  }

  // 7. TEXT
  return (
    <div className="space-y-1 font-sans">
      <label className="block text-xs font-bold text-slate-700">
        {label} {field.optional ? '' : <span className="text-red-500">*</span>}
      </label>
      <input
        type="text"
        value={currentValue}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
        placeholder={label}
      />
    </div>
  );
}

function getLibraryDisplayName(libStr = '') {
  if (libStr.includes('MultiChoice')) return '☑️ Çoktan Seçmeli (Multi Choice)';
  if (libStr.includes('TrueFalse')) return '☯️ Doğru / Yanlış (True or False)';
  if (libStr.includes('Blanks')) return '✍️ Boşluk Doldurma (Fill in the Blanks)';
  return libStr;
}

function getInitialParamsForLibrary(libStr = '') {
  if (libStr.includes('MultiChoice')) {
    return {
      question: 'Soru metnini giriniz...',
      answers: [
        { text: 'Seçenek A', correct: true },
        { text: 'Seçenek B', correct: false }
      ]
    };
  }
  if (libStr.includes('TrueFalse')) {
    return {
      question: 'Doğru/Yanlış soru metni...',
      correct: 'true'
    };
  }
  if (libStr.includes('Blanks')) {
    return {
      text: 'Ankara *Türkiye* devletinin başkentidir.'
    };
  }
  return {};
}

function renderDynamicLibraryFields(libStr, params, onParamChange) {
  if (libStr.includes('MultiChoice')) {
    const answers = params.answers || [];
    return (
      <div className="space-y-3 bg-white p-3.5 rounded-lg border border-slate-200 font-sans shadow-2xs">
        <span className="text-[11px] font-bold text-blue-600 block border-b pb-1">
          ⚙️ Çoktan Seçmeli Soru Ayarları
        </span>
        <div>
          <label className="block text-[11px] font-bold text-slate-600 mb-1">Soru Metni</label>
          <input
            type="text"
            value={params.question || ''}
            onChange={(e) => onParamChange('question', e.target.value)}
            className="w-full border border-slate-300 rounded p-1.5 text-xs bg-white"
          />
        </div>
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-[11px] font-bold text-slate-600">Şıklar ({answers.length})</label>
            <button
              type="button"
              onClick={() =>
                onParamChange('answers', [...answers, { text: '', correct: false }])
              }
              className="text-[10px] bg-blue-50 text-blue-600 font-bold px-2 py-0.5 rounded border border-blue-200 cursor-pointer"
            >
              + Şık Ekle
            </button>
          </div>
          {answers.map((ans, i) => (
            <div key={i} className="flex items-center gap-2 bg-slate-50 p-2 rounded border border-slate-200">
              <input
                type="checkbox"
                checked={Boolean(ans.correct)}
                onChange={(e) => {
                  const updated = [...answers];
                  updated[i] = { ...updated[i], correct: e.target.checked };
                  onParamChange('answers', updated);
                }}
                title="Doğru Cevap"
                className="cursor-pointer"
              />
              <input
                type="text"
                value={ans.text || ''}
                onChange={(e) => {
                  const updated = [...answers];
                  updated[i] = { ...updated[i], text: e.target.value };
                  onParamChange('answers', updated);
                }}
                placeholder={`Şık #${i + 1}`}
                className="flex-1 border border-slate-300 rounded p-1 text-xs bg-white"
              />
              {answers.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    onParamChange('answers', answers.filter((_, idx) => idx !== i))
                  }
                  className="text-red-500 text-xs font-bold px-1 hover:underline cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (libStr.includes('TrueFalse')) {
    return (
      <div className="space-y-3 bg-white p-3.5 rounded-lg border border-slate-200 font-sans shadow-2xs">
        <span className="text-[11px] font-bold text-amber-600 block border-b pb-1">
          ⚙️ Doğru / Yanlış Soru Ayarları
        </span>
        <div>
          <label className="block text-[11px] font-bold text-slate-600 mb-1">Soru Metni</label>
          <input
            type="text"
            value={params.question || ''}
            onChange={(e) => onParamChange('question', e.target.value)}
            className="w-full border border-slate-300 rounded p-1.5 text-xs bg-white"
          />
        </div>
        <div>
          <label className="block text-[11px] font-bold text-slate-600 mb-1">Doğru Cevap</label>
          <select
            value={params.correct || 'true'}
            onChange={(e) => onParamChange('correct', e.target.value)}
            className="w-full border border-slate-300 rounded p-1.5 text-xs bg-white cursor-pointer"
          >
            <option value="true">Doğru (True)</option>
            <option value="false">Yanlış (False)</option>
          </select>
        </div>
      </div>
    );
  }

  if (libStr.includes('Blanks')) {
    return (
      <div className="space-y-3 bg-white p-3.5 rounded-lg border border-slate-200 font-sans shadow-2xs">
        <span className="text-[11px] font-bold text-purple-600 block border-b pb-1">
          ⚙️ Boşluk Doldurma Ayarları
        </span>
        <div>
          <label className="block text-[11px] font-bold text-slate-600 mb-1">
            Metin (Boşlukları *yıldız* içine alınız)
          </label>
          <textarea
            rows={3}
            value={params.text || ''}
            onChange={(e) => onParamChange('text', e.target.value)}
            placeholder="Örn: Türkiye'nin başkenti *Ankara* şehridir."
            className="w-full border border-slate-300 rounded p-1.5 text-xs resize-none bg-white"
          />
        </div>
      </div>
    );
  }

  return null;
}