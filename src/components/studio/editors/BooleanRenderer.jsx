import React from 'react';

/**
 * BooleanRenderer Bileşeni
 * H5P 'boolean' (true/false) alanlarını işler.
 */
export default function BooleanRenderer({ field, value, onChange }) {
  const { name, label, description } = field;
  const checkedValue = value !== undefined ? Boolean(value) : Boolean(field.default);

  return (
    <div className="flex flex-col mb-3">
      <div className="flex items-center space-x-2">
        <input
          type="checkbox"
          id={name}
          className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 cursor-pointer"
          checked={checkedValue}
          onChange={(e) => onChange && onChange(e.target.checked)}
        />
        <label htmlFor={name} className="text-sm font-semibold text-gray-700 select-none cursor-pointer">
          {label || name}
        </label>
      </div>
      {description && <p className="text-xs text-gray-500 mt-1 ml-6">{description}</p>}
    </div>
  );
}