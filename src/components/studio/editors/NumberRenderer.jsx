import React from 'react';

/**
 * NumberRenderer Bileşeni
 * H5P 'number' türündeki sayısal girdileri işler (min, max, step destekler).
 */
export default function NumberRenderer({ field, value, onChange }) {
  const { name, label, description, min, max, step, optional } = field;
  const numericValue = value !== undefined ? value : field.default || 0;

  return (
    <div className="flex flex-col mb-3">
      <label className="text-sm font-semibold mb-1 text-gray-700">
        {label || name} {!optional && <span className="text-red-500">*</span>}
      </label>
      {description && <p className="text-xs text-gray-500 mb-1">{description}</p>}
      <input
        type="number"
        min={min}
        max={max}
        step={step || 1}
        className="p-2 border rounded border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm w-full"
        value={numericValue}
        onChange={(e) => onChange && onChange(Number(e.target.value))}
      />
    </div>
  );
}