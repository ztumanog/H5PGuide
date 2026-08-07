import React, { useState } from 'react';
import FieldRenderer from './FieldRenderer';

/**
 * GroupRenderer Bileşeni
 * H5P 'group' türündeki verileri işler. Alt alanları özyinelemeli olarak çizer.
 */
export default function GroupRenderer({ field, value = {}, onChange }) {
  const { name, label, description, fields } = field;
  const [isOpen, setIsOpen] = useState(true);

  // Alt alan değiştiğinde nesneyi günceller
  const handleFieldChange = (fieldName, fieldValue) => {
    if (onChange) {
      onChange({
        ...value,
        [fieldName]: fieldValue,
      });
    }
  };

  return (
    <div className="border border-gray-300 rounded mb-4 bg-gray-50 overflow-hidden">
      <div
        className="p-3 bg-gray-100 flex justify-between items-center cursor-pointer font-semibold text-gray-700 select-none border-b border-gray-200 text-sm"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>📂 {label || name}</span>
        <span className="text-xs text-gray-500">{isOpen ? '▲ Gizle' : '▼ Göster'}</span>
      </div>

      {description && <p className="p-2 text-xs text-gray-500 bg-white border-b">{description}</p>}

      {isOpen && (
        <div className="p-4 bg-white space-y-3">
          {fields && fields.length > 0 ? (
            fields.map((subField) => (
              <FieldRenderer
                key={subField.name}
                field={subField}
                value={value ? value[subField.name] : undefined}
                onChange={(val) => handleFieldChange(subField.name, val)}
              />
            ))
          ) : (
            <p className="text-xs text-gray-400">Bu grupta alt alan tanımlanmamış.</p>
          )}
        </div>
      )}
    </div>
  );
}