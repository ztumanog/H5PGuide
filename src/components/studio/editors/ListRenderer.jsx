import React from 'react';
import FieldRenderer from './FieldRenderer';
import { createDefaultValue } from '../../../utils/semanticsHelper';

/**
 * ListRenderer Bileşeni
 * H5P 'list' türündeki tekrarlayan verileri işler.
 */
export default function ListRenderer({ field, value = [], onChange }) {
  const { name, label, description, field: entityField, entity = 'Öge' } = field;

  // Yeni öge ekleme
  const handleAddItem = () => {
    const newItem = createDefaultValue(entityField);
    if (onChange) {
      onChange([...value, newItem]);
    }
  };

  // İlgili indeksteki ögeyi silme
  const handleRemoveItem = (index) => {
    const newList = value.filter((_, i) => i !== index);
    if (onChange) {
      onChange(newList);
    }
  };

  // İlgili indeksteki ögenin verisini güncelleme
  const handleItemChange = (index, updatedValue) => {
    const newList = [...value];
    newList[index] = updatedValue;
    if (onChange) {
      onChange(newList);
    }
  };

  return (
    <div className="border border-blue-200 rounded p-4 mb-4 bg-blue-50/20">
      <div className="flex justify-between items-center mb-2">
        <h4 className="font-bold text-gray-800 text-sm">
          📋 {label || name} ({value.length})
        </h4>
        <button
          type="button"
          onClick={handleAddItem}
          className="px-3 py-1 bg-blue-600 text-white text-xs font-medium rounded hover:bg-blue-700 transition"
        >
          + Yeni {entity} Ekle
        </button>
      </div>

      {description && <p className="text-xs text-gray-500 mb-3">{description}</p>}

      <div className="space-y-3">
        {value.length === 0 ? (
          <div className="text-center p-4 border border-dashed border-gray-300 rounded bg-white text-xs text-gray-400">
            Henüz hiç {entity.toLowerCase()} eklenmedi.
          </div>
        ) : (
          value.map((item, index) => (
            <div key={index} className="border border-gray-200 rounded bg-white p-3 shadow-sm">
              <div className="flex justify-between items-center border-b pb-2 mb-3">
                <span className="text-xs font-bold text-gray-600">
                  {entity} #{index + 1}
                </span>
                <button
                  type="button"
                  onClick={() => handleRemoveItem(index)}
                  className="text-xs text-red-500 hover:text-red-700 font-semibold ml-2"
                >
                  🗑️ Sil
                </button>
              </div>

              {entityField && (
                <FieldRenderer
                  field={entityField}
                  value={item}
                  onChange={(val) => handleItemChange(index, val)}
                />
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}